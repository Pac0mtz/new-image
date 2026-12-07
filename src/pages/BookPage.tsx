import { useMemo, useState } from "react";
import { useLang } from "@/i18n";
import Header, { Rail } from "@/components/Header";
import Footer from "@/components/Footer";
import { useReveal } from "@/hooks/use-reveal";
import { trpc } from "@/providers/trpc";
import { SERVICES, SERVICES_ES, fmtTime, salonToday } from "@contracts/booking";

type Service = (typeof SERVICES)[number];

function pad(n: number) { return String(n).padStart(2, "0"); }

export default function BookPage() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLDivElement>([lang]);

  const today = salonToday();
  const [ty, tm] = today.split("-").map(Number);
  const [viewYear, setViewYear] = useState(ty);
  const [viewMonth, setViewMonth] = useState(tm - 1); // 0-based
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [service, setService] = useState<Service | "">("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [done, setDone] = useState<{ id: number } | null>(null);

  const locale = lang === "es" ? "es-ES" : "en-US";

  const avail = trpc.booking.availability.useQuery(
    { date: date! },
    { enabled: !!date, refetchOnWindowFocus: false },
  );
  const create = trpc.booking.create.useMutation();

  const cal = useMemo(() => {
    const first = new Date(Date.UTC(viewYear, viewMonth, 1));
    const startDow = first.getUTCDay();
    const daysIn = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
    const cells: (string | null)[] = [];
    for (let i = 0; i < startDow; i++) cells.push(null);
    for (let d = 1; d <= daysIn; d++) cells.push(`${viewYear}-${pad(viewMonth + 1)}-${pad(d)}`);
    return cells;
  }, [viewYear, viewMonth]);

  const monthLabel = new Date(Date.UTC(viewYear, viewMonth, 1)).toLocaleDateString(locale, {
    month: "long", year: "numeric", timeZone: "UTC",
  });
  const dowLabels = useMemo(() => {
    // Week starting Sunday
    const base = new Date(Date.UTC(2024, 0, 7)); // a Sunday
    return Array.from({ length: 7 }, (_, i) =>
      new Date(base.getTime() + i * 86400000).toLocaleDateString(locale, { weekday: "short", timeZone: "UTC" }));
  }, [locale]);

  const canPrev = viewYear > ty || (viewYear === ty && viewMonth > tm - 1);
  const prevMonth = () => {
    if (!canPrev) return;
    if (viewMonth === 0) { setViewYear(viewYear - 1); setViewMonth(11); }
    else setViewMonth(viewMonth - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear(viewYear + 1); setViewMonth(0); }
    else setViewMonth(viewMonth + 1);
  };

  const pickDay = (d: string) => {
    setDate(d);
    setTime(null);
    setErr(null);
  };

  const dateLabel = date
    ? new Date(date + "T12:00:00Z").toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" })
    : null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (!name.trim()) return setErr(t("errName"));
    if (!/^[+\d][\d\s\-()]{6,}$/.test(phone.trim())) return setErr(t("errPhone"));
    if (!service) return setErr(t("errService"));
    if (!date || !time) return;
    try {
      const res = await create.mutateAsync({
        name: name.trim(), phone: phone.trim(), service, date, time,
        notes: notes.trim() || undefined, lang,
      });
      setDone(res);
    } catch (ex) {
      const code = (ex as { data?: { code?: string } })?.data?.code;
      setErr(code === "CONFLICT" ? t("bk.conflict") : t("bk.error"));
      avail.refetch();
      setTime(null);
    }
  };

  const reset = () => {
    setDone(null); setDate(null); setTime(null); setService("");
    setName(""); setPhone(""); setNotes(""); setErr(null);
  };

  return (
    <div ref={ref}>
      <Rail />
      <Header home={false} />
      <main>
        <section className="book-hero">
          <div className="sec-in">
            <h1 className="serif rv">{t("book.h")}</h1>
            <p className="lede rv d1">{t("book.lede")}</p>
          </div>
        </section>

        {done ? (
          <section className="sec">
            <div className="bk-ok rv in">
              <span className="bk-ok-badge">✓</span>
              <h2 className="serif">{t("ok.h")}</h2>
              <p className="bk-ok-when">
                {service && (lang === "es" ? SERVICES_ES[service] : service)} — {dateLabel}, {time && fmtTime(time, lang)}
              </p>
              <p>{t("bk.ok.p")}</p>
              <button className="btn btn-dark" type="button" onClick={reset}>{t("nav.cta")}</button>
            </div>
          </section>
        ) : (
          <section className="sec book-wrap">
            <div className="book-cal-col">
              <h2 className="serif rv">{t("bk.choose")}</h2>
              <div className="cal rv d1">
                <div className="cal-head">
                  <b>{monthLabel}</b>
                  <div className="cal-nav">
                    <button type="button" onClick={prevMonth} disabled={!canPrev} aria-label="Previous month">←</button>
                    <button type="button" onClick={nextMonth} aria-label="Next month">→</button>
                  </div>
                </div>
                <div className="cal-grid cal-dows">
                  {dowLabels.map((d, i) => <span key={i} className="cal-dow">{d}</span>)}
                </div>
                <div className="cal-grid">
                  {cal.map((d, i) => d === null ? (
                    <span key={`x${i}`} className="cal-day empty" />
                  ) : (
                    <button
                      key={d}
                      type="button"
                      className={`cal-day${d === date ? " sel" : ""}${d === today ? " today" : ""}`}
                      disabled={d < today}
                      onClick={() => pickDay(d)}
                    >
                      {Number(d.slice(8))}
                    </button>
                  ))}
                </div>
              </div>

              <h2 className="serif rv" style={{ marginTop: 40 }}>{t("bk.times")}</h2>
              {!date ? (
                <p className="bk-hint rv d1">{t("bk.pick")}</p>
              ) : avail.isLoading ? (
                <p className="bk-hint">…</p>
              ) : (
                <>
                  <p className="bk-hint rv d1">{dateLabel}</p>
                  {avail.data && avail.data.every((s) => !s.available) ? (
                    <p className="bk-hint">{t("bk.none")}</p>
                  ) : (
                    <div className="slots">
                      {avail.data?.map((s) => (
                        <button
                          key={s.time}
                          type="button"
                          className={`slot${s.time === time ? " sel" : ""}`}
                          disabled={!s.available}
                          onClick={() => { setTime(s.time); setErr(null); }}
                        >
                          {fmtTime(s.time, lang)}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            <aside className="book-side rv d2">
              <h3 className="serif">{t("bk.details")}</h3>
              <p className="bk-summary">
                {date && time
                  ? `${dateLabel} · ${fmtTime(time, lang)}`
                  : t("bk.pick")}
              </p>
              <form className="bk-form" onSubmit={submit}>
                <label>
                  {t("f.service")}
                  <select value={service} onChange={(e) => setService(e.target.value as Service)} required>
                    <option value="">{lang === "es" ? "Elige…" : "Choose…"}</option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>{lang === "es" ? SERVICES_ES[s] : s}</option>
                    ))}
                  </select>
                </label>
                <label>
                  {t("f.name")}
                  <input value={name} onChange={(e) => setName(e.target.value)} required minLength={2} />
                </label>
                <label>
                  {t("f.phone")}
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} required type="tel" />
                </label>
                <label>
                  {t("f.msg")}
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t("f.msg.ph")} rows={3} />
                </label>
                {err && <p className="bk-err" role="alert">{err}</p>}
                <button className="btn btn-dark" type="submit" disabled={!date || !time || create.isPending}>
                  {create.isPending ? t("bk.sending") : t("f.submit")}
                </button>
                <p className="bk-note">{t("f.note")}</p>
              </form>
            </aside>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
