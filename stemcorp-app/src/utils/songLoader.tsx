import type { Music, Track } from "../type/musicType";
import { MusicType } from "../type/musicType";

interface MusicMetadata {
  platforms?: Music["platforms"];
  releaseDate?: string;
}

let musicListPromise: Promise<Music[]> | undefined;

function MusicLoader(): Promise<Music[]> {
  if (!musicListPromise) {
    musicListPromise = loadMusicList();
  }
  return musicListPromise;
}

async function loadMusicList(): Promise<Music[]> {
  const musicList: Music[] = [];

  const songsDir = import.meta.glob("../assets/music/**/songs/*.flac", {
    eager: true,
    as: "url",
  });
  const coverDir = import.meta.glob("../assets/music/**/cover/*", {
    eager: true,
    as: "url",
  });
  const metadataFiles = import.meta.glob("../assets/music/**/metadata.json", {
    eager: true,
  });
  const lyricsFiles = import.meta.glob("../assets/music/**/lyrics/*.txt", {
    eager: true,
    as: "raw",
  });

  const songsMap = new Map<string, Map<string, string>>();
  const coverMap = new Map<string, string>();
  const typeMap = new Map<string, MusicType>();
  const lyricsMap = new Map<string, string>();

  for (const path in songsDir) {
    const parts = path.split("/");
    const projectName = parts[4];

    const name = parts.pop()?.replace(".flac", "").trim() || "Unknown";

    if (!songsMap.has(projectName)) {
      songsMap.set(projectName, new Map<string, string>());
      const type = path.includes("/album/")
        ? MusicType.ALBUM
        : path.includes("/ep/")
          ? MusicType.EP
          : MusicType.SINGLE;
      typeMap.set(projectName, type);
    }
    const importedSong = songsDir[path] as string | { default?: string };
    const fileUrl =
      typeof importedSong === "string"
        ? importedSong
        : importedSong.default || "";
    songsMap.get(projectName)?.set(name, fileUrl);
  }

  for (const path in coverDir) {
    const projectName = path.split("/")[4];
    if (!coverMap.has(projectName)) {
      const importedCover = coverDir[path] as string | { default?: string };
      coverMap.set(
        projectName,
        typeof importedCover === "string"
          ? importedCover
          : importedCover.default || "",
      );
    }
  }

  for (const path in lyricsFiles) {
    const projectName =
      path.split("/").pop()?.replace(".txt", "") || path.split("/")[4];
    lyricsMap.set(projectName, lyricsFiles[path] as string);
  }

  for (const projectName of songsMap.keys()) {
    const songs = songsMap.get(projectName);
    if (songs === undefined) {
      return [];
    }
    const coverUrl = coverMap.get(projectName) || "";
    const type = typeMap.get(projectName) || MusicType.SINGLE;
    const metaPath = Object.keys(metadataFiles).find((path) =>
      path.includes(`/${projectName}/`),
    );
    const importedMeta = metaPath ? metadataFiles[metaPath] : {};
    const metaModule = importedMeta as { default?: MusicMetadata } & MusicMetadata;
    const data = metaModule.default || metaModule;
    const tracks: Track[] = [...songs.entries()]
      .sort(([keyA], [keyB]) => {
        const orderA = /^(\d+)_/.exec(keyA);
        const orderB = /^(\d+)_/.exec(keyB);

        if (orderA && orderB) {
          return Number(orderA[1]) - Number(orderB[1]) || keyA.localeCompare(keyB);
        }
        if (orderA) return -1;
        if (orderB) return 1;
        return keyA.localeCompare(keyB);
      })
      .map(
        ([key, value]): Track => ({
          name: key,
          lyrics: lyricsMap.get(key),
          fileUrl: value,
        }),
      );

    musicList.push({
      title: projectName,
      coverUrl,
      tracks,
      type,
      platforms: data.platforms || {
        spotify: "",
        appleMusic: "",
        deezer: "",
        youtube: "",
        soundcloud: "",
      },
      available: true,
      releaseDate: data.releaseDate || "2000-01-01",
    });
  }
  musicList.sort(
    (a, b) =>
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime(),
  );

  return musicList;
}

export default MusicLoader;
