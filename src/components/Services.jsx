import { useTranslation } from "react-i18next";
import "./Services.css";

const serviceData = [
  {
    icon: "👁️",
    en: "Computerised Eye Check Up",
    mr: "संगणकाद्वारे डोळे तपासणी",
    desc_en: "Advanced computerised examination for accurate diagnosis",
    desc_mr: "अचूक निदानासाठी अत्याधुनिक संगणक तपासणी"
  },
  {
    icon: "🔬",
    en: "Cataract Diagnosis & Treatment",
    mr: "मोतीबिंदू निदान व उपचार",
    desc_en: "Slit lamp, A Scan, Phacoemulsification (SICS)",
    desc_mr: "स्लिट लॅम्प, A स्कॅन, प्रगत फेकोइमल्सिफिकेशन, SICS"
  },
  {
    icon: "🩺",
    en: "Retina / Diabetic Eye Check Up",
    mr: "रेटिना / मधुमेह डोळा तपासणी",
    desc_en: "Fundus examination, OCT, Intra-Vitreal Injection",
    desc_mr: "फंडस तपासणी, OCT, इंट्रा-विट्रियल इंजेक्शन"
  },
  {
    icon: "👀",
    en: "Squint & Oculoplasty",
    mr: "स्क्विंट व ऑक्युलोप्लास्टी",
    desc_en: "Squint correction and eyelid surgeries",
    desc_mr: "तिरळेपणा सुधारणा व पापण्यांच्या शस्त्रक्रिया"
  },
  {
    icon: "💧",
    en: "Glaucoma Diagnosis & Management",
    mr: "काचबिंदू निदान व उपचार",
    desc_en: "Tonometer, Trab Surgery, Applanation, YAG PI",
    desc_mr: "टोनोमीटर, ट्रॅब शस्त्रक्रिया, YAG PI"
  },
  {
    icon: "⚡",
    en: "Laser Facility & Treatment",
    mr: "लेझरद्वारे उपचार",
    desc_en: "YAG Laser, Green Laser",
    desc_mr: "YAG लेझर, ग्रीन लेझर"
  },
  {
    icon: "✨",
    en: "LASIK Treatment",
    mr: "लॅसिक उपचार",
    desc_en: "Laser vision correction to eliminate spectacle power",
    desc_mr: "लेझरद्वारे चष्म्याचे नंबर घालवणे"
  }
];

export default function Services() {
  const { t, i18n } = useTranslation();
  const isMarathi = i18n.language === "mr";

  return (
    <section className="services" id="services">
      <div className="services-container">
        <div className="section-header">
          <h2>{t("services_heading")}</h2>
          <p>{t("services_sub")}</p>
        </div>

        <div className="service-grid">
          {serviceData.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <div className="service-content">
                <h3>{isMarathi ? service.mr : service.en}</h3>
                <p className="service-sub">{isMarathi ? service.en : service.mr}</p>
                <p className="service-desc">{isMarathi ? service.desc_mr : service.desc_en}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
