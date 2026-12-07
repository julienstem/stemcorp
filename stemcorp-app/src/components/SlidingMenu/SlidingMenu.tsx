import { IoMdClose } from "react-icons/io";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MusicType, type Music } from "../../type/musicType";
import getSongUrl from "../../utils/urlManager";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import "./SlidingMenu.css";

type SlidingMenuProps = {
  isOpen: boolean;
  latestRelease?: Music;
  onClose: () => void;
};

export default function SlidingMenu({
  isOpen,
  latestRelease,
  onClose,
}: SlidingMenuProps) {
  const { t } = useTranslation();

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="menu-backdrop"
          aria-label={t("navigation.closeMenu")}
          onClick={onClose}
        />
      )}

      <aside
        id="sliding-menu"
        className={`side-menu ${isOpen ? "open" : ""}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <button
          type="button"
          className="close-btn"
          onClick={onClose}
          aria-label={t("navigation.closeMenu")}
        >
          <IoMdClose className="icon-close" />
        </button>

        <nav className="side-nav">
          <div className="page-navigator">
            <Link
              to={getSongUrl(
                latestRelease?.title || "",
                latestRelease?.type || MusicType.ALBUM,
              )}
              onClick={onClose}
            >
              <span className="latest-release-link">
                {t("navigation.latestRelease")}
              </span>
            </Link>
            <Link to="/" onClick={onClose}>
              {t("navigation.home")}
            </Link>
            <Link to="/all-songs" onClick={onClose}>
              {t("navigation.allSongs")}
            </Link>
            <Link to="/contact" onClick={onClose}>
              {t("navigation.contact")}
            </Link>
          </div>
          <LanguageSwitcher />
        </nav>
      </aside>
    </>
  );
}
