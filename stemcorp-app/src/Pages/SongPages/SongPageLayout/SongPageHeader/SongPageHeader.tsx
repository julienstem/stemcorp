import "./SongPageHeader.css";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MusicType, type Music } from "../../../../Type/MusicType";
import getSongUrl from "../../../../Utils/UrlManager";
import SongPlatformActions from "../SongPlatformActions/SongPlatformActions";

interface SongPageHeaderProps {
  song: Music;
  parentProject?: Pick<Music, "title" | "type">;
}

export default function SongPageHeader({
  song,
  parentProject,
}: SongPageHeaderProps) {
  const { t } = useTranslation();

  return (
    <div className="main-data-header">
      <div className="part left-part">
        {parentProject && parentProject.type !== MusicType.SINGLE ? (
          <Link
            to={getSongUrl(parentProject.title, parentProject.type)}
            className="back-to-project"
          >
            <FaArrowLeft aria-hidden="true" />
            {parentProject.title}
          </Link>
        ) : (
          <div className="back-to-project-placeholder" />
        )}
      </div>
      <div className="header-song-info part">
        <div className="song-info">
          <img
            src={song.coverUrl}
            alt={t("song.coverAlt", { title: song.title })}
            className="cover-image"
          />
          <div className="song-details">
            <div className="song-text-info">
              <h1 className="song-title">{song.title}</h1>
              <p className="song-type">
                {t(`musicType.${song.type.toLowerCase()}`)}
              </p>
            </div>
          </div>
        </div>
        <SongPlatformActions song={song} />
      </div>
      <div className="part" />
    </div>
  );
}
