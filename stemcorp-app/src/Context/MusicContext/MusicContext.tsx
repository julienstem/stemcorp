import { useEffect, useMemo, useState } from "react";
import { MusicType, type Music } from "../../Type/MusicType";
import MusicLoader from "../../Utils/SongLoader";
import { MusicContext } from "./MusicContextStore";

function findLatestRelease(music: Map<MusicType, Music[]>): Music | undefined {
  const releases = [
    music.get(MusicType.ALBUM)?.[0],
    music.get(MusicType.EP)?.[0],
    music.get(MusicType.SINGLE)?.[0],
  ].filter((release): release is Music => Boolean(release));

  return releases.sort(
    (a, b) =>
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime(),
  )[0];
}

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

  const latestRelease = useMemo(() => findLatestRelease(musics), [musics]);

  return (
    <MusicContext.Provider value={{ musics, loading, latestRelease }}>
      {children}
    </MusicContext.Provider>
  );
}
