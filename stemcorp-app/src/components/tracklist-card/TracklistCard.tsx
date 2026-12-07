import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MusicType, type Music, type Track } from "../../type/musicType";
import { formatTrackName } from "../../utils/formatter";
import { readFlacDuration } from "../../utils/flacMetadata";
import getSongUrl from "../../utils/urlManager";
import TrackPlaybackButton from "../audio-player/TrackPlaybackButton";
import "./TracklistCard.css";

interface TracklistCardProps {
  track: Track;
  index: number;
  parent?: Pick<Music, "title" | "type" | "tracks">;
}

export default function TracklistCard({
  track,
  index,
  parent,
}: TracklistCardProps) {
  const [duration, setDuration] = useState<number | null>(null);
  const title = formatTrackName(track.name) || track.name;
  const playlist =
    parent?.type === MusicType.ALBUM
      ? parent.tracks.map((nextTrack) => ({
          fileUrl: nextTrack.fileUrl,
          title: formatTrackName(nextTrack.name) || nextTrack.name,
        }))
      : [];

  useEffect(() => {
    let isCurrent = true;

    void readFlacDuration(track.fileUrl).then(
      (trackDuration) => {
        if (isCurrent) {
          setDuration(trackDuration);
        }
      },
      (error: unknown) => {
        if (isCurrent) {
          console.error(`Unable to read FLAC duration for "${track.name}"`, error);
          setDuration(null);
        }
      },
    );

    return () => {
      isCurrent = false;
    };
  }, [track.fileUrl, track.name]);

  return (
    <div className="track-card">
      <span className="track-number">
        {String(index + 1).padStart(2, "0")}
      </span>
      <TrackPlaybackButton
        track={track}
        title={title}
        playlist={playlist}
        playlistIndex={parent?.type === MusicType.ALBUM ? index : -1}
      />
      {parent ? (
        <Link
          to={getSongUrl(title, MusicType.SINGLE, parent.title, parent.type)}
          className="track-title"
        >
          {title}
        </Link>
      ) : (
        <span className="track-title">{title}</span>
      )}
      <span className="track-duration">
        {duration === null ? "—" : formatTrackDuration(duration)}
      </span>
    </div>
  );
}

function formatTrackDuration(durationSeconds: number): string {
  const minutes = Math.floor(durationSeconds / 60);
  const seconds = String(durationSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}
