import "./SongPlatformActions.css";
import { AiOutlineDownload } from "react-icons/ai";
import { BsAppleMusic } from "react-icons/bs";
import {
  FaDeezer,
  FaSoundcloud,
  FaSpotify,
} from "react-icons/fa";
import { SiYoutubemusic } from "react-icons/si";
import { Link } from "react-router-dom";
import type { JSX } from "react";
import DownloadZipButton from "../../../../Components/DownloadZipButton/DownloadZipButton";
import type { Music } from "../../../../Type/MusicType";

interface SongPlatformActionsProps {
  song: Music;
}

const platformIcons: Record<string, JSX.Element> = {
  spotify: <FaSpotify className="platform-icon" />,
  applemusic: <BsAppleMusic className="platform-icon" />,
  deezer: <FaDeezer className="platform-icon" />,
  youtube: <SiYoutubemusic className="platform-icon" />,
  soundcloud: <FaSoundcloud className="platform-icon" />,
};

export default function SongPlatformActions({
  song,
}: SongPlatformActionsProps) {
  return (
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
        <AiOutlineDownload className="platform-icon" />
      </DownloadZipButton>
    </div>
  );
}
