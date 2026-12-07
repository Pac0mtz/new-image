import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import Header, { Rail } from "@/components/Header";
import Footer from "@/components/Footer";
import { useLang } from "@/i18n";
import { useParallax, useReveal } from "@/hooks/use-reveal";
import { SERVICES_INFO, SVC_KEYS } from "@/data/services";

/** Split the hero title into per-character animated spans (once). */
function useCharStagger() {
  useEffect(() => {
    const h1 = document.querySelector(".hero h1");
    if (!h1 || h1.querySelector(".word")) return;
    h1.setAttribute("aria-label", h1.textContent?.trim() ?? "");
    let i = 0;
    const split = (node: Element | ChildNode) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          (n.textContent ?? "").split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(" "));
              return;
            }
            const w = document.createElement("span");
            w.className = "word";
            w.setAttribute("aria-hidden", "true");
            Array.from(part).forEach((c) => {
              const s = document.createElement("span");
              s.className = "ch";
              s.textContent = c;
              s.style.setProperty("--i", String(i++));
              w.appendChild(s);
            });
            frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) split(n as Element);
      });
    };
    split(h1);
  }, []);
}

export default function Home() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLDivElement>([lang]);
  const plxRef = useParallax<HTMLDivElement>();
  useCharStagger();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 60);
    }
  }, [hash]);

  return (
    <div ref={(el) => { (ref as React.MutableRefObject<HTMLDivElement | null>).current = el; (plxRef as React.MutableRefObject<HTMLDivElement | null>).current = el; }}>
      <Header home />
      <Rail />

      <section className="hero" id="top">
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="hero-anim"><span className="hero-badge">★ 4.6 · {t("hero.badge")}</span></div>
            <h1>New Image<span className="row2">Hair Salon</span></h1>
            <p className="hero-es hero-anim">{t("hero.tag")}</p>
            <p className="hero-sub hero-anim">{t("hero.sub")}</p>
            <div className="hero-ctas hero-anim">
              <Link className="btn btn-blue" to="/book">{t("hero.cta1")}</Link>
              <a className="btn btn-outline" href="tel:+17734147130">(773) 414-7130</a>
            </div>
          </div>
          <div className="hero-photos hero-anim" aria-hidden="true">
            <div className="duo duo-1" data-plx="0.06"><img src="/assets/work-color.jpg" alt="" loading="eager" /></div>
            <div className="duo duo-2" data-plx="-0.05"><img src="/assets/work-fade.jpg" alt="" loading="eager" /></div>
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            <span>{t("marquee")}</span>
            <span>{t("marquee")}</span>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="container">
          <div className="sec-head rv">
            <h2>{t("about.h")}</h2>
            <span className="es">{t("about.es")}</span>
          </div>
          <div className="about-grid">
            <p className="about-big rv" dangerouslySetInnerHTML={{ __html: t("about.big") }} />
            <div className="about-side rv">
              <p>{t("about.p1")}</p>
              <p>{t("about.p2")}</p>
              <img className="about-img" src="/assets/salon-1.jpg" alt="Inside New Image Hair Salon — the nail color wall" loading="lazy" />
            </div>
          </div>
          <div className="about-stats rv">
            <div className="stat"><b>4.6★</b><span>{t("stat1")}</span></div>
            <div className="stat"><b>20+</b><span>{t("stat2")}</span></div>
            <div className="stat"><b>{t("stat3n")}</b><span>{t("stat3")}</span></div>
          </div>
        </div>
      </section>

      <section className="services-sec" id="services">
        <div className="container">
          <div className="sec-head rv">
            <h2>{t("svc.h")}</h2>
            <span className="es">{t("svc.es")}</span>
          </div>
          <div className="svc-grid">
            {SERVICES_INFO.map((s, idx) => {
              const k = SVC_KEYS[s.slug];
              return (
                <Link className={`svc v${idx + 1} rv`} to={`/services/${s.slug}`} key={s.slug}>
                  <svg className="frame" preserveAspectRatio="none" viewBox="0 0 100 100"><rect x="1" y="1" width="98" height="98" vectorEffect="non-scaling-stroke"/></svg>
                  <div className="svc-img"><img src={s.img} alt={s.imgAlt} loading="lazy" /></div>
                  <span className="num">{s.num}</span>
                  <h3>{t(k.h)}</h3>
                  <p>{t(k.p)}</p>
                  <p className="svc-es">{t(k.es)}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="dark" id="why">
        <div className="container">
          <div className="sec-head rv">
            <h2>{t("why.h")}</h2>
            <span className="es">{t("why.es")}</span>
          </div>
          <div className="why-grid">
            {["1", "2", "3"].map((n) => (
              <div className="why-cell rv" key={n}>
                <b>0{n}</b>
                <h3>{t(`w${n}.h`)}</h3>
                <p>{t(`w${n}.p`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band" id="book">
        <div className="container rv">
          <h2>{t("book.h")}</h2>
          <p className="es2">{t("cta.es2")}</p>
          <p style={{ maxWidth: "52ch", margin: "0 auto 30px", opacity: 0.92 }}>{t("book.lede")}</p>
          <Link className="btn btn-outline" to="/book">{t("hero.cta1")}</Link>
        </div>
      </section>

      <section id="visit">
        <div className="container visit-grid rv">
          <div>
            <div className="sec-head" style={{ marginBottom: 28 }}>
              <h2>{t("visit.h")}</h2>
              <span className="es">{t("visit.es")}</span>
            </div>
            <p className="addr">3851 W North Ave,<br />Chicago, IL 60647</p>
            <p style={{ marginTop: 14, color: "var(--soft)" }}>{t("visit.park")}</p>
            <a className="map-link" href="https://maps.app.goo.gl/n6sFWGR9JgA6rmiz9" target="_blank" rel="noopener">{t("visit.map")}</a>
          </div>
          <div>
            <h3 style={{ fontSize: 22, textTransform: "uppercase" }}>{t("visit.hours")}</h3>
            <ul className="hours">
              <li><span>{t("h.mf")}</span><span>10:00 AM – 6:30 PM</span></li>
              <li><span>{t("h.sat")}</span><span>7:30 AM – 5:30 PM</span></li>
              <li><span>{t("h.sun")}</span><span>7:30 AM – 2:00 PM</span></li>
            </ul>
            <h3 style={{ fontSize: 22, textTransform: "uppercase", margin: "36px 0 10px" }}>{t("visit.contact")}</h3>
            <p>
              <a href="tel:+17734147130" style={{ textDecoration: "none", fontWeight: 700, borderBottom: "2px solid var(--coral)" }}>(773) 414-7130</a><br />
              <a href="mailto:lupizypaco@gmail.com" style={{ textDecoration: "none", fontWeight: 700, borderBottom: "2px solid var(--coral)" }}>lupizypaco@gmail.com</a>
            </p>
          </div>
        </div>
      </section>

      <Footer strip />
    </div>
  );
}
