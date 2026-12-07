import { useParams, Link } from "react-router";
import { useLang } from "@/i18n";
import Header, { Rail } from "@/components/Header";
import Footer from "@/components/Footer";
import { SERVICES_INFO, SVC_KEYS } from "@/data/services";
import { useReveal } from "@/hooks/use-reveal";

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, lang } = useLang();
  const ref = useReveal<HTMLDivElement>([lang, slug]);

  const info = SERVICES_INFO.find((s) => s.slug === slug);
  if (!info) {
    return (
      <div ref={ref}>
        <Header home={false} />
        <main style={{ padding: "160px 24px", textAlign: "center" }}>
          <h1 className="serif">404</h1>
          <p><Link to="/" className="btn btn-dark">New Image Hair Salon</Link></p>
        </main>
        <Footer />
      </div>
    );
  }
  const k = SVC_KEYS[info.slug];
  const others = SERVICES_INFO.filter((s) => s.slug !== info.slug);

  return (
    <div ref={ref}>
      <Rail />
      <Header home={false} />
      <main>
        <section className="svc-hero">
          <div className="svc-hero-inner">
            <div className="svc-hero-txt">
              <Link to="/#services" className="back-link rv">{t("x.back")}</Link>
              <p className="num rv">{info.num}</p>
              <h1 className="rv">{t(k.h)}</h1>
              <p className="es-tag rv d1">{t(k.flourish)}</p>
              <p className="lede2 rv d2">{t(k.l)}</p>
              <Link to="/book" className="btn btn-dark rv d3">{t("nav.cta")}</Link>
            </div>
            <div className="svc-hero-img mask rv d2">
              <img src={info.img} alt={info.imgAlt} loading="eager" />
            </div>
          </div>
        </section>

        <section className="sec inc-sec">
          <p className="es-tag rv">{t(`i.${info.slug}.tes`)}</p>
          <h2 className="serif rv">{t(`i.${info.slug}.t`)}</h2>
          <ul className="inc-list">
            {k.inc.map((key, i) => (
              <li key={key} className="rv" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="inc-num">{String(i + 1).padStart(2, "0")}</span>
                {t(key)}
              </li>
            ))}
          </ul>
        </section>

        <section className="note-band">
          <p className="note-label rv">{t(`n.${info.slug}.t`)}</p>
          <p className="serif rv">{t(k.note)}</p>
        </section>

        <section className="cta-band">
          <div className="cta-in">
            <p className="es-tag rv">{t("cta.es2")}</p>
            <h2 className="serif rv">{t("book.h")}</h2>
            <p className="rv d1">{t("book.lede")}</p>
            <div className="cta-actions rv d2">
              <Link to="/book" className="btn btn-light">{t("hero.cta1")}</Link>
              <a href="tel:+17734147130" className="btn btn-ghost-l">(773) 414-7130</a>
            </div>
          </div>
        </section>

        <section className="sec other-sec">
          <p className="es-tag rv">{t("x.morees")}</p>
          <h2 className="serif rv">{t("x.more")}</h2>
          <div className="other-grid">
            {others.map((s, i) => {
              const ok = SVC_KEYS[s.slug];
              return (
                <Link key={s.slug} to={`/services/${s.slug}`} className="other-card rv" style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="other-img"><img src={s.img} alt={s.imgAlt} loading="lazy" /></div>
                  <div className="other-body">
                    <h3>{t(ok.h)}</h3>
                    <span className="arr">→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
