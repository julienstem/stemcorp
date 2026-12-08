import { beforeAll, describe, expect, it } from "vitest";
import { MusicType, type Music } from "../Type/MusicType";
import MusicLoader from "./SongLoader";

describe("MusicLoader", () => {
  let musicList: Music[];

  beforeAll(async () => {
    musicList = await MusicLoader();
  });

  it("retourne une seule entrée par projet", () => {
    const titles = musicList.map((music) => music.title);

    expect(titles.length).toBeGreaterThan(0);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("classe les projets selon leur dossier musical", () => {
    expect(
      musicList.find((music) => music.title === "SERAPHIN")?.type,
    ).toBe(MusicType.ALBUM);
    expect(
      musicList.find((music) => music.title === "Twin Activity")?.type,
    ).toBe(MusicType.EP);
    expect(
      musicList.find((music) => music.title === "True Religion")?.type,
    ).toBe(MusicType.SINGLE);
  });

  it("trie les pistes numérotées dans l'ordre numérique", () => {
    const album = musicList.find((music) => music.title === "STEMPCORP");

    expect(album?.tracks.map((track) => Number(track.name.split("_")[0]))).toEqual(
      Array.from({ length: 12 }, (_, index) => index + 1),
    );
  });

  it("réutilise le résultat déjà chargé", async () => {
    expect(await MusicLoader()).toBe(musicList);
  });
});
