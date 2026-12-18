import { createContext } from "react";
import type { Music, MusicType } from "../../Type/MusicType";

export type MusicContextType = {
  musics: Map<MusicType, Music[]>;
  loading: boolean;
  latestRelease?: Music;
};

export const MusicContext = createContext<MusicContextType | null>(null);
