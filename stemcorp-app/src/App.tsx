import "./App.css";
import Header from "./components/header/Header";
import { Footer } from "./components/footer/Footer";
import { AppRoutes } from "./AppRoute.tsx";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage || "fr";
  }, [i18n.resolvedLanguage]);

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
