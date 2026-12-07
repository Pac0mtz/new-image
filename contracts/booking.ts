// Shared booking constants — used by both the frontend calendar and the API.

export const SERVICES = [
  "Men's cut / fade",
  "Women's cut",
  "Color / highlights",
  "Kids' haircut",
  "Blowout / styling",
  "Manicure / pedicure",
  "Acrylic nails",
  "Eyebrow threading",
  "Makeup",
  "Multiple / family visit",
] as const;

export const SERVICES_ES: Record<string, string> = {
  "Men's cut / fade": "Corte de hombre / fade",
  "Women's cut": "Corte de mujer",
  "Color / highlights": "Color / highlights",
  "Kids' haircut": "Corte de niño",
  "Blowout / styling": "Blowout / peinado",
  "Manicure / pedicure": "Manicure / pedicure",
  "Acrylic nails": "Uñas acrílicas",
  "Eyebrow threading": "Cejas con hilo",
  Makeup: "Maquillaje",
  "Multiple / family visit": "Varios / visita familiar",
};

// Salon hours per weekday (0 = Sunday). [open, close] in "HH:MM" 24h.
// Matches the hours shown on the site.
export const HOURS: Record<number, [string, string]> = {
  0: ["07:30", "14:00"], // Sunday
  1: ["10:00", "18:30"],
  2: ["10:00", "18:30"],
  3: ["10:00", "18:30"],
  4: ["10:00", "18:30"],
  5: ["10:00", "18:30"],
  6: ["07:30", "17:30"], // Saturday
};

export const SLOT_MINUTES = 30;

/** All bookable start times for a weekday (last slot starts 30 min before close). */
export function slotsForDay(dayOfWeek: number): string[] {
  const range = HOURS[dayOfWeek];
  if (!range) return [];
  const [oh, om] = range[0].split(":").map(Number);
  const [ch, cm] = range[1].split(":").map(Number);
  const out: string[] = [];
  for (let t = oh * 60 + om; t + SLOT_MINUTES <= ch * 60 + cm; t += SLOT_MINUTES) {
    out.push(`${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`);
  }
  return out;
}

/** "13:30" -> "1:30 PM" */
export function fmtTime(t: string, lang: "en" | "es" = "en"): string {
  const [h, m] = t.split(":").map(Number);
  if (lang === "es") return `${h}:${String(m).padStart(2, "0")} h`;
  const ap = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${ap}`;
}

/** Salon-local today as YYYY-MM-DD (America/Chicago). */
export function salonToday(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
}

/** Salon-local "HH:MM" now (America/Chicago). */
export function salonNowTime(): string {
  return new Date().toLocaleTimeString("en-GB", {
    timeZone: "America/Chicago",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}
