import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useLang } from "@/i18n";
import { useTheme } from "@/hooks/use-theme";

export default function Header({ home = false }: { home?: boolean }) {
  const { lang, setLang, t } = useLang();
  const { toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight - 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navTo = (hash: string) => (home ? hash : `/${hash}`);

  return (
    <header className={`nav ${scrolled ? "scrolled" : "on-coral"}`} id="nav">
      <Link className="logo" to="/">New Image</Link>
      <ul className={`nav-links ${open ? "open" : ""}`} id="navLinks">
        <li><Link to={navTo("#about")} onClick={() => setOpen(false)}>{t("nav.about")}</Link></li>
        <li><Link to={navTo("#services")} onClick={() => setOpen(false)}>{t("nav.services")}</Link></li>
        <li><Link to="/book" onClick={() => setOpen(false)}>{t("nav.book")}</Link></li>
        <li><Link to={navTo("#visit")} onClick={() => setOpen(false)}>{t("nav.visit")}</Link></li>
      </ul>
      <div className="nav-right">
        <button className="theme-btn" type="button" aria-label="Toggle dark mode" onClick={toggle}>
          <svg className="ic-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/></svg>
          <svg className="ic-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a6.8 6.8 0 0 0 9.5 9.5Z"/></svg>
        </button>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button id="btnEn" className={lang === "en" ? "on" : ""} type="button" onClick={() => setLang("en")}><span>EN</span></button>
          <button id="btnEs" className={lang === "es" ? "on" : ""} type="button" onClick={() => setLang("es")}><span>ES</span></button>
        </div>
        <Link className="nav-book" to="/book">{t("nav.cta")}</Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}

export function Rail() {
  return <Link className="rail" to="/book">New Image Hair Salon · Chicago · Est. North Ave</Link>;
}
