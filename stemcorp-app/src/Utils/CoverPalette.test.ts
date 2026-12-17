import { describe, expect, it } from "vitest";
import { createCoverPaletteFromPixels } from "./CoverPalette";

describe("createCoverPaletteFromPixels", () => {
  it("extracts a palette from visible cover colors", () => {
    const pixels = new Uint8ClampedArray([
      220, 40, 60, 255,
      220, 40, 60, 255,
      20, 120, 220, 255,
      20, 120, 220, 255,
      0, 0, 0, 255,
      255, 255, 255, 255,
      255, 0, 0, 0,
    ]);

    const palette = createCoverPaletteFromPixels(pixels);

    expect(palette).not.toBeNull();
    expect(palette?.accent).toMatch(/^#[0-9a-f]{6}$/);
    expect(palette?.accentSecondary).not.toBe(palette?.accent);
    expect(palette?.accentStrong).toMatch(/^#[0-9a-f]{6}$/);
  });

  it("returns no palette when pixels contain no usable colors", () => {
    const pixels = new Uint8ClampedArray([
      0, 0, 0, 255,
      255, 255, 255, 255,
      220, 40, 60, 0,
    ]);

    expect(createCoverPaletteFromPixels(pixels)).toBeNull();
  });

  it("prioritizes vivid colors over a larger neutral area", () => {
    const pixels = new Uint8ClampedArray(24 * 4);
    for (let index = 0; index < 20; index += 1) {
      pixels.set([112, 112, 112, 255], index * 4);
    }
    for (let index = 20; index < 24; index += 1) {
      pixels.set([220, 40, 60, 255], index * 4);
    }

    const palette = createCoverPaletteFromPixels(pixels);
    if (!palette) {
      throw new Error("Expected a palette for the vivid cover pixels.");
    }

    const channels = palette.accent.match(/^#(..)(..)(..)$/);
    if (!channels) {
      throw new Error("Expected the accent color to be a hex color.");
    }
    const [red, green, blue] = channels.slice(1).map((value) =>
      Number.parseInt(value, 16),
    );

    expect((Math.max(red, green, blue) - Math.min(red, green, blue)) / Math.max(red, green, blue))
      .toBeGreaterThan(0.65);
  });

  it("uses light cover colors to brighten the page gradient without replacing the accent", () => {
    const pixels = new Uint8ClampedArray(12 * 4);
    for (let index = 0; index < 8; index += 1) {
      pixels.set([220, 40, 60, 255], index * 4);
    }
    for (let index = 8; index < 12; index += 1) {
      pixels.set([255, 255, 255, 255], index * 4);
    }

    const palette = createCoverPaletteFromPixels(pixels);
    if (!palette) {
      throw new Error("Expected a palette for the vivid and light cover pixels.");
    }

    const accent = palette.accent.match(/^#(..)(..)(..)$/);
    const backgroundEnd = palette.backgroundEnd.match(/^#(..)(..)(..)$/);
    if (!accent || !backgroundEnd) {
      throw new Error("Expected palette colors to be hex values.");
    }
    const [accentRed, accentGreen] = accent
      .slice(1)
      .map((value) => Number.parseInt(value, 16));
    const backgroundChannels = backgroundEnd
      .slice(1)
      .map((value) => Number.parseInt(value, 16));

    expect(accentRed).toBeGreaterThan(accentGreen);
    expect(Math.min(...backgroundChannels)).toBeGreaterThan(90);
  });
});
