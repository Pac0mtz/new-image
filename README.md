# New Image Hair Salon — website

Full-stack bilingual (EN/ES) website for New Image Hair Salon, 3851 W North Ave, Chicago, IL 60647.

## Stack

- React 19 + TypeScript + Vite + Tailwind (frontend)
- Hono + tRPC 11 (API)
- Drizzle ORM + MySQL (bookings database)

## Features

- Bilingual EN/ES with first-visit language modal
- Dark / light mode
- Online booking with calendar + real-time slot availability (`/book`)
- Double-booking protection, past-slot blocking, Chicago-timezone hours
- Admin bookings dashboard at `/admin` (passcode-protected)
- SEO: sitemap.xml, robots.txt, JSON-LD HairSalon schema

## Develop

```bash
npm install
npm run db:push   # create/sync the bookings table (needs DATABASE_URL in .env)
npm run dev       # http://localhost:3000
```

## Build / run production

```bash
npm run build
npm start
```

Photos in `public/assets/` are not tracked in git (binary) — keep them in place locally or upload via the GitHub web UI.
