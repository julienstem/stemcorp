import { useEffect, useState } from "react";
import { MusicType, type Music } from "../type/musicType";
import MusicLoader from "../utils/songLoader";
import { MusicContext } from "./MusicContextStore";

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [musics, setMusics] = useState<Map<MusicType, Music[]>>(
    new Map([
      [MusicType.ALBUM, []],
      [MusicType.EP, []],
      [MusicType.SINGLE, []],
    ]),
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    MusicLoader().then((data) => {
      setMusics((currentMusics) => {
        const newMusicMap = new Map<MusicType, Music[]>(currentMusics);
        data.forEach((music) => {
          const currentArray = newMusicMap.get(music.type) || [];
          newMusicMap.set(music.type, [...currentArray, music]);
        });
        return newMusicMap;
      });
      setLoading(false);
    });
  }, []);

  return (
    <MusicContext.Provider value={{ musics, loading }}>
      {children}
    </MusicContext.Provider>
  );
}
