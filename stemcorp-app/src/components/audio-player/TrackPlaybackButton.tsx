import { FaPause, FaPlay } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import type { Track } from "../../type/musicType";
import { useAudioPlayer } from "../../context/AudioPlayer/useAudioPlayer";

interface TrackPlaybackButtonProps {
  track: Track;
  title: string;
}

export default function TrackPlaybackButton({
  track,
  title,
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
      onClick={() => toggleTrack(track, title)}
    >
      {isCurrentTrackPlaying ? (
        <FaPause aria-hidden="true" />
      ) : (
        <FaPlay aria-hidden="true" />
      )}
    </button>
  );
}
