import "./SongTrackList.css";
import { useTranslation } from "react-i18next";
import type { Music } from "../../../../Type/MusicType";
import TracklistCard from "../../../../Components/TracklistCard/TracklistCard";

interface SongTrackListProps {
  parent: Music;
}

export default function SongTrackList({ parent }: SongTrackListProps) {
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
}
