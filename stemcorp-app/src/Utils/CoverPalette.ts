export interface CoverPalette {
  accent: string;
  accentHover: string;
  accentStrong: string;
  accentSoft: string;
  accentGlow: string;
  accentSecondary: string;
  backgroundStart: string;
  backgroundEnd: string;
}

interface ColorBucket {
  count: number;
  red: number;
  green: number;
  blue: number;
}

interface ColorCandidate {
  color: [number, number, number];
  score: number;
}

const sampleSize = 48;
const darkSurface: [number, number, number] = [41, 41, 41];
const darkestSurface: [number, number, number] = [17, 16, 19];

export function extractCoverPalette(image: HTMLImageElement): CoverPalette | null {
  if (!image.naturalWidth || !image.naturalHeight) {
    return null;
  }

  const scale = Math.min(
    1,
    sampleSize / Math.max(image.naturalWidth, image.naturalHeight),
  );
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    return null;
  }

  context.drawImage(image, 0, 0, width, height);

  try {
    return createCoverPaletteFromPixels(
      context.getImageData(0, 0, width, height).data,
    );
  } catch (error) {
    console.warn("Could not read pixels from the song cover.", error);
    return null;
  }
}

export function createCoverPaletteFromPixels(
  pixels: Uint8ClampedArray,
): CoverPalette | null {
  const buckets = new Map<string, ColorBucket>();
  const lightCandidates: ColorCandidate[] = [];

  for (let index = 0; index + 3 < pixels.length; index += 4) {
    const red = pixels[index];
    const green = pixels[index + 1];
    const blue = pixels[index + 2];
    const alpha = pixels[index + 3];
    const brightness = (Math.max(red, green, blue) + Math.min(red, green, blue)) / 2;

    if (alpha < 200 || brightness < 18) {
      continue;
    }

    const key = `${Math.floor(red / 32)}-${Math.floor(green / 32)}-${Math.floor(blue / 32)}`;
    const bucket = buckets.get(key) ?? {
      count: 0,
      red: 0,
      green: 0,
      blue: 0,
    };
    bucket.count += 1;
    bucket.red += red;
    bucket.green += green;
    bucket.blue += blue;
    buckets.set(key, bucket);
  }

  const candidates: ColorCandidate[] = [];

  for (const bucket of buckets.values()) {
    const color: [number, number, number] = [
      bucket.red / bucket.count,
      bucket.green / bucket.count,
      bucket.blue / bucket.count,
    ];
    const maximum = Math.max(...color);
    const minimum = Math.min(...color);
    const saturation = maximum === 0 ? 0 : (maximum - minimum) / maximum;
    const brightness = (maximum + minimum) / 2;

    if (brightness >= 190 && (saturation < 0.22 || brightness >= 235)) {
      lightCandidates.push({
        color,
        score: bucket.count * (brightness / 255),
      });
    }

    if (brightness > 245) {
      continue;
    }
    if (saturation < 0.12) {
      continue;
    }

    const brightnessWeight = Math.max(
      0.25,
      1 - Math.abs(brightness - 140) / 180,
    );

    candidates.push({
      color,
      score: bucket.count * (0.5 + saturation) * brightnessWeight,
    });
  }

  candidates.sort((first, second) => second.score - first.score);
  const primary = candidates[0]?.color;
  if (!primary) {
    return null;
  }

  lightCandidates.sort((first, second) => second.score - first.score);
  const secondary =
    candidates.find((candidate) => colorDistance(primary, candidate.color) > 65)
      ?.color ?? primary;
  const lightHighlight = lightCandidates[0]?.color;
  const vividPrimary = boostSaturation(primary);
  const vividSecondary = boostSaturation(secondary);
  const accent = ensureContrast(vividPrimary, darkSurface, 3, [255, 255, 255]);
  const accentHover = ensureContrast(vividPrimary, darkSurface, 4.5, [
    255, 255, 255,
  ]);
  const accentStrong = ensureContrast(vividPrimary, [255, 255, 255], 4.5, [
    0, 0, 0,
  ]);

  return {
    accent: toHex(accent),
    accentHover: toHex(accentHover),
    accentStrong: toHex(accentStrong),
    accentSoft: toHex(mix(vividPrimary, darkestSurface, 0.8)),
    accentGlow: `rgba(${accent.join(", ")}, 0.45)`,
    accentSecondary: toHex(vividSecondary),
    backgroundStart: toHex(mix(darkSurface, vividPrimary, 0.4)),
    backgroundEnd: toHex(
      lightHighlight
        ? mix(darkestSurface, lightHighlight, 0.38)
        : mix(darkestSurface, vividSecondary, 0.32),
    ),
  };
}

function boostSaturation(
  [red, green, blue]: [number, number, number],
): [number, number, number] {
  const normalized = [red, green, blue].map((channel) => channel / 255);
  const maximum = Math.max(...normalized);
  const minimum = Math.min(...normalized);
  const lightness = (maximum + minimum) / 2;
  const difference = maximum - minimum;

  if (difference === 0) {
    return [red, green, blue];
  }

  let hue: number;
  if (maximum === normalized[0]) {
    hue = 60 * (((normalized[1] - normalized[2]) / difference) % 6);
  } else if (maximum === normalized[1]) {
    hue = 60 * ((normalized[2] - normalized[0]) / difference + 2);
  } else {
    hue = 60 * ((normalized[0] - normalized[1]) / difference + 4);
  }
  if (hue < 0) {
    hue += 360;
  }

  const saturation = Math.min(
    0.82,
    Math.max(0.5, (difference / (1 - Math.abs(2 * lightness - 1))) * 1.12),
  );
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const secondary = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  const offset = lightness - chroma / 2;
  const components =
    hue < 60
      ? [chroma, secondary, 0]
      : hue < 120
        ? [secondary, chroma, 0]
        : hue < 180
          ? [0, chroma, secondary]
          : hue < 240
            ? [0, secondary, chroma]
            : hue < 300
              ? [secondary, 0, chroma]
              : [chroma, 0, secondary];

  return components.map((channel) =>
    Math.round((channel + offset) * 255),
  ) as [number, number, number];
}

function colorDistance(
  first: [number, number, number],
  second: [number, number, number],
): number {
  return Math.sqrt(
    (first[0] - second[0]) ** 2 +
      (first[1] - second[1]) ** 2 +
      (first[2] - second[2]) ** 2,
  );
}

function ensureContrast(
  color: [number, number, number],
  background: [number, number, number],
  minimum: number,
  target: [number, number, number],
): [number, number, number] {
  let adjusted = color;
  for (let step = 0; step < 100; step += 1) {
    if (contrastRatio(adjusted, background) >= minimum) {
      return adjusted;
    }
    adjusted = mix(adjusted, target, 0.06);
  }
  return adjusted;
}

function contrastRatio(
  first: [number, number, number],
  second: [number, number, number],
): number {
  const luminance = (color: [number, number, number]) => {
    const channels = color.map((channel) => {
      const normalized = channel / 255;
      return normalized <= 0.04045
        ? normalized / 12.92
        : ((normalized + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  };

  const firstLuminance = luminance(first);
  const secondLuminance = luminance(second);
  return (
    (Math.max(firstLuminance, secondLuminance) + 0.05) /
    (Math.min(firstLuminance, secondLuminance) + 0.05)
  );
}

function mix(
  color: [number, number, number],
  target: [number, number, number],
  amount: number,
): [number, number, number] {
  return color.map((channel, index) =>
    Math.round(channel * (1 - amount) + target[index] * amount),
  ) as [number, number, number];
}

function toHex([red, green, blue]: [number, number, number]): string {
  return `#${[red, green, blue]
    .map((channel) => Math.round(channel).toString(16).padStart(2, "0"))
    .join("")}`;
}
