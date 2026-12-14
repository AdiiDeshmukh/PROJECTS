import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Star } from "lucide-react";
import { BRAND, COFFEES, IMG, type Coffee } from "../data";
import { formatINR } from "../utils/currency";
import { EASE_LUXURY, Price, SafeImage } from "./MotionPrimitives";

type HeroProps = {
  ready: boolean;
  onSelectCoffee: (coffee: Coffee) => void;
  onNavigate: (href: string) => void;
};

const HERO_STATS = [
  { value: "47", label: "Partner Farms" },
  { value: "12", label: "Origin Countries" },
  { value: "98+", label: "Cup Score" },
] as const;

export default function Hero({ ready, onSelectCoffee, onNavigate }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const floatCardRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);

  const signature = COFFEES[0];

  // Desktop-only subtle pointer parallax (skipped on touch devices & reduced motion)
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;

      if (floatCardRef.current) {
        gsap.to(floatCardRef.current, {
          x,
          y,
          duration: 0.9,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      if (sealRef.current) {
        gsap.to(sealRef.current, {
          x: x * 0.65,
          y: y * 0.65,
          duration: 1,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      if (imgRef.current) {
        gsap.to(imgRef.current, {
          x: x * -0.45,
          y: y * -0.45,
          duration: 1.1,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      gsap.killTweensOf([floatCardRef.current, sealRef.current, imgRef.current]);
    };
  }, []);

  const lineTransition = (delay: number) => ({
    duration: 0.95,
    delay,
    ease: EASE_LUXURY,
  });

  return (
    <section
      ref={rootRef}
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#F8F5F0] pt-24 sm:pt-28 lg:pt-32 dark:bg-[#120D0B]"
    >
      {/* Lightweight GPU-friendly radial ambient glows (no heavy blur filter on mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(239,230,216,0.9)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(92,64,51,0.28)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.14)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(226,193,90,0.12)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left editorial copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.7, delay: 0.05, ease: EASE_LUXURY }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#241A17]/10 bg-white/70 px-3.5 py-2 backdrop-blur-md sm:px-4 dark:border-white/10 dark:bg-[#211814]/75"
            >
              <span className="flex text-[#D4AF37] dark:text-[#E2C15A]" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </span>
              <span className="num-lining text-[10px] font-semibold tracking-[0.14em] uppercase text-[#241A17]/75 sm:text-[11px] sm:tracking-[0.16em] dark:text-[#F5EFE6]/75">
                Rated 4.98 — 12,400+ reviews
              </span>
            </motion.div>

            <h1 className="mt-6 font-serif text-[clamp(3.6rem,15.5vw,5.75rem)] font-light leading-[0.92] tracking-[-0.02em] text-[#241A17] lg:text-[clamp(4.6rem,7.2vw,7.25rem)] dark:text-[#F5EFE6]">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "108%" }}
                  animate={ready ? { y: "0%" } : { y: "108%" }}
                  transition={lineTransition(0.08)}
                >
                  Coffee,
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: "108%" }}
                  animate={ready ? { y: "0%" } : { y: "108%" }}
                  transition={lineTransition(0.18)}
                >
                  <em className="pr-2 font-normal italic text-[#5C4033] dark:text-[#D6AB80]">
                    elevated
                  </em>
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "108%" }}
                  animate={ready ? { y: "0%" } : { y: "108%" }}
                  transition={lineTransition(0.28)}
                >
                  to art.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.38, ease: EASE_LUXURY }}
              className="mt-5 max-w-md text-[15px] leading-relaxed text-[#241A17]/68 sm:mt-6 sm:text-base dark:text-[#F5EFE6]/70"
            >
              Single-origin beans from the world&apos;s highest estates, small-batch roasted in{" "}
              {BRAND.city} and brewed with obsession. This is not ordinary coffee. This is{" "}
              <span className="font-serif text-[1.12em] italic text-[#241A17] dark:text-[#E2C15A]">
                {BRAND.name}
              </span>
              .
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.48, ease: EASE_LUXURY }}
              className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-5"
            >
              <button
                type="button"
                onClick={() => onNavigate("#shop")}
                data-cursor="gold"
                className="group inline-flex items-center gap-3 rounded-full bg-[#241A17] px-6 py-3.5 text-[11px] font-bold tracking-[0.18em] uppercase text-[#F8F5F0] shadow-[0_14px_34px_rgba(36,26,23,0.18)] transition-colors duration-300 hover:bg-[#5C4033] sm:px-7 sm:py-4 sm:text-[12px] dark:bg-[#E2C15A] dark:text-[#120D0B] dark:shadow-[0_14px_34px_rgba(226,193,90,0.20)] dark:hover:bg-[#F5EFE6]"
              >
                Explore Collection
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D4AF37] text-[#241A17] transition-transform duration-300 group-hover:rotate-45 dark:bg-[#120D0B] dark:text-[#E2C15A]">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("#story")}
                className="link-line py-1 text-[11px] font-bold tracking-[0.18em] uppercase text-[#241A17] sm:text-[12px] dark:text-[#F5EFE6]"
              >
                Our Story
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.58, ease: EASE_LUXURY }}
              className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-[#241A17]/10 pt-6 sm:mt-10 sm:gap-8 dark:border-white/10"
            >
              {HERO_STATS.map((s) => (
                <div key={s.label}>
                  <p className="num-lining font-serif text-3xl leading-none text-[#241A17] sm:text-4xl dark:text-[#F5EFE6]">
                    {s.value}
                  </p>
                  <p className="mt-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#241A17]/55 sm:tracking-[0.2em] dark:text-[#F5EFE6]/55">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right cinematic visual */}
          <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
            <motion.button
              type="button"
              onClick={() => onSelectCoffee(signature)}
              data-cursor="view"
              data-surface="dark"
              aria-label={`View ${signature.name} — From ${formatINR(signature.price)}`}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={
                ready
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 28, scale: 0.96 }
              }
              transition={{ duration: 1.05, delay: 0.22, ease: EASE_LUXURY }}
              className="group relative block w-full overflow-hidden rounded-[1.75rem] border border-[#241A17]/10 text-left shadow-[0_32px_72px_rgba(36,26,23,0.22)] sm:rounded-[2rem] dark:border-white/10 dark:shadow-[0_36px_84px_rgba(0,0,0,0.65)]"
            >
              <motion.div
                initial={{ scale: 1.14 }}
                animate={ready ? { scale: 1.04 } : { scale: 1.14 }}
                transition={{ duration: 1.4, delay: 0.22, ease: EASE_LUXURY }}
                className="aspect-[4/5] w-full overflow-hidden"
              >
                <SafeImage
                  ref={imgRef}
                  asset={IMG.heroMain}
                  priority
                  sizes="(max-width: 1024px) 92vw, 42vw"
                  className="h-full w-full scale-105 object-cover"
                />
              </motion.div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140D0B]/75 via-[#140D0B]/10 to-transparent" />

              {/* Animated delicate coffee steam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[16%] -translate-x-1/2"
              >
                <svg width="80" height="108" viewBox="0 0 80 108" fill="none" className="opacity-75">
                  <path
                    className="steam-path"
                    d="M20 98 C15 78, 28 63, 20 43 C12 23, 25 14, 20 2"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    className="steam-path"
                    d="M42 103 C37 80, 52 66, 42 46 C32 26, 48 15, 42 4"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    className="steam-path"
                    d="M62 98 C57 78, 70 63, 62 43 C54 23, 68 14, 62 2"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-[#F8F5F0] sm:inset-x-6 sm:bottom-6">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#E2C15A]">
                    Signature Pour
                  </p>
                  <p className="mt-0.5 font-serif text-2xl italic leading-tight sm:text-3xl">
                    {signature.name}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-white/20 bg-black/30 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition-colors group-hover:border-[#E2C15A] group-hover:bg-[#E2C15A] group-hover:text-[#120D0B]">
                  From <Price amount={signature.price} />
                </span>
              </div>
            </motion.button>

            {/* Floating fresh-roast card */}
            <div
              ref={floatCardRef}
              className="pointer-events-none absolute -left-4 top-8 hidden sm:block xl:-left-12"
            >
              <motion.div
                initial={{ opacity: 0, x: -18 }}
                animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -18 }}
                transition={{ duration: 0.85, delay: 0.55, ease: EASE_LUXURY }}
                className="animate-floaty flex items-center gap-3 rounded-2xl border border-white/60 bg-white/80 p-2.5 pr-4 shadow-xl backdrop-blur-xl dark:border-white/12 dark:bg-[#211814]/85 dark:shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
              >
                <SafeImage
                  asset={IMG.beansHand}
                  sizes="56px"
                  className="h-12 w-12 rounded-xl object-cover"
                />
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#5C4033] dark:text-[#E2C15A]">
                    Fresh Roast
                  </p>
                  <p className="font-serif text-base italic leading-tight text-[#241A17] dark:text-[#F5EFE6]">
                    Roasted in Pune
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Rotating editorial seal */}
            <div
              ref={sealRef}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -left-4 hidden md:block xl:-left-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.85, delay: 0.65, ease: EASE_LUXURY }}
                className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#241A17] text-[#F8F5F0] shadow-2xl xl:h-28 xl:w-28 dark:border-[#E2C15A]/35 dark:bg-[#1B1310]"
              >
                <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 h-full w-full">
                  <defs>
                    <path
                      id="koppee-hero-seal"
                      d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <text className="fill-[#F5EFE6]/90 text-[7.6px] font-semibold uppercase">
                    <textPath
                      href="#koppee-hero-seal"
                      startOffset="0%"
                      textLength="224"
                      lengthAdjust="spacing"
                    >
                      KOPPEE • PUNE, INDIA • EST. 2016 •
                    </textPath>
                  </text>
                </svg>
                <span className="font-serif text-2xl italic text-[#E2C15A]">K</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.75 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-[1440px] items-center justify-between px-4 pb-7 sm:px-6 md:mt-14 md:px-8 md:pb-8"
      >
        <button
          type="button"
          onClick={() => onNavigate("#story")}
          className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#241A17]/55 transition-colors hover:text-[#241A17] sm:text-[11px] dark:text-[#F5EFE6]/55 dark:hover:text-[#F5EFE6]"
        >
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-[#241A17]/25 p-1 dark:border-white/25">
            <span className="animate-scroll-dot h-1.5 w-1 rounded-full bg-[#241A17] dark:bg-[#E2C15A]" />
          </span>
          Scroll to taste
        </button>

        <p className="hidden font-serif text-lg italic text-[#241A17]/55 md:block dark:text-[#F5EFE6]/55">
          {BRAND.city} — Roasted with patience
        </p>

        <button
          type="button"
          onClick={() => onNavigate("#story")}
          aria-label="Scroll to our story"
          className="text-[#241A17]/45 transition-colors hover:text-[#241A17] dark:text-[#F5EFE6]/45 dark:hover:text-[#E2C15A]"
        >
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </button>
      </motion.div>

      {/* Subtle giant watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none overflow-hidden"
      >
        <p className="text-stroke whitespace-nowrap text-center font-serif text-[22vw] font-semibold leading-[0.82] tracking-[0.05em] opacity-[0.14] dark:opacity-[0.12]">
          {BRAND.name}
        </p>
      </div>
    </section>
  );
}
