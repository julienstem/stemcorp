import { FaPause, FaPlay } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import type { Track } from "../../Type/MusicType";
import { useAudioPlayer } from "../../Context/AudioPlayer/UseAudioPlayer";
import type { QueuedTrack } from "../../Context/AudioPlayer/AudioPlayerContextStore";

interface TrackPlaybackButtonProps {
  track: Track;
  title: string;
  playlist?: QueuedTrack[];
  playlistIndex?: number;
}

export default function TrackPlaybackButton({
  track,
  title,
  playlist,
  playlistIndex,
}: TrackPlaybackButtonProps) {
  const { t } = useTranslation();
  const { currentTrack, isPlaying, toggleTrack } = useAudioPlayer();
  const isCurrentTrack = currentTrack?.fileUrl === track.fileUrl;
  const isCurrentTrackPlaying = isCurrentTrack && isPlaying;

  return (
    <button
      type="button"
      className="track-play-button"
      aria-label={
        isCurrentTrackPlaying
          ? t("player.pauseTrack", { title })
          : t("player.playTrack", { title })
      }
      aria-pressed={isCurrentTrackPlaying}
      onClick={() => toggleTrack(track, title, playlist, playlistIndex)}
    >
      {isCurrentTrackPlaying ? (
        <FaPause aria-hidden="true" />
      ) : (
        <FaPlay aria-hidden="true" />
      )}
    </button>
  );
}
