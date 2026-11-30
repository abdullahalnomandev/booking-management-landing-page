/** Extract YouTube video id from watch, Shorts, or youtu.be URLs. */
export function extractYoutubeVideoId(url: string): string | null {
  const trimmed = url.trim();
  const fromShorts = /youtube\.com\/shorts\/([^?&/]+)/i.exec(trimmed);
  if (fromShorts?.[1]) return fromShorts[1];
  const fromWatch = /[?&]v=([^?&/]+)/i.exec(trimmed);
  if (fromWatch?.[1]) return fromWatch[1];
  const fromShare = /youtu\.be\/([^?&/]+)/i.exec(trimmed);
  if (fromShare?.[1]) return fromShare[1];
  if (/^[\w-]{6,}$/i.test(trimmed)) return trimmed;
  return null;
}