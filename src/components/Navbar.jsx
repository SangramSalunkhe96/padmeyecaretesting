import { useState } from "react";
import { Phone, MapPin, Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./navbar.css";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const isMarathi = i18n.language === "mr";

  const toggleLang = () => {
    i18n.changeLanguage(isMarathi ? "en" : "mr");
  };

  const navLinks = [
    { key: "nav_discover", href: "#discover" },
    { key: "nav_doctors", href: "#doctor" },
    { key: "nav_services", href: "#services" },
    { key: "nav_contact", href: "#contact" },
  ];

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* LEFT MENU — desktop */}
        <nav className="nav-left">
          {navLinks.map((link) => (
            <a key={link.key} href={link.href} onClick={() => setMenuOpen(false)}>
              {t(link.key)}
            </a>
          ))}
        </nav>

        {/* CENTER BRAND */}
        <div className="nav-logo">
          <img src="/logo.png" alt="Padm Eye Care logo" />
          <div className="brand-text">
            <span className="brand-name">{t("nav_title")}</span>
            <span className="brand-subtitle">
              {isMarathi ? "नेत्रतपासणी | मोतीबिंदू | रेटिना" : "Eye Checkup | Cataract | Retina"}
            </span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="nav-right">
          <a href="tel:7030775791" className="icon" title="Call Us">
            <Phone size={18} />
          </a>
          <a href="#contact" className="icon" title="Location">
            <MapPin size={18} />
          </a>
          <button className="lang-toggle" onClick={toggleLang}>
            {isMarathi ? "EN" : "मराठी"}
          </button>
          <a href="#contact" className="btn-cta">{t("nav_book")}</a>
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </div>

      {/* MOBILE MENU DRAWER */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.key}
            href={link.href}
            className="mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            {t(link.key)}
          </a>
        ))}
        <a href="#contact" className="mobile-cta" onClick={() => setMenuOpen(false)}>
          {t("nav_book")}
        </a>
        <div className="mobile-contacts">
          <a href="tel:7030775791"><Phone size={14} /> 7030775791</a>
          <a href="tel:9859853853"><Phone size={14} /> 9859853853</a>
        </div>
      </div>
    </header>
  );
}