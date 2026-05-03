import { useTranslation } from "react-i18next";
import "./Hero.css";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero" id="discover">
      <video autoPlay muted loop playsInline className="hero-video">
        <source src="/eye-video.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay">
        <div className="hero-container">
          <div className="hero-left">
            <div className="hero-badge">Padm Superspeciality Eye Care</div>
            <h1>{t("hero_heading")}</h1>
            <p>{t("hero_desc")}</p>
            <div className="hero-buttons">
              <a href="#contact" className="btn-primary">{t("hero_btn_book")}</a>
              <a href="#doctor" className="btn-outline">{t("hero_btn_doctor")}</a>
            </div>
            <div className="hero-points">
              <span><span className="check">✔</span> {t("hero_stat1")}</span>
              <span><span className="check">✔</span> {t("hero_stat2")}</span>
              <span><span className="check">✔</span> {t("hero_stat3")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
