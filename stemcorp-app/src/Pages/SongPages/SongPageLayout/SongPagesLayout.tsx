import "./SongPagesLayout.css";
import React from "react";
import { MusicType, type Music } from "../../../Type/MusicType";
import TracklistCard from "../../../Components/TracklistCard/TracklistCard";
import SongLyrics from "./SongLyrics/SongLyrics";
import SongPageHeader from "./SongPageHeader/SongPageHeader";
import SongTrackList from "./SongTrackList/SongTrackList";

interface SongPagesLayoutProps {
  song: Music;
  parentProject?: Pick<Music, "title" | "type">;
}

export const SongPagesLayout: React.FC<SongPagesLayoutProps> = ({
  song,
  parentProject,
}) => {
  const isSingle = song.type === MusicType.SINGLE;
  const track = song.tracks[0];

  return (
    <div
      className={`song-pages-layout${isSingle ? " single-song-layout" : ""}`}
    >
      <div className="main-data">
        <SongPageHeader song={song} parentProject={parentProject} />
      </div>
      {isSingle && track && (
        <div className="single-track-section">
          <TracklistCard track={track} index={0} />
        </div>
      )}
      <div className={`bottom-section${isSingle ? " single-lyrics-card" : ""}`}>
        {isSingle ? (
          <SongLyrics lyrics={track?.lyrics} />
        ) : (
          <SongTrackList parent={song} />
        )}
      </div>
    </div>
  );
};
