import "./App.css";
import Header from "./components/header/Header";
import { Footer } from "./components/footer/Footer";
import { AppRoutes } from "./AppRoute.tsx";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

function App() {
  const { i18n } = useTranslation();
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage || "fr";
  }, [i18n.resolvedLanguage]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <main>
      <Header />
      <div className="app-content">
        <AppRoutes />
      </div>
      <Footer />
    </main>
  );
}

export default App;
