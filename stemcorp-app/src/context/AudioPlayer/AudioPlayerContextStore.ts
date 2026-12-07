import { createContext } from "react";
import type { Track } from "../../type/musicType";

export interface CurrentTrack {
  fileUrl: string;
  title: string;
}

export interface AudioPlayerContextValue {
  currentTrack: CurrentTrack | null;
  isPlaying: boolean;
  toggleTrack: (track: Track, title: string) => void;
}

export const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(
  null,
);
