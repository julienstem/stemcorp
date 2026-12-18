import "./Header.css";
import logo_big from "/seraphin stemcorp.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SlidingMenu from "../SlidingMenu/SlidingMenu";
import { useMusic } from "../../Context/MusicContext/UseMusic";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslation();
  const { latestRelease } = useMusic();

  return (
    <header className="header">
      <div id="left-spacer" className="spacer">
        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          aria-label={t("navigation.openMenu")}
          aria-expanded={isMenuOpen}
          aria-controls="sliding-menu"
        >
          <GiHamburgerMenu className="icon" />
        </button>
        <SlidingMenu
          isOpen={isMenuOpen}
          latestRelease={latestRelease}
          onClose={() => setIsMenuOpen(false)}
        />
      </div>

      <div id="center-spacer" className="spacer">
        <Link to="/" className="main-logo-link">
          <img src={logo_big} alt={t("navigation.logoAlt")} id="mainLogo" />
        </Link>
      </div>

      <div id="right-spacer" className="spacer"></div>
    </header>
  );
}
