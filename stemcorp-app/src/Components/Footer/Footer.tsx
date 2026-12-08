import "./Footer.css"
import { useTranslation } from "react-i18next";

export function Footer() {
    const currentDate = new Date().getFullYear();
    const { t } = useTranslation();
  return (
    <footer className="footer">
      <p>{t("footer.copyright", { year: currentDate })}</p>
    </footer>
  );
}