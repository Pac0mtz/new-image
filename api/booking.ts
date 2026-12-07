import { z } from "zod";
import { and, eq, ne, gte, lte, asc, desc } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { bookings } from "@db/schema";
import {
  SERVICES,
  slotsForDay,
  salonToday,
  salonNowTime,
} from "@contracts/booking";

// Simple shared passcode for the salon admin view (change anytime).
const ADMIN_KEY = "newimage2026";

const dateRe = /^\d{4}-\d{2}-\d{2}$/;
const timeRe = /^([01]\d|2[0-3]):[0-5]\d$/;

function dayOfWeek(dateStr: string): number {
  // Noon UTC avoids timezone edges when parsing a bare date.
  return new Date(dateStr + "T12:00:00Z").getUTCDay();
}

export const bookingRouter = createRouter({
  /** Taken time slots for one day (pending + confirmed block the chair). */
  availability: publicQuery
    .input(z.object({ date: z.string().regex(dateRe) }))
    .query(async ({ input }) => {
      const rows = await getDb()
        .select({ time: bookings.time })
        .from(bookings)
        .where(and(eq(bookings.date, input.date), ne(bookings.status, "cancelled")));
      const taken = new Set(rows.map((r) => r.time));
      const slots = slotsForDay(dayOfWeek(input.date));
      // Same-day slots in the past are not bookable.
      const isToday = input.date === salonToday();
      const now = salonNowTime();
      return slots.map((time) => ({
        time,
        available: !taken.has(time) && !(isToday && time <= now),
      }));
    }),

  /** Create a booking request. */
  create: publicQuery
    .input(
      z.object({
        name: z.string().trim().min(2).max(120),
        phone: z.string().trim().regex(/^[+\d][\d\s\-()]{6,}$/),
        service: z.enum(SERVICES),
        date: z.string().regex(dateRe),
        time: z.string().regex(timeRe),
        notes: z.string().trim().max(1000).optional(),
        lang: z.enum(["en", "es"]).default("en"),
      }),
    )
    .mutation(async ({ input }) => {
      const dow = dayOfWeek(input.date);
      const validSlots = slotsForDay(dow);
      if (!validSlots.includes(input.time)) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid time slot" });
      }
      if (input.date < salonToday() || (input.date === salonToday() && input.time <= salonNowTime())) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Cannot book in the past" });
      }
      const db = getDb();
      const clash = await db
        .select({ id: bookings.id })
        .from(bookings)
        .where(
          and(
            eq(bookings.date, input.date),
            eq(bookings.time, input.time),
            ne(bookings.status, "cancelled"),
          ),
        )
        .limit(1);
      if (clash.length) {
        throw new TRPCError({ code: "CONFLICT", message: "That time was just taken" });
      }
      const result = await db.insert(bookings).values({
        name: input.name,
        phone: input.phone,
        service: input.service,
        date: input.date,
        time: input.time,
        notes: input.notes ?? null,
        lang: input.lang,
      });
      return { id: Number(result[0].insertId) };
    }),

  /** Admin: list bookings (newest first), optionally between dates. */
  list: publicQuery
    .input(
      z.object({
        key: z.string(),
        from: z.string().regex(dateRe).optional(),
        to: z.string().regex(dateRe).optional(),
      }),
    )
    .query(async ({ input }) => {
      if (input.key !== ADMIN_KEY) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Wrong admin key" });
      }
      const conds = [];
      if (input.from) conds.push(gte(bookings.date, input.from));
      if (input.to) conds.push(lte(bookings.date, input.to));
      return getDb()
        .select()
        .from(bookings)
        .where(conds.length ? and(...conds) : undefined)
        .orderBy(asc(bookings.date), asc(bookings.time), desc(bookings.createdAt))
        .limit(500);
    }),

  /** Admin: change status. */
  setStatus: publicQuery
    .input(
      z.object({
        key: z.string(),
        id: z.number().int().positive(),
        status: z.enum(["pending", "confirmed", "cancelled"]),
      }),
    )
    .mutation(async ({ input }) => {
      if (input.key !== ADMIN_KEY) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Wrong admin key" });
      }
      await getDb().update(bookings).set({ status: input.status }).where(eq(bookings.id, input.id));
      return { ok: true };
    }),
});
