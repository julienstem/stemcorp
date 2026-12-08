import { useEffect, useState } from "react";
import { MusicType, type Music } from "../../Type/MusicType";
import MusicLoader from "../../Utils/SongLoader";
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
      const newMusicMap = new Map<MusicType, Music[]>([
        [MusicType.ALBUM, []],
        [MusicType.EP, []],
        [MusicType.SINGLE, []],
      ]);
      data.forEach((music) => {
        newMusicMap.get(music.type)?.push(music);
      });
      setMusics(newMusicMap);
      setLoading(false);
    });
  }, []);

  return (
    <MusicContext.Provider value={{ musics, loading }}>
      {children}
    </MusicContext.Provider>
  );
}
