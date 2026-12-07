import "./SongPagesLayout.css";
import React, { type JSX } from "react";
import { MusicType, type Music } from "../../type/musicType";
import { FaSpotify } from "react-icons/fa";
import { BsAppleMusic } from "react-icons/bs";
import { FaDeezer } from "react-icons/fa";
import { SiYoutubemusic } from "react-icons/si";
import { FaSoundcloud } from "react-icons/fa";
import getSongUrl from "../../utils/urlManager";
import { formatTrackName } from "../../utils/formatter";
import { Link } from "react-router-dom";
import { AiOutlineDownload } from "react-icons/ai";
import DownloadZipButton from "../../components/download-zip-button/download-zip-button";
import { useTranslation } from "react-i18next";
import { readFlacDuration } from "../../utils/flacMetadata";

interface SongPagesLayoutProps {
  song: Music;
}

export const SongPagesLayout: React.FC<SongPagesLayoutProps> = ({ song }) => {
  const { t } = useTranslation();
  const platformIcons: { [key: string]: JSX.Element } = {
    spotify: <FaSpotify className="platform-icon" />,
    applemusic: <BsAppleMusic className="platform-icon" />,
    deezer: <FaDeezer className="platform-icon" />,
    youtube: <SiYoutubemusic className="platform-icon" />,
    soundcloud: <FaSoundcloud className="platform-icon" />,
  };
  return (
    <div className="song-pages-layout">
      <div className="main-data">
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
      </div>
      <div className="bottom-section">{renderBottomSection(song)}</div>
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
  const [durations, setDurations] = React.useState<
    Record<string, number | null>
  >({});

  React.useEffect(() => {
    let isCurrent = true;
    setDurations({});

    parent.tracks.forEach((track) => {
      void readFlacDuration(track.fileUrl).then(
        (duration) => {
          if (isCurrent) {
            setDurations((current) => ({ ...current, [track.name]: duration }));
          }
        },
        (error: unknown) => {
          if (isCurrent) {
            console.error(`Unable to read FLAC duration for "${track.name}"`, error);
            setDurations((current) => ({ ...current, [track.name]: null }));
          }
        },
      );
    });

    return () => {
      isCurrent = false;
    };
  }, [parent.tracks]);

  return (
    <div className="track-list-container">
      <h2>{t("song.trackList")}</h2>
      <div className="track-list">
        {parent.tracks.map((track, index) => {
          const title = formatTrackName(track.name);
          const duration = durations[track.name];

          return (
            <Link
              to={getSongUrl(
                title,
                MusicType.SINGLE,
                parent.title,
                parent.type,
              )}
              key={track.name}
              className="track-card"
            >
              <span className="track-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="track-title">{title}</span>
              <span className="track-duration">
                {typeof duration === "number"
                  ? formatTrackDuration(duration)
                  : "—"}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

function formatTrackDuration(durationSeconds: number): string {
  const minutes = Math.floor(durationSeconds / 60);
  const seconds = String(durationSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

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
