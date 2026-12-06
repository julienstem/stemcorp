import { beforeAll, describe, expect, it } from "vitest";
import { MusicType, type Music } from "../type/musicType";
import MusicLoader from "./songLoader";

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

  it("réutilise le résultat déjà chargé", async () => {
    expect(await MusicLoader()).toBe(musicList);
  });
});
