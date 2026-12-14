import { forwardRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import type { ImageAsset } from "../data";
import { cn } from "../utils/cn";
import { formatINRNumber } from "../utils/currency";

export const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

/**
 * Scroll-triggered reveal backed by IntersectionObserver (via Framer Motion).
 * Uses `amount: "some"` so tall cards on compact mobile screens never remain hidden,
 * and cleans up automatically on unmount without leaking GSAP ScrollTriggers.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, delay, ease: EASE_LUXURY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial section header supporting both split (default) and stacked (sidebar) layouts,
 * plus automatic light/dark theme adaptation or forced dark-band styling.
 */
export function SectionHead({
  eyebrow,
  title,
  sub,
  dark = false,
  stacked = false,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  dark?: boolean;
  stacked?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <div
        className={cn(
          "flex flex-col gap-5",
          !stacked && "md:flex-row md:items-end md:justify-between md:gap-8"
        )}
      >
        <div>
          <p
            className={cn(
              "flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] uppercase",
              dark ? "text-[#E2C15A]" : "text-[#5C4033] dark:text-[#E2C15A]"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-px w-9 shrink-0",
                dark ? "bg-[#E2C15A]" : "bg-[#5C4033] dark:bg-[#E2C15A]"
              )}
            />
            {eyebrow}
          </p>
          <h2
            className={cn(
              "mt-4 font-serif text-[2.75rem] font-light leading-[0.96] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl",
              dark ? "text-[#F5EFE6]" : "text-[#241A17] dark:text-[#F5EFE6]"
            )}
          >
            {title}
          </h2>
        </div>
        {sub && (
          <p
            className={cn(
              "max-w-sm text-sm leading-relaxed sm:text-[15px]",
              dark ? "text-[#F5EFE6]/65" : "text-[#241A17]/65 dark:text-[#F5EFE6]/68"
            )}
          >
            {sub}
          </p>
        )}
      </div>
    </Reveal>
  );
}

/**
 * Consistently formatted Indian Rupee (₹ / INR) price with crisp lining numerals.
 */
export function Price({
  amount,
  className,
  showCode = false,
  suffix,
  serif = false,
}: {
  amount: number;
  className?: string;
  showCode?: boolean;
  suffix?: string;
  serif?: boolean;
}) {
  return (
    <span className={cn("num-lining inline-flex items-baseline whitespace-nowrap", className)}>
      <span
        className={cn(
          "font-sans not-italic",
          serif ? "mr-[0.06em] text-[0.76em] font-normal" : "mr-[0.04em]"
        )}
      >
        ₹
      </span>
      <span>{formatINRNumber(amount)}</span>
      {showCode && (
        <span className="ml-1.5 font-sans text-[0.48em] font-semibold tracking-[0.16em] uppercase opacity-60">
          INR
        </span>
      )}
      {suffix && (
        <span className="ml-1 font-sans text-[11px] font-medium tracking-normal opacity-60">
          {suffix}
        </span>
      )}
    </span>
  );
}

type SafeImageProps = {
  asset: ImageAsset;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Responsive image with `srcSet`, lazy loading, async decoding, and a graceful
 * warm fallback surface if a network request ever fails on mobile.
 */
export const SafeImage = forwardRef<HTMLImageElement, SafeImageProps>(function SafeImage(
  { asset, alt, sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw", priority = false, className },
  ref
) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt ?? asset.alt}
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-[#2E211C] via-[#241A17] to-[#160F0D] text-[#E2C15A]/50",
          className
        )}
      >
        <span className="font-serif text-lg tracking-[0.3em] uppercase">KOPPEE</span>
      </div>
    );
  }

  return (
    <img
      ref={ref}
      src={asset.src}
      srcSet={asset.srcSet}
      sizes={sizes}
      alt={alt ?? asset.alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailed(true)}
      className={cn("bg-[#EFE6D8] dark:bg-[#1B1310]", className)}
    />
  );
});
