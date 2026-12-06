import { useTranslation } from "react-i18next";
import "./LanguageSwitcher.css";

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.resolvedLanguage?.startsWith("en") ? "en" : "fr";

  return (
    <div
      className="language-switch"
      role="group"
      aria-label={t("language.label")}
    >
      <button
        type="button"
        aria-label={t("language.switchToFrench")}
        aria-pressed={currentLanguage === "fr"}
        className={currentLanguage === "fr" ? "active" : ""}
        onClick={() => void i18n.changeLanguage("fr")}
      >
        FR
      </button>
      <button
        type="button"
        aria-label={t("language.switchToEnglish")}
        aria-pressed={currentLanguage === "en"}
        className={currentLanguage === "en" ? "active" : ""}
        onClick={() => void i18n.changeLanguage("en")}
      >
        EN
      </button>
    </div>
  );
}
