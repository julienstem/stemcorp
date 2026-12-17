import type { MusicType } from "../Type/MusicType";

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function getSongUrl(
  title: string,
  type: MusicType,
  parentTitle?: string,
  parentType?: string,
): string {
  const cleanTitle = slugify(title);
  const cleanType = slugify(type);

  if (parentTitle && parentType) {
    return `/songs/${slugify(parentType)}/${slugify(parentTitle)}/${cleanType}/${cleanTitle}`;
  }

  return `/songs/${cleanType}/${cleanTitle}`;
}
