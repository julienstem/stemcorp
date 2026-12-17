import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { FaStepBackward, FaStepForward } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { useTranslation } from "react-i18next";
import type { Track } from "../../Type/MusicType";
import {
  AudioPlayerContext,
  type CurrentTrack,
  type QueuedTrack,
} from "./AudioPlayerContextStore";
import "./AudioPlayer.css";

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const audioRef = useRef<HTMLAudioElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const [currentTrack, setCurrentTrack] = useState<CurrentTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    const player = playerRef.current;
    if (!player || !currentTrack) {
      document.documentElement.style.removeProperty("--audio-player-height");
      return;
    }

    const updateReservedSpace = () => {
      document.documentElement.style.setProperty(
        "--audio-player-height",
        `${player.getBoundingClientRect().height}px`,
      );
    };

    const resizeObserver = new ResizeObserver(updateReservedSpace);
    resizeObserver.observe(player);
    updateReservedSpace();

    return () => {
      resizeObserver.disconnect();
      document.documentElement.style.removeProperty("--audio-player-height");
    };
  }, [currentTrack]);

  const reportPlaybackError = useCallback((error: unknown) => {
    if (error instanceof DOMException && error.name === "AbortError") {
      return;
    }

    console.error("Audio playback failed", error);
    setIsPlaying(false);
    setPlaybackError(true);
  }, []);

  const toggleTrack = useCallback(
    (
      track: Track,
      title: string,
      playlist: QueuedTrack[] = [],
      playlistIndex = -1,
    ) => {
      const audio = audioRef.current;
      if (!audio) {
        setPlaybackError(true);
        return;
      }

      setPlaybackError(false);

      if (currentTrack?.fileUrl === track.fileUrl) {
        if (audio.paused) {
          if (audio.ended) {
            audio.currentTime = 0;
            setCurrentTime(0);
          }
          void audio.play().catch(reportPlaybackError);
        } else {
          audio.pause();
        }
        return;
      }

      setCurrentTrack({ fileUrl: track.fileUrl, title, playlist, playlistIndex });
      audio.src = track.fileUrl;
      audio.currentTime = 0;
      setCurrentTime(0);
      void audio.play().catch(reportPlaybackError);
    },
    [currentTrack, reportPlaybackError],
  );

  const playTrackAt = useCallback(
    (playlistIndex: number) => {
      const audio = audioRef.current;
      const track = currentTrack?.playlist[playlistIndex];
      if (!audio || !currentTrack || !track) {
        return;
      }

      setPlaybackError(false);
      setCurrentTrack({ ...currentTrack, ...track, playlistIndex });
      audio.src = track.fileUrl;
      audio.currentTime = 0;
      setCurrentTime(0);
      void audio.play().catch(reportPlaybackError);
    },
    [currentTrack, reportPlaybackError],
  );

  const handleTrackEnded = () => {
    const nextIndex = (currentTrack?.playlistIndex ?? -1) + 1;
    if (!currentTrack || nextIndex >= currentTrack.playlist.length) {
      setIsPlaying(false);
      return;
    }

    playTrackAt(nextIndex);
  };

  const handlePreviousTrack = () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) {
      return;
    }

    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    playTrackAt(currentTrack.playlistIndex - 1);
  };

  const canPlayPrevious =
    currentTrack !== null &&
    (currentTrack.playlistIndex > 0 || currentTime > 3);
  const canPlayNext =
    currentTrack !== null &&
    currentTrack.playlistIndex + 1 < currentTrack.playlist.length;

  const stopPlayback = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    setCurrentTrack(null);
    setIsPlaying(false);
    setPlaybackError(false);
    setCurrentTime(0);
  };

  return (
    <AudioPlayerContext.Provider
      value={{ currentTrack, isPlaying, toggleTrack }}
    >
      {children}
      <div
        ref={playerRef}
        className={`audio-player${currentTrack ? " audio-player--active" : ""}`}
        role="region"
        aria-label={t("player.label")}
        aria-hidden={!currentTrack}
      >
        {currentTrack && (
          <button
            type="button"
            className="audio-player-close"
            aria-label={t("player.close")}
            onClick={stopPlayback}
          >
            <IoMdClose aria-hidden="true" />
          </button>
        )}
        {currentTrack && (
          <span className="audio-player-title">
            {t("player.nowPlaying", { title: currentTrack.title })}
          </span>
        )}
        {currentTrack && (
          <div className="audio-player-track-controls">
            <button
              type="button"
              className="audio-player-track-control"
              aria-label={t("player.previousTrack")}
              disabled={!canPlayPrevious}
              onClick={handlePreviousTrack}
            >
              <FaStepBackward aria-hidden="true" />
            </button>
            <button
              type="button"
              className="audio-player-track-control"
              aria-label={t("player.nextTrack")}
              disabled={!canPlayNext}
              onClick={() => playTrackAt(currentTrack.playlistIndex + 1)}
            >
              <FaStepForward aria-hidden="true" />
            </button>
          </div>
        )}
        <audio
          ref={audioRef}
          aria-label={t("player.label")}
          controls
          preload="none"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(event) =>
            setCurrentTime(event.currentTarget.currentTime)
          }
          onSeeked={(event) => setCurrentTime(event.currentTarget.currentTime)}
          onEnded={handleTrackEnded}
          onError={(event) => {
            const error = event.currentTarget.error;
            if (error) {
              reportPlaybackError(error);
            }
          }}
        />
        {playbackError && (
          <span className="audio-player-error" role="alert">
            {t("player.error")}
          </span>
        )}
      </div>
    </AudioPlayerContext.Provider>
  );
}
