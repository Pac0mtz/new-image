import { createRouter, publicQuery } from "./middleware";
import { bookingRouter } from "./booking";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  booking: bookingRouter,
});

export type AppRouter = typeof appRouter;
