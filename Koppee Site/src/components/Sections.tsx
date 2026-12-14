import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Award,
  Check,
  Flame,
  Leaf,
  Minus,
  Plus,
  ShieldCheck,
} from "lucide-react";
import {
  BRAND,
  CATEGORIES,
  COFFEES,
  FAQS,
  JOURNEY,
  PRODUCTS,
  STATS,
  STORY_CHAPTERS,
  type Coffee,
  type CoffeeCategory,
} from "../data";
import { cn } from "../utils/cn";
import { formatINR } from "../utils/currency";
import { EASE_LUXURY, Price, Reveal, SafeImage, SectionHead } from "./MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

/* ==================== Marquee ==================== */
const MARQUEE_ITEMS = [
  "Single Origin",
  "Small Batch",
  "Direct Trade",
  "Roasted in Pune",
  "KOPPEE",
  "Est. 2016",
] as const;

export function Marquee() {
  const track = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, i) => (
        <span key={i} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-serif text-xl italic tracking-wide md:text-2xl">{text}</span>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#E2C15A]" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      data-surface="dark"
      aria-label="KOPPEE highlights: Single Origin, Small Batch, Direct Trade, Roasted in Pune, Est. 2016"
      className="marquee-wrap overflow-hidden border-y border-[#241A17]/10 bg-[#241A17] py-4 text-[#F5EFE6] dark:border-white/8 dark:bg-[#0C0807]"
    >
      <div className="animate-marquee flex w-max">
        {track}
        <div aria-hidden="true">{track}</div>
      </div>
    </div>
  );
}

/* ==================== Interactive Story (Sticky Split) ==================== */
export function Story({ onNavigate }: { onNavigate: (href: string) => void }) {
  const rootRef = useRef<HTMLElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  // Sync sticky photo only on desktop (lg+) to keep mobile scrolling ultra-light
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      panelRefs.current.forEach((el, i) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 58%",
          end: "bottom 52%",
          onEnter: () => setActive(i),
          onEnterBack: () => setActive(i),
        });
      });
    });
    return () => mm.revert();
  }, []);

  const jumpToChapter = (index: number) => {
    setActive(index);
    onNavigate(`#story-chapter-${index + 1}`);
  };

  return (
    <section
      ref={rootRef}
      id="story"
      className="relative bg-[#F8F5F0] py-20 sm:py-24 md:py-36 dark:bg-[#120D0B]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
        <SectionHead
          eyebrow="Our Story"
          title={
            <>
              A journey from
              <br />
              <em className="italic text-[#5C4033] dark:text-[#D6AB80]">mountain to cup</em>
            </>
          }
          sub="Three chapters. One obsession. Explore how KOPPEE brings the world's rarest micro-lots through our Pune roastery to your morning ritual."
        />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          {/* Sticky crossfading image (desktop) */}
          <div className="relative hidden lg:block">
            <div className="sticky top-28 aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-[#241A17]/10 shadow-[0_30px_70px_rgba(36,26,23,0.16)] dark:border-white/10 dark:shadow-[0_30px_70px_rgba(0,0,0,0.55)]">
              {STORY_CHAPTERS.map((chapter, i) => (
                <SafeImage
                  key={chapter.title}
                  asset={chapter.img}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out",
                    active === i ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  )}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140D0B]/55 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3">
                <span className="num-lining rounded-full border border-white/25 bg-[#F8F5F0]/90 px-4 py-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#241A17] backdrop-blur-md dark:border-white/15 dark:bg-[#16100D]/85 dark:text-[#F5EFE6]">
                  Chapter 0{active + 1} / 0{STORY_CHAPTERS.length}
                </span>
                <span className="text-xs font-medium text-[#F5EFE6]/85">
                  {STORY_CHAPTERS[active].meta}
                </span>
              </div>
            </div>
          </div>

          {/* Chapters */}
          <div className="space-y-14 sm:space-y-20 lg:space-y-28 lg:py-10">
            {STORY_CHAPTERS.map((chapter, i) => (
              <div
                key={chapter.title}
                id={`story-chapter-${i + 1}`}
                ref={(el) => {
                  panelRefs.current[i] = el;
                }}
                className="flex flex-col justify-center lg:min-h-[46vh]"
              >
                <Reveal>
                  <p
                    className={cn(
                      "num-lining font-serif text-6xl leading-none transition-colors duration-500 sm:text-7xl",
                      active === i
                        ? "text-[#D4AF37] dark:text-[#E2C15A]"
                        : "text-[#D4AF37] lg:text-[#241A17]/15 dark:text-[#E2C15A] dark:lg:text-[#F5EFE6]/15"
                    )}
                  >
                    0{i + 1}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-light text-[#241A17] sm:text-4xl md:text-5xl dark:text-[#F5EFE6]">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5C4033]/75 dark:text-[#D6AB80]/80">
                    {chapter.meta}
                  </p>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#241A17]/68 dark:text-[#F5EFE6]/70">
                    {chapter.body}
                  </p>

                  {/* Mobile & tablet inline image */}
                  <div className="mt-6 overflow-hidden rounded-2xl border border-[#241A17]/8 shadow-lg sm:rounded-3xl lg:hidden dark:border-white/10">
                    <SafeImage
                      asset={chapter.img}
                      sizes="(max-width: 1024px) 94vw, 50vw"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>

                  {/* Interactive chapter indicator (desktop) */}
                  <div className="mt-7 hidden items-center gap-2 lg:flex">
                    {STORY_CHAPTERS.map((item, j) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => jumpToChapter(j)}
                        aria-label={`Jump to chapter ${j + 1}: ${item.title}`}
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-500",
                          j === i
                            ? "w-10 bg-[#241A17] dark:bg-[#E2C15A]"
                            : "w-4 bg-[#241A17]/20 hover:bg-[#241A17]/40 dark:bg-white/20 dark:hover:bg-white/40"
                        )}
                      />
                    ))}
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================== Coffee Showcase (3D Tilt Cards) ==================== */
function TiltCard({
  coffee,
  index,
  onSelect,
}: {
  coffee: Coffee;
  index: number;
  onSelect: (coffee: Coffee) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const img = imgRef.current;
    return () => {
      gsap.killTweensOf([card, img]);
    };
  }, []);

  const canTilt = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !canTilt()) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(cardRef.current, {
      rotateY: x * 8,
      rotateX: -y * 8,
      y: -6,
      duration: 0.45,
      ease: "power3.out",
      transformPerspective: 950,
      overwrite: "auto",
    });
    if (imgRef.current) {
      gsap.to(imgRef.current, {
        x: x * 14,
        y: y * 14,
        scale: 1.07,
        duration: 0.55,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  const onLeave = () => {
    if (!cardRef.current || !canTilt()) return;
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.65,
      ease: "power3.out",
      overwrite: "auto",
    });
    if (imgRef.current) {
      gsap.to(imgRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.65,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(coffee);
    }
  };

  return (
    <Reveal delay={(index % 3) * 0.07}>
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        onClick={() => onSelect(coffee)}
        onKeyDown={handleKeyDown}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-cursor="view"
        aria-label={`Inspect ${coffee.name}, ${coffee.origin}, ${formatINR(coffee.price)}`}
        className="shine group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#241A17]/8 bg-white shadow-[var(--shadow-card)] transition-[box-shadow,border-color] duration-500 hover:shadow-[var(--shadow-card-hover)] sm:rounded-[1.75rem] dark:border-white/10 dark:bg-[#211814] dark:hover:border-[#E2C15A]/30"
      >
        <div data-surface="dark" className="relative overflow-hidden">
          <SafeImage
            ref={imgRef}
            asset={coffee.img}
            sizes="(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 32vw"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140D0B]/80 via-[#140D0B]/15 to-transparent" />

          {coffee.tag && (
            <span className="absolute left-4 top-4 rounded-full bg-[#E2C15A] px-3 py-1 text-[10px] font-bold tracking-[0.16em] uppercase text-[#160F0D]">
              {coffee.tag}
            </span>
          )}
          <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[10px] font-semibold tracking-wide text-white backdrop-blur-md">
            {coffee.roast} Roast
          </span>

          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
            <div className="min-w-0">
              <p className="truncate text-[10px] font-medium tracking-[0.24em] uppercase text-white/80">
                {coffee.origin}
              </p>
              <h3 className="mt-0.5 font-serif text-2xl italic leading-tight sm:text-3xl">
                {coffee.name}
              </h3>
            </div>
            <div className="shrink-0 text-right">
              <Price amount={coffee.price} serif className="font-serif text-2xl leading-none" />
              <p className="mt-0.5 text-[10px] tracking-wider uppercase text-white/65">
                {coffee.weight}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-between gap-3 px-4 py-4 sm:px-5">
          <div className="flex flex-wrap gap-1.5">
            {coffee.notes.map((note) => (
              <span
                key={note}
                className="rounded-full bg-[#EFE6D8] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#5C4033] dark:bg-[#E2C15A]/12 dark:text-[#E9CFA0]"
              >
                {note}
              </span>
            ))}
          </div>
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#241A17] text-[#F8F5F0] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#D4AF37] group-hover:text-[#160F0D] dark:bg-white/10 dark:text-[#F5EFE6] dark:group-hover:bg-[#E2C15A] dark:group-hover:text-[#120D0B]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Reveal>
  );
}

export function Showcase({ onSelectCoffee }: { onSelectCoffee: (coffee: Coffee) => void }) {
  return (
    <section
      id="collection"
      className="bg-[#EFE6D8]/65 py-20 sm:py-24 md:py-36 dark:bg-[#19120F]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
        <SectionHead
          eyebrow="The Collection"
          title={
            <>
              Coffees worth
              <br />
              <em className="italic text-[#5C4033] dark:text-[#D6AB80]">slowing down for</em>
            </>
          }
          sub="Six signature lots. Each one cupped 40+ times before it earns the KOPPEE seal. Tap any coffee for tasting notes and grind options."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {COFFEES.map((coffee, i) => (
            <TiltCard key={coffee.id} coffee={coffee} index={i} onSelect={onSelectCoffee} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==================== Coffee Journey Timeline ==================== */
export function Journey() {
  const trackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const line = lineRef.current;
    const orb = orbRef.current;
    if (!track || !line) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(line, { scaleY: 1 });
      if (orb) gsap.set(orb, { opacity: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top 68%",
          end: "bottom 62%",
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        line,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", transformOrigin: "top center" },
        0
      );

      if (orb) {
        tl.fromTo(
          orb,
          { y: 0 },
          { y: () => track.offsetHeight, ease: "none" },
          0
        );
      }
    }, track);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      data-surface="dark"
      data-cursor="timeline"
      className="relative overflow-hidden border-y border-white/5 bg-[#241A17] py-20 text-[#F5EFE6] sm:py-24 md:py-36 dark:border-white/8 dark:bg-[#0C0807]"
    >
      {/* Subtle radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(79,107,87,0.22)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-20 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(226,193,90,0.09)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1120px] px-4 sm:px-6 md:px-8">
        <SectionHead
          dark
          eyebrow="The Journey"
          title={
            <>
              From cherry
              <br />
              <em className="italic text-[#E2C15A]">to cup</em>
            </>
          }
          sub="Follow a single bean through six patient stages — from misty volcanic slopes to our Pune roastery and your cup."
        />

        <div ref={trackRef} className="relative mt-16 md:mt-24">
          {/* Base spine */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-0 h-full w-px -translate-x-1/2 bg-white/12 md:left-1/2"
          />
          {/* Scroll-scrubbed gold progress spine (inline transform avoids Tailwind v4 `scale` clash with GSAP) */}
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transform: "scaleY(0)" }}
            className="absolute left-5 top-0 -ml-px h-full w-[2px] origin-top bg-gradient-to-b from-[#E2C15A] via-[#D4AF37] to-[#6C9177] md:left-1/2"
          />
          {/* Traveling luminous marker */}
          <div
            ref={orbRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-0 z-10 md:left-1/2"
          >
            <span className="-ml-2 -mt-2 block h-4 w-4 rounded-full border-2 border-[#F5EFE6] bg-[#E2C15A] shadow-[0_0_20px_#E2C15A]" />
          </div>

          <div className="space-y-14 sm:space-y-20 md:space-y-24">
            {JOURNEY.map((stage, i) => {
              const isOdd = i % 2 === 1;
              return (
                <Reveal key={stage.step} y={24}>
                  <div className="relative grid items-center gap-6 md:grid-cols-2 md:gap-16">
                    {/* Copy (hugs the central spine on desktop) */}
                    <div
                      className={cn(
                        "pl-14 md:pl-0",
                        isOdd ? "md:order-2 md:text-left" : "md:text-right"
                      )}
                    >
                      <p className="num-lining font-serif text-5xl italic leading-none text-[#E2C15A]/85 sm:text-6xl">
                        {stage.step}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl font-light sm:text-4xl md:text-5xl">
                        {stage.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-3 max-w-md text-sm leading-relaxed text-[#F5EFE6]/65 sm:text-[15px]",
                          !isOdd && "md:ml-auto"
                        )}
                      >
                        {stage.desc}
                      </p>
                      <span className="mt-4 inline-block rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1 text-[10px] font-bold tracking-[0.2em] uppercase text-[#F5EFE6]/80">
                        {stage.label}
                      </span>
                    </div>

                    {/* Visual */}
                    <div className={cn("pl-14 md:pl-0", isOdd && "md:order-1")}>
                      <div className="img-zoom overflow-hidden rounded-2xl border border-white/10 shadow-2xl sm:rounded-[1.5rem]">
                        <SafeImage
                          asset={stage.img}
                          sizes="(max-width: 768px) 84vw, 42vw"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Spine node */}
                    <div
                      aria-hidden="true"
                      className="absolute left-5 top-3 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-[#E2C15A]/40 bg-[#241A17] md:left-1/2 md:top-1/2 md:-translate-y-1/2 dark:bg-[#0C0807]"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#E2C15A]" />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================== Shop / Featured Products ==================== */
export function Products({
  onSelectCoffee,
  onQuickAdd,
}: {
  onSelectCoffee: (coffee: Coffee) => void;
  onQuickAdd: (coffee: Coffee) => void;
}) {
  const [category, setCategory] = useState<CoffeeCategory>("All");
  const [addedId, setAddedId] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const filtered =
    category === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Keep ScrollTrigger measurements accurate after filtered grid height changes
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 420);
    return () => window.clearTimeout(id);
  }, [category]);

  const handleAdd = (coffee: Coffee) => {
    onQuickAdd(coffee);
    setAddedId(coffee.id);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAddedId(null), 1300);
  };

  return (
    <section
      id="shop"
      className="bg-[#F8F5F0] py-20 sm:py-24 md:py-36 dark:bg-[#120D0B]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
        <SectionHead
          eyebrow="Shop · INR (₹)"
          title={
            <>
              The full
              <br />
              <em className="italic text-[#5C4033] dark:text-[#D6AB80]">collection</em>
            </>
          }
          sub={`Whole bean or ground to order. Roasted in Pune and shipped within 24 hours. Free India delivery on orders over ${formatINR(BRAND.freeShippingThreshold)}.`}
        />

        {/* Filter tabs + currency caption */}
        <Reveal>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter coffees by category"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((c) => {
                const isActive = category === c;
                return (
                  <button
                    key={c}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setCategory(c)}
                    className={cn(
                      "relative rounded-full px-4 py-2.5 text-[11px] font-bold tracking-[0.15em] uppercase transition-colors duration-300 sm:px-5",
                      isActive
                        ? "text-[#F8F5F0] dark:text-[#120D0B]"
                        : "border border-[#241A17]/15 bg-white/60 text-[#241A17]/65 hover:border-[#241A17]/40 hover:text-[#241A17] dark:border-white/12 dark:bg-[#211814]/65 dark:text-[#F5EFE6]/65 dark:hover:border-[#E2C15A]/40 dark:hover:text-[#F5EFE6]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="shop-filter-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#241A17] dark:bg-[#E2C15A]"
                      />
                    )}
                    <span className="relative z-10">{c}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#241A17]/50 dark:text-[#F5EFE6]/50">
              All prices in INR (₹) · Incl. of taxes
            </p>
          </div>
        </Reveal>

        {/* Smoothly animated product grid (never gets stuck at opacity 0) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_LUXURY }}
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((product, i) => {
              const isAdded = addedId === product.id;
              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(i * 0.045, 0.25),
                    ease: EASE_LUXURY,
                  }}
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#241A17]/8 bg-white shadow-sm transition-[box-shadow,border-color,transform] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] dark:border-white/10 dark:bg-[#211814] dark:hover:border-[#E2C15A]/30"
                >
                  <button
                    type="button"
                    onClick={() => onSelectCoffee(product)}
                    data-cursor="view"
                    aria-label={`View details for ${product.name}`}
                    className="img-zoom relative block w-full overflow-hidden text-left"
                  >
                    <SafeImage
                      asset={product.img}
                      sizes="(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 32vw"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase text-[#241A17] backdrop-blur-md dark:bg-[#16100D]/85 dark:text-[#F5EFE6]">
                      {product.category}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onSelectCoffee(product)}
                          className="text-left font-serif text-2xl leading-tight text-[#241A17] transition-colors hover:text-[#5C4033] dark:text-[#F5EFE6] dark:hover:text-[#E2C15A]"
                        >
                          {product.name}
                        </button>
                        <p className="mt-1 text-xs text-[#241A17]/58 dark:text-[#F5EFE6]/58">
                          {product.origin} · {product.roast}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <Price
                          amount={product.price}
                          serif
                          className="font-serif text-2xl leading-none text-[#241A17] dark:text-[#E2C15A]"
                        />
                        <p className="mt-0.5 text-[10px] tracking-wider uppercase text-[#241A17]/45 dark:text-[#F5EFE6]/45">
                          {product.weight}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-[#241A17]/8 pt-3.5 dark:border-white/8">
                      <p className="truncate text-[11px] text-[#5C4033]/80 dark:text-[#D6AB80]/80">
                        {product.notes.join(" · ")}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        data-cursor="gold"
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[10px] font-bold tracking-[0.16em] uppercase transition-all duration-300 active:scale-95",
                          isAdded
                            ? "bg-[#4F6B57] text-white"
                            : "bg-[#241A17] text-[#F8F5F0] hover:bg-[#5C4033] dark:bg-[#E2C15A] dark:text-[#120D0B] dark:hover:bg-[#F5EFE6]"
                        )}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Added
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" /> Add
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ==================== Statistics + Why Choose KOPPEE ==================== */
function Counter({
  to,
  decimals = 0,
  suffix = "",
}: {
  to: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const format = (val: number) =>
      `${decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-IN")}${suffix}`;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = format(to);
      return;
    }

    let tween: gsap.core.Tween | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        const obj = { v: 0 };
        tween = gsap.to(obj, {
          v: to,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = format(obj.v);
          },
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [to, decimals, suffix]);

  return (
    <span ref={ref} className="num-lining">
      0{suffix}
    </span>
  );
}

const WHY_ITEMS = [
  {
    icon: Leaf,
    title: "Direct Trade",
    desc: "We pay 2–3× commodity price and publish every farm-gate contract. Growers are partners, never just suppliers.",
  },
  {
    icon: Flame,
    title: "Small-Batch Roast",
    desc: "12 kg runs, roasted to order in Pune. No warehouse shelves, no stale beans — sealed and shipped fresh.",
  },
  {
    icon: Award,
    title: "98+ Cup Score",
    desc: "Every lot is cupped by certified Q-Graders. Only the top 5% of global harvests earns the KOPPEE seal.",
  },
  {
    icon: ShieldCheck,
    title: "Carbon Neutral",
    desc: "Every shipment offset, every pouch compostable. Thoughtful luxury should never cost the earth.",
  },
] as const;

export function StatsWhy() {
  return (
    <section className="bg-[#EFE6D8]/70 py-20 sm:py-24 md:py-32 dark:bg-[#19120F]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
        {/* Stats banner */}
        <Reveal>
          <div
            data-surface="dark"
            className="relative overflow-hidden rounded-[1.75rem] border border-[#241A17]/10 bg-[#241A17] p-7 text-[#F5EFE6] shadow-2xl sm:rounded-[2rem] sm:p-10 md:p-14 dark:border-[#E2C15A]/20 dark:bg-[#120C0A]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(226,193,90,0.16)_0%,transparent_70%)]"
            />
            <div className="relative grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-10">
              {STATS.map((s) => (
                <div key={s.label} className="text-left">
                  <p className="font-serif text-4xl font-light leading-none text-[#F5EFE6] sm:text-5xl xl:text-6xl">
                    <Counter to={s.value} decimals={s.decimals} suffix={s.suffix} />
                  </p>
                  <p className="mt-2.5 text-[10px] font-bold tracking-[0.22em] uppercase text-[#E2C15A]/80 sm:text-[11px]">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Why KOPPEE */}
        <div className="mt-16 sm:mt-20">
          <SectionHead
            eyebrow="Why KOPPEE"
            title={
              <>
                Obsessed with
                <br />
                <em className="italic text-[#5C4033] dark:text-[#D6AB80]">every detail</em>
              </>
            }
          />
          <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_ITEMS.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07}>
                <div className="group h-full rounded-[1.5rem] border border-[#241A17]/8 bg-white/80 p-6 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card-hover)] sm:p-7 dark:border-white/10 dark:bg-[#211814]/85 dark:hover:border-[#E2C15A]/30">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#241A17] text-[#E2C15A] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#E2C15A] group-hover:text-[#120D0B] dark:bg-[#120D0B] dark:ring-1 dark:ring-[#E2C15A]/25">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-[#241A17] dark:text-[#F5EFE6]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#241A17]/65 dark:text-[#F5EFE6]/65">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================== FAQ Accordion ==================== */
export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="bg-[#F8F5F0] py-20 sm:py-24 md:py-32 dark:bg-[#120D0B]"
    >
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead
            stacked
            eyebrow="FAQ"
            title={
              <>
                Questions,
                <br />
                <em className="italic text-[#5C4033] dark:text-[#D6AB80]">answered</em>
              </>
            }
            sub="Everything you might want to know before your first cup — from INR pricing to Pune dispatch. Still curious? Write to us and a human replies within a day."
          />
        </div>

        <div className="divide-y divide-[#241A17]/10 border-y border-[#241A17]/10 dark:divide-white/10 dark:border-white/10">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left sm:py-6"
                >
                  <span className="font-serif text-xl leading-snug text-[#241A17] transition-colors group-hover:text-[#5C4033] sm:text-2xl dark:text-[#F5EFE6] dark:group-hover:text-[#E2C15A]">
                    {faq.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                      isOpen
                        ? "rotate-180 border-[#241A17] bg-[#241A17] text-[#F8F5F0] dark:border-[#E2C15A] dark:bg-[#E2C15A] dark:text-[#120D0B]"
                        : "border-[#241A17]/20 text-[#241A17] dark:border-white/20 dark:text-[#F5EFE6]"
                    )}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-400 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-6 text-sm leading-relaxed text-[#241A17]/68 sm:text-[15px] dark:text-[#F5EFE6]/68">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
