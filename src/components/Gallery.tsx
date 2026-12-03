"use client";
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type SyntheticEvent } from "react";
import { showsWhole } from "@/lib/gallery";
import type { GalleryImage } from "@/lib/types";

type Size = { w: number; h: number };

const pinchZoomed = () => (window.visualViewport?.scale ?? 1) > 1.02;

/** True while a phone's page is pinch-zoomed: a finger should then pan around, not flip pictures. */
function usePinchZoomed() {
  const [zoomed, setZoomed] = useState(false);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const check = () => setZoomed(pinchZoomed());
    vv.addEventListener("resize", check);
    return () => vv.removeEventListener("resize", check);
  }, []);
  return zoomed;
}

/**
 * Horizontal swipes with a finger or pen (a mouse has the arrow buttons). `consume()` tells
 * whether the gesture that just ended was a swipe, so the click that follows it can be ignored.
 */
function useSwipe(onSwipe: (dir: 1 | -1) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const handlers = {
    onPointerDown: (e: PointerEvent) => {
      swiped.current = false;
      start.current = e.pointerType === "mouse" || pinchZoomed() ? null : { x: e.clientX, y: e.clientY };
    },
    onPointerUp: (e: PointerEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        swiped.current = true;
        onSwipe(dx < 0 ? 1 : -1);
      }
    },
    onPointerCancel: () => {
      start.current = null;
    },
  };
  const consume = () => {
    const was = swiped.current;
    swiped.current = false;
    return was;
  };
  return { handlers, consume };
}

/**
 * A project's screenshots: each one shown whole in a frame, with arrows (or a swipe), a strip of
 * thumbnails, and a full-screen viewer for reading the details. Keyboard: ← and → move, Esc closes.
 */
export default function Gallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const n = images.length;
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [natural, setNatural] = useState<Record<string, Size>>({});
  const dialog = useRef<HTMLDialogElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const zoomed = usePinchZoomed();
  const go = useCallback((d: number) => setActive((i) => (i + d + n) % n), [n]);
  const stageSwipe = useSwipe(go);
  const boxSwipe = useSwipe(go);

  // Keep the active thumbnail in view, scrolling only the strip (never the page).
  useEffect(() => {
    const el = strip.current;
    const b = el?.children[active] as HTMLElement | undefined;
    if (!el || !b) return;
    if (b.offsetLeft < el.scrollLeft || b.offsetLeft + b.offsetWidth > el.scrollLeft + el.clientWidth) {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: b.offsetLeft - (el.clientWidth - b.offsetWidth) / 2, behavior: still ? "auto" : "smooth" });
    }
  }, [active]);

  // Once someone starts looking, the pictures either side load in advance, so flipping is instant.
  useEffect(() => {
    if (!engaged || n < 2) return;
    for (const d of [1, -1]) new Image().src = images[(active + d + n) % n].src;
  }, [engaged, active, images, n]);

  // While the viewer is open, the page behind it stays put.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add("lb-open");
    return () => html.classList.remove("lb-open");
  }, [open]);

  if (!n) return null;
  const g = images[Math.min(active, n - 1)];
  const alt = (img: GalleryImage, i: number) => img.caption || `${title}: screenshot ${i + 1}`;
  const size = (img: GalleryImage): Size | undefined => (img.w && img.h ? { w: img.w, h: img.h } : natural[img.src]);
  const sz = size(g);
  const tall = !!sz && sz.h / sz.w > 1.25;
  const captions = images.some((img) => img.caption);
  // Images added by a link come without a size: learn it from the full image once it loads.
  const measure = (img: GalleryImage) => (e: SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth: w, naturalHeight: h, currentSrc } = e.currentTarget;
    if (img.w || natural[img.src] || !w || !h || !currentSrc.endsWith(img.src)) return;
    setNatural((m) => ({ ...m, [img.src]: { w, h } }));
  };
  const show = () => {
    if (stageSwipe.consume()) return;
    dialog.current?.showModal();
    closeBtn.current?.focus();
    setOpen(true);
    setEngaged(true);
  };
  const close = () => dialog.current?.close();
  const keys = (e: KeyboardEvent) => {
    if (n < 2 || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    e.preventDefault();
    go(e.key === "ArrowRight" ? 1 : -1);
  };
  const engage = () => setEngaged(true);

  return (
    <div className="gallery" onKeyDown={keys} onPointerEnter={engage} onFocus={engage}>
      <div className={`gal-stage${zoomed ? " zoomed" : ""}`} {...stageSwipe.handlers}>
        <button type="button" className="gal-main" onClick={show} aria-label={`Open full size: ${alt(g, active)}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={g.src}
            src={g.src}
            width={sz?.w}
            height={sz?.h}
            className={sz ? undefined : "free"}
            alt={alt(g, active)}
            decoding="async"
            onLoad={measure(g)}
          />
          <span className="gal-zoom" aria-hidden>
            <Maximize2 size={13} strokeWidth={2.8} /> zoom
          </span>
        </button>
        {n > 1 && (
          <>
            <button type="button" className="gal-arrow prev" onClick={() => go(-1)} aria-label="Previous screenshot">
              <ChevronLeft size={22} strokeWidth={2.8} aria-hidden />
            </button>
            <button type="button" className="gal-arrow next" onClick={() => go(1)} aria-label="Next screenshot">
              <ChevronRight size={22} strokeWidth={2.8} aria-hidden />
            </button>
          </>
        )}
      </div>

      {(n > 1 || captions) && (
        <div className="gal-info">
          {n > 1 && (
            <span className="gal-count">
              {active + 1} / {n}
            </span>
          )}
          {captions && (
            // Every caption sits in the same spot and only the current one shows, so the strip
            // below never jumps when a caption is longer than the last.
            <div className="gal-caps" aria-live="polite">
              {images.map((img, i) => (
                <p key={img.src} className={i === active ? "on" : undefined}>
                  {img.caption}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {n > 1 && (
        <div className="gal-strip" ref={strip}>
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className={`gal-thumb${i === active ? " on" : ""}${showsWhole(img, natural[img.src]) ? " whole" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`Screenshot ${i + 1}: ${alt(img, i)}`}
              aria-current={i === active}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.thumb || img.src} alt="" loading="lazy" decoding="async" onLoad={measure(img)} />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        className={`lightbox${zoomed ? " zoomed" : ""}`}
        aria-label={`Screenshots of ${title}`}
        onClose={() => setOpen(false)}
        {...boxSwipe.handlers}
        onClick={(e) => {
          // A tap on the dark background (not the picture or a button) closes the viewer.
          if (boxSwipe.consume()) return;
          const t = e.target as HTMLElement;
          if (t === e.currentTarget || t.classList.contains("lb-stage")) close();
        }}
      >
        <div className="lb-bar">
          {n > 1 && (
            <span className="lb-count">
              {active + 1} / {n}
            </span>
          )}
          <a className="lb-link" href={g.src} target="_blank" rel="noopener noreferrer">
            original <ExternalLink size={14} aria-hidden />
          </a>
          <button type="button" className="lb-close" onClick={close} aria-label="Close" ref={closeBtn}>
            <X size={22} strokeWidth={2.8} aria-hidden />
          </button>
        </div>
        <div className={`lb-stage${tall ? " tall" : ""}`}>
          {open && (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={g.src} src={g.src} alt={alt(g, active)} width={sz?.w} height={sz?.h} onLoad={measure(g)} />
          )}
        </div>
        {g.caption && <p className="lb-caption">{g.caption}</p>}
        {n > 1 && (
          <>
            <button type="button" className="lb-arrow prev" onClick={() => go(-1)} aria-label="Previous screenshot">
              <ChevronLeft size={26} strokeWidth={2.8} aria-hidden />
            </button>
            <button type="button" className="lb-arrow next" onClick={() => go(1)} aria-label="Next screenshot">
              <ChevronRight size={26} strokeWidth={2.8} aria-hidden />
            </button>
          </>
        )}
      </dialog>
    </div>
  );
}
