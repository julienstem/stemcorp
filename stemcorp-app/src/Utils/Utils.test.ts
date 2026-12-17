import { describe, expect, it } from "vitest";
import { formatTrackName } from "./Formatter";
import getSongUrl from "./UrlManager";
import { MusicType } from "../Type/MusicType";

describe("formatTrackName", () => {
  it("retire le numéro de piste", () => {
    expect(formatTrackName("01_True Religion")).toBe("True Religion");
  });

  it("retire les numéros sur deux ou trois chiffres avec différents séparateurs", () => {
    expect(formatTrackName("02 - Midnight Sky")).toBe("Midnight Sky");
    expect(formatTrackName("104. Outro")).toBe("Outro");
  });

  it("conserve les espaces sans numéro", () => {
    expect(formatTrackName("Moonlight Sonata")).toBe("Moonlight Sonata");
  });

  it("gère une chaîne vide ou uniquement des espaces", () => {
    expect(formatTrackName("")).toBe("");
    expect(formatTrackName("   ")).toBe("");
  });
});

describe("getSongUrl", () => {
  it("construit l’URL d’une sortie en remplaçant les espaces par des tirets", () => {
    expect(getSongUrl("True Religion", MusicType.SINGLE)).toBe(
      "/songs/single/true-religion",
    );
  });

  it("normalise les accents, la casse et les caractères spéciaux", () => {
    expect(getSongUrl("L'Été 2026 / Remix!", MusicType.SINGLE)).toBe(
      "/songs/single/l-ete-2026-remix",
    );
  });

  it("construit l’URL d’une piste dans un projet parent", () => {
    expect(
      getSongUrl("Track Name", MusicType.SINGLE, "SERAPHIN", MusicType.ALBUM),
    ).toBe("/songs/album/seraphin/single/track-name");
  });

  it("ignore le parent si parentTitle ou parentType est manquant", () => {
    expect(
      getSongUrl("Track Name", MusicType.SINGLE, "SERAPHIN", undefined),
    ).toBe("/songs/single/track-name");

    expect(
      getSongUrl("Track Name", MusicType.SINGLE, undefined, MusicType.ALBUM),
    ).toBe("/songs/single/track-name");
  });
});
