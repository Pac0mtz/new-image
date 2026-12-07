import { Link } from "react-router";
import { useLang } from "@/i18n";

export default function Footer({ strip = false }: { strip?: boolean }) {
  const { t } = useLang();
  const imgs = ["svc-fade", "svc-color", "svc-kids", "svc-nails", "work-color", "salon-1"];
  return (
    <footer>
      {strip && (
        <div className="foot-strip" aria-hidden="true">
          <div className="foot-track">
            {[...imgs, ...imgs].map((n, i) => (
              <img key={i} src={`/assets/${n}.jpg`} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      )}
      <div className="container">
        <div className="foot-brand">New Image</div>
        <div className="foot-grid">
          <div>
            <h4>{t("ft.salon")}</h4>
            <p dangerouslySetInnerHTML={{ __html: t("ft.tag") }} />
          </div>
          <div>
            <h4>{t("ft.menu")}</h4>
            <p>
              <Link to="/#about">{t("nav.about")}</Link><br />
              <Link to="/#services">{t("nav.services")}</Link><br />
              <Link to="/book">{t("nav.book")}</Link>
            </p>
          </div>
          <div>
            <h4>{t("ft.contact")}</h4>
            <p>
              <a href="tel:+17734147130">(773) 414-7130</a><br />
              <a href="mailto:lupizypaco@gmail.com">lupizypaco@gmail.com</a><br />
              <a href="https://maps.app.goo.gl/n6sFWGR9JgA6rmiz9" target="_blank" rel="noopener">Google Maps</a>
            </p>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 New Image Hair Salon</span>
          <span>3851 W North Ave, Chicago, IL 60647</span>
        </div>
      </div>
    </footer>
  );
}
