export function formatTrackName(trackName: string): string {
  const trimmed = trackName.trim();
  if (!trimmed) {
    return "";
  }

  return trimmed.replace(/^\d+\s*(?:[_.-]+|\s*-\s*)\s*/, "").trim();
}
