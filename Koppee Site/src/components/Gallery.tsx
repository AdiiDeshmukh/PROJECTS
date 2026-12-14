import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { EASE_LUXURY, Reveal, SafeImage, SectionHead } from "./MotionPrimitives";

type GalleryProps = {
  onOverlayChange: (open: boolean) => void;
};

// Explicit 4 balanced columns (2x2 on mobile, 4 across on desktop) — avoids
// Safari's CSS `column-count` transform-clipping bugs during scroll animations.
const COLUMN_INDICES = [
  [0, 1],
  [2, 3],
  [4, 5],
  [6, 7],
] as const;

export default function Gallery({ onOverlayChange }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null;
  const total = GALLERY_ITEMS.length;

  useEffect(() => {
    onOverlayChange(isOpen);
    return () => {
      if (isOpen) onOverlayChange(false);
    };
  }, [isOpen, onOverlayChange]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  const close = useCallback(() => setActiveIndex(null), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  const currentItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      data-surface="dark"
      className="border-y border-white/5 bg-[#241A17] py-20 text-[#F5EFE6] sm:py-24 md:py-36 dark:border-white/8 dark:bg-[#0C0807]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
        <SectionHead
          dark
          eyebrow="Gallery"
          title={
            <>
              Moments in
              <br />
              <em className="italic text-[#E2C15A]">the ritual</em>
            </>
          }
          sub="Select any frame to view it full-screen. Swipe or use arrow keys to wander through the craft."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-14 lg:grid-cols-4">
          {COLUMN_INDICES.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3 sm:gap-4">
              {col.map((itemIdx) => {
                const item = GALLERY_ITEMS[itemIdx];
                return (
                  <Reveal key={itemIdx} delay={colIdx * 0.06} y={20}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(itemIdx)}
                      data-cursor="view"
                      aria-label={`Open photo: ${item.caption}`}
                      className="img-zoom group relative block w-full overflow-hidden rounded-2xl border border-white/10 text-left sm:rounded-3xl"
                    >
                      <SafeImage
                        asset={item.img}
                        sizes="(max-width: 1024px) 48vw, 24vw"
                        className={`${item.aspect} w-full object-cover`}
                      />
                      <span className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/65 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-4">
                        <span className="text-xs font-medium leading-snug text-[#F5EFE6]">
                          {item.caption}
                        </span>
                      </span>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {currentItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Gallery lightbox"
            data-surface="dark"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-[#0B0706]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#E2C15A] hover:text-[#E2C15A] sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#E2C15A] hover:text-[#E2C15A] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: EASE_LUXURY }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[82dvh] max-w-[88vw] flex-col items-center"
            >
              <img
                src={currentItem.img.src}
                srcSet={currentItem.img.srcSet}
                sizes="90vw"
                alt={currentItem.img.alt}
                decoding="async"
                className="max-h-[74dvh] w-auto max-w-full rounded-2xl object-contain shadow-2xl sm:rounded-3xl"
              />
              <div className="mt-4 flex flex-col items-center gap-1 text-center">
                <p className="font-serif text-lg italic text-[#F5EFE6] sm:text-xl">
                  {currentItem.caption}
                </p>
                <p className="num-lining text-[11px] font-semibold tracking-[0.22em] text-white/50">
                  {activeIndex + 1} / {total}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#E2C15A] hover:text-[#E2C15A] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
