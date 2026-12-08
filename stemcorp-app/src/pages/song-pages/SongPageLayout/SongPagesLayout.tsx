import "./SongPagesLayout.css";
import React, { type JSX } from "react";
import { MusicType, type Music } from "../../../type/musicType";
import { FaArrowLeft, FaSpotify } from "react-icons/fa";
import { BsAppleMusic } from "react-icons/bs";
import { FaDeezer } from "react-icons/fa";
import { SiYoutubemusic } from "react-icons/si";
import { FaSoundcloud } from "react-icons/fa";
import { Link } from "react-router-dom";
import { AiOutlineDownload } from "react-icons/ai";
import DownloadZipButton from "../../../components/download-zip-button/download-zip-button";
import TracklistCard from "../../../components/tracklist-card/TracklistCard";
import { useTranslation } from "react-i18next";
import getSongUrl from "../../../utils/urlManager";

interface SongPagesLayoutProps {
  song: Music;
  parentProject?: Pick<Music, "title" | "type">;
}

export const SongPagesLayout: React.FC<SongPagesLayoutProps> = ({
  song,
  parentProject,
}) => {
  const { t } = useTranslation();
  const isSingle = song.type === MusicType.SINGLE;
  const platformIcons: { [key: string]: JSX.Element } = {
    spotify: <FaSpotify className="platform-icon" />,
    applemusic: <BsAppleMusic className="platform-icon" />,
    deezer: <FaDeezer className="platform-icon" />,
    youtube: <SiYoutubemusic className="platform-icon" />,
    soundcloud: <FaSoundcloud className="platform-icon" />,
  };
  const renderBackLink = (parentProject?: Pick<Music, "title" | "type">) => {
    if (parentProject && parentProject.type !== MusicType.SINGLE) {
      return (
        <Link
          to={getSongUrl(parentProject.title, parentProject.type)}
          className="back-to-project"
        >
          <FaArrowLeft aria-hidden="true" />
          {parentProject.title}
        </Link>
      );
    }
    return <div className="back-to-project-placeholder" />;
  };

  const platformActions = (
    <div className="platforms">
      {Object.entries(song.platforms).map(([platform, url]) => (
        <Link
          key={platform}
          to={url}
          target="_blank"
          rel="noopener noreferrer"
          className="platform-link"
        >
          {platformIcons[platform.toLowerCase()] || platform}
        </Link>
      ))}
      <DownloadZipButton music={song}>
        <AiOutlineDownload className="platform-icon"></AiOutlineDownload>
      </DownloadZipButton>
    </div>
  );

  return (
    <div
      className={`song-pages-layout${isSingle ? " single-song-layout" : ""}`}
    >
      <div className="main-data">
        <div className="main-data-header">
          <div className="part left-part">{renderBackLink(parentProject)}</div>
          <div className="header-song-info  part">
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
            {platformActions}
          </div>
          <div className="part" />
        </div>
      </div>
      {isSingle && song.tracks[0] && (
        <div className="single-track-section">
          <TracklistCard track={song.tracks[0]} index={0} />
        </div>
      )}
      <div className={`bottom-section${isSingle ? " single-lyrics-card" : ""}`}>
        {renderBottomSection(song)}
      </div>
    </div>
  );
};

interface LyricsDivProps {
  lyrics: string;
}

interface TrackListDivProps {
  parent: Music;
}

const LyricsDiv: React.FC<LyricsDivProps> = ({ lyrics }) => {
  const { t } = useTranslation();

  return (
    <div className="lyrics-container">
      <h2>{t("song.lyrics")}</h2>
      <pre className="lyrics">{lyrics}</pre>
    </div>
  );
};

const TrackListDiv: React.FC<TrackListDivProps> = ({ parent }) => {
  const { t } = useTranslation();

  return (
    <div className="track-list-container">
      <h2>{t("song.trackList")}</h2>
      <div className="track-list">
        {parent.tracks.map((track, index) => (
          <TracklistCard
            key={track.name}
            track={track}
            index={index}
            parent={parent}
          />
        ))}
      </div>
    </div>
  );
};

const NoLyricsMessage = () => {
  const { t } = useTranslation();
  return <p className="no-lyrics">{t("song.noLyrics")}</p>;
};

const renderBottomSection = (song: Music): JSX.Element | null => {
  if (song.type !== "Single") {
    return <TrackListDiv parent={song} />;
  } else if (song.tracks[0].lyrics) {
    return <LyricsDiv lyrics={song.tracks[0].lyrics} />;
  } else {
    return <NoLyricsMessage />;
  }
};
