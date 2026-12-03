import type { GalleryImage } from "./types";
import { safeLink } from "./validate";

/** At most this many screenshots per project. */
export const GALLERY_MAX = 12;

/** A gallery as stored (JSON), checked: only safe links, sensible sizes, short captions. */
export function cleanGallery(raw: unknown): GalleryImage[] {
  let list = raw;
  if (typeof list === "string") {
    try {
      list = JSON.parse(list);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(list)) return [];
  const out: GalleryImage[] = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const g = item as Record<string, unknown>;
    const src = typeof g.src === "string" ? safeLink(g.src) : "";
    // the same picture twice is kept once
    if (!src || out.some((o) => o.src === src)) continue;
    const thumb = typeof g.thumb === "string" ? safeLink(g.thumb) : "";
    const w = Number(g.w);
    const h = Number(g.h);
    const caption = typeof g.caption === "string" ? g.caption.trim().slice(0, 160) : "";
    out.push({
      src,
      ...(thumb ? { thumb } : {}),
      ...(Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0 ? { w: Math.round(w), h: Math.round(h) } : {}),
      ...(g.fit === "contain" ? { fit: "contain" as const } : {}),
      ...(caption ? { caption } : {}),
    });
    if (out.length === GALLERY_MAX) break;
  }
  return out;
}

/** The admin form shows a gallery as text: one image per line, "link | caption". */
export function galleryToText(gallery: GalleryImage[]) {
  return gallery.map((g) => (g.caption ? `${g.src} | ${g.caption}` : g.src)).join("\n");
}

/**
 * Reads the admin form's text back into a gallery. Images that were already there keep their
 * small copy and size. `badLine` is the first line whose link isn't usable (1-based), or 0.
 */
export function parseGalleryText(text: string, previous: GalleryImage[]): { gallery: GalleryImage[]; badLine: number } {
  const gallery: GalleryImage[] = [];
  const lines = text.split(/\r?\n/);
  for (const [i, raw] of lines.entries()) {
    const line = raw.trim();
    if (!line) continue;
    const bar = line.indexOf("|");
    const src = safeLink(bar >= 0 ? line.slice(0, bar) : line);
    if (!src) return { gallery: [], badLine: i + 1 };
    const caption = bar >= 0 ? line.slice(bar + 1).trim().slice(0, 160) : "";
    const known = previous.find((p) => p.src === src);
    const kept = known ? { thumb: known.thumb, w: known.w, h: known.h, fit: known.fit } : {};
    gallery.push({ ...kept, src, caption });
  }
  return { gallery: cleanGallery(gallery), badLine: 0 };
}

/**
 * Whether an image is best shown whole on a tile (a phone screenshot, a very wide terminal)
 * rather than filling it. Images made by scripts/make-previews.mjs carry the choice; for one
 * added by a link, the page measures it once it has loaded (`natural`).
 */
export function showsWhole(g: GalleryImage, natural?: { w: number; h: number }) {
  if (g.fit === "contain") return true;
  if ((g.w && g.h) || !natural?.w || !natural.h) return false;
  const ratio = natural.h / natural.w;
  return (ratio >= 1.55 && natural.w <= 1200) || ratio < 0.56;
}
