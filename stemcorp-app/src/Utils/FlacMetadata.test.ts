import { describe, expect, it } from "vitest";
import { parseFlacDuration } from "./FlacMetadata";

function createFlacHeader(sampleRate: number, durationSeconds: number) {
  const header = new Uint8Array(42);
  header.set([0x66, 0x4c, 0x61, 0x43, 0x00, 0x00, 0x00, 0x22]);

  header[18] = sampleRate >> 12;
  header[19] = (sampleRate >> 4) & 0xff;
  header[20] = (sampleRate & 0x0f) << 4;

  const samples = BigInt(sampleRate * durationSeconds);
  header[21] = Number((samples >> 32n) & 0x0fn);
  header[22] = Number((samples >> 24n) & 0xffn);
  header[23] = Number((samples >> 16n) & 0xffn);
  header[24] = Number((samples >> 8n) & 0xffn);
  header[25] = Number(samples & 0xffn);

  return header;
}

describe("parseFlacDuration", () => {
  it("lit la durée totale depuis le bloc STREAMINFO", () => {
    expect(parseFlacDuration(createFlacHeader(44100, 187))).toBe(187);
  });

  it("rejette un en-tête FLAC incomplet", () => {
    expect(() => parseFlacDuration(new Uint8Array(20))).toThrow(
      "Invalid or incomplete FLAC STREAMINFO header",
    );
  });
});
