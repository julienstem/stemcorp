import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import type { Track } from "../../type/musicType";
import {
  AudioPlayerContext,
  type CurrentTrack,
} from "./AudioPlayerContextStore";
import "./AudioPlayer.css";

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const audioRef = useRef<HTMLAudioElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const [currentTrack, setCurrentTrack] = useState<CurrentTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);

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
    (track: Track, title: string) => {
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
          }
          void audio.play().catch(reportPlaybackError);
        } else {
          audio.pause();
        }
        return;
      }

      setCurrentTrack({ fileUrl: track.fileUrl, title });
      audio.src = track.fileUrl;
      audio.currentTime = 0;
      void audio.play().catch(reportPlaybackError);
    },
    [currentTrack, reportPlaybackError],
  );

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
            <span aria-hidden="true">&times;</span>
          </button>
        )}
        {currentTrack && (
          <span className="audio-player-title">
            {t("player.nowPlaying", { title: currentTrack.title })}
          </span>
        )}
        <audio
          ref={audioRef}
          aria-label={t("player.label")}
          controls
          preload="none"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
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
