import { createContext } from "react";
import type { Track } from "../../type/musicType";

export interface QueuedTrack {
  fileUrl: string;
  title: string;
}

export interface CurrentTrack extends QueuedTrack {
  playlist: QueuedTrack[];
  playlistIndex: number;
}

export interface AudioPlayerContextValue {
  currentTrack: CurrentTrack | null;
  isPlaying: boolean;
  toggleTrack: (
    track: Track,
    title: string,
    playlist?: QueuedTrack[],
    playlistIndex?: number,
  ) => void;
}

export const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(
  null,
);
