import { describe, expect, it } from "vitest";
import { formatTrackName } from "./Formatter";
import getSongUrl from "./UrlManager";
import { MusicType } from "../Type/MusicType";

describe("formatTrackName", () => {
  it("retire le numéro de piste", () => {
    expect(formatTrackName("01_True Religion")).toBe("True Religion");
  });

  it("conserve les espaces sans numéro", () => {
    expect(formatTrackName("Moonlight Sonata")).toBe("");
  });
});

describe("getSongUrl", () => {
  it("construit l’URL d’une sortie", () => {
    expect(getSongUrl("True Religion", MusicType.SINGLE)).toBe(
      "/songs/single/true religion",
    );
  });

  it("construit l’URL d’une piste dans un projet parent", () => {
    expect(
      getSongUrl("Track Name", MusicType.SINGLE, "SERAPHIN", MusicType.ALBUM),
    ).toBe("/songs/album/seraphin/single/track name");
  });
});
