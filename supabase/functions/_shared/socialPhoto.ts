// Supabase will recompress to WebP. It will not recompress a PNG: `quality` is
// ignored and a width-capped PNG comes back almost as large as the original
// (~2MB for the images article-image stores). Decoding that inside satori is
// what exceeds the social-image worker's CPU budget.

const OBJECT_MARKER = "/storage/v1/object/public/";

export function socialPhotoUrl(url: string, edge = 1024): string | null {
  const at = url.indexOf(OBJECT_MARKER);
  if (at < 0) return null;
  const base = url.slice(0, at) + "/storage/v1/render/image/public/" + url.slice(at + OBJECT_MARKER.length);
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}width=${edge}&quality=68&resize=contain&format=webp`;
}
