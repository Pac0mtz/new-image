import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  date,
} from "drizzle-orm/mysql-core";

export const bookings = mysqlTable("bookings", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  service: varchar("service", { length: 120 }).notNull(),
  date: date("date", { mode: "string" }).notNull(), // YYYY-MM-DD, salon-local
  time: varchar("time", { length: 8 }).notNull(), // "HH:MM" 24h, salon-local
  notes: text("notes"),
  status: mysqlEnum("status", ["pending", "confirmed", "cancelled"])
    .notNull()
    .default("pending"),
  lang: varchar("lang", { length: 2 }).notNull().default("en"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Booking = typeof bookings.$inferSelect;
