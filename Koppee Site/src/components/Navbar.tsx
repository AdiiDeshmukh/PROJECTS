import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "../data";
import { cn } from "../utils/cn";
import { EASE_LUXURY } from "./MotionPrimitives";
import ThemeToggle from "./ThemeToggle";

type NavbarProps = {
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
  onNavigate: (href: string) => void;
  cartCount: number;
  onOpenCart: () => void;
};

const MOBILE_LINKS = [...NAV_LINKS, { label: "Contact", href: "#contact" }] as const;

export default function Navbar({
  menuOpen,
  onMenuOpenChange,
  onNavigate,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // Track scroll depth with passive listener (only updates state on threshold flip)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const isScrolled = y > 48;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));
      if (y < 200) {
        setActive((prev) => (prev === "" ? prev : ""));
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy for active desktop nav link
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(`#${visible[0].target.id}`);
        } else if (window.scrollY < 240) {
          setActive("");
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape or when resizing to desktop breakpoint
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onMenuOpenChange(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) onMenuOpenChange(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen, onMenuOpenChange]);

  const handleGo = (href: string) => {
    setActive(href);
    if (menuOpen) {
      onMenuOpenChange(false);
      // Allow scroll lock to release before scrolling to destination
      window.setTimeout(() => onNavigate(href), 140);
    } else {
      onNavigate(href);
    }
  };

  const handleScrollTop = () => {
    setActive("");
    if (menuOpen) {
      onMenuOpenChange(false);
      window.setTimeout(() => onNavigate("#home"), 140);
    } else {
      onNavigate("#home");
    }
  };

  return (
    <>
      <header
        data-surface={menuOpen ? "dark" : undefined}
        className={cn(
          "fixed inset-x-0 top-0 z-[900] transition-[padding] duration-500 ease-out",
          scrolled
            ? "pb-2.5 pt-[max(0.625rem,env(safe-area-inset-top))] sm:pb-3 sm:pt-[max(0.75rem,env(safe-area-inset-top))]"
            : "pb-3.5 pt-[max(0.875rem,env(safe-area-inset-top))] sm:pb-5 sm:pt-[max(1.25rem,env(safe-area-inset-top))]"
        )}
      >
        <div className="mx-auto max-w-[1440px] px-3 sm:px-5 md:px-8">
          <div
            className={cn(
              "flex items-center justify-between rounded-full border px-3.5 py-2 transition-[background-color,border-color,box-shadow,padding] duration-500 sm:px-5 sm:py-2.5",
              menuOpen
                ? "border-white/10 bg-transparent shadow-none"
                : scrolled
                  ? "border-[#241A17]/10 bg-[#F8F5F0]/82 shadow-[0_10px_36px_rgba(36,26,23,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-[#16100D]/82 dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
                  : "border-transparent bg-transparent"
            )}
          >
            {/* Custom typographic wordmark (no icon) */}
            <button
              type="button"
              onClick={handleScrollTop}
              className="flex items-baseline gap-2.5 text-left"
              data-cursor="link"
              aria-label="KOPPEE — Back to top"
            >
              <span
                className={cn(
                  "font-serif text-[20px] font-semibold leading-none tracking-[0.24em] transition-colors duration-300 sm:text-[25px] sm:tracking-[0.28em]",
                  menuOpen ? "text-[#F5EFE6]" : "text-[#241A17] dark:text-[#F5EFE6]"
                )}
              >
                {BRAND.name}
              </span>
              <span
                className={cn(
                  "hidden text-[9px] font-semibold tracking-[0.28em] uppercase transition-colors duration-300 xl:block",
                  menuOpen
                    ? "text-[#F5EFE6]/50"
                    : "text-[#5C4033]/65 dark:text-[#E2C15A]/70"
                )}
              >
                Est. {BRAND.established}
              </span>
            </button>

            {/* Desktop navigation */}
            <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
              {NAV_LINKS.map((l) => {
                const isActive = active === l.href;
                return (
                  <button
                    key={l.href}
                    type="button"
                    onClick={() => handleGo(l.href)}
                    className={cn(
                      "relative py-1 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-300",
                      isActive
                        ? "text-[#241A17] dark:text-[#E2C15A]"
                        : "link-line text-[#241A17]/65 hover:text-[#241A17] dark:text-[#F5EFE6]/65 dark:hover:text-[#F5EFE6]"
                    )}
                  >
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#D4AF37] dark:bg-[#E2C15A]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <ThemeToggle
                onDarkSurface={menuOpen}
                className="h-9 w-9 sm:h-10 sm:w-10"
              />

              {/* Shopping bag */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  if (menuOpen) onMenuOpenChange(false);
                  onOpenCart();
                }}
                aria-label={`Open shopping bag${cartCount > 0 ? `, ${cartCount} items` : ""}`}
                className={cn(
                  "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-300 sm:h-10 sm:w-10",
                  menuOpen
                    ? "border-white/20 bg-white/10 text-[#F5EFE6] hover:border-[#E2C15A]/60"
                    : "border-[#241A17]/15 bg-white/65 text-[#241A17] hover:border-[#241A17]/40 hover:bg-white dark:border-white/15 dark:bg-[#211814]/80 dark:text-[#F5EFE6] dark:hover:border-[#E2C15A]/50"
                )}
              >
                <ShoppingBag className="h-4 w-4" />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 26 }}
                      className="num-lining absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold leading-none text-[#1A120F]"
                    >
                      {cartCount > 99 ? "99+" : cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Desktop CTA */}
              <button
                type="button"
                onClick={() => handleGo("#shop")}
                data-cursor="gold"
                className={cn(
                  "group hidden items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-300 sm:inline-flex",
                  menuOpen
                    ? "bg-[#E2C15A] text-[#120D0B] hover:bg-[#F5EFE6]"
                    : "bg-[#241A17] text-[#F8F5F0] hover:bg-[#5C4033] dark:bg-[#E2C15A] dark:text-[#120D0B] dark:hover:bg-[#F5EFE6]"
                )}
              >
                Shop Coffee
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
              </button>

              {/* Mobile menu button */}
              <button
                type="button"
                onClick={() => onMenuOpenChange(!menuOpen)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-300 sm:h-10 sm:w-10 lg:hidden",
                  menuOpen
                    ? "border-white/25 bg-white/10 text-[#F5EFE6]"
                    : "border-[#241A17]/15 bg-white/65 text-[#241A17] dark:border-white/15 dark:bg-[#211814]/80 dark:text-[#F5EFE6]"
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {menuOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-[18px] w-[18px]" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="open"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-[18px] w-[18px]" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            data-surface="dark"
            data-lenis-prevent
            initial={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0.96 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0.96 }}
            transition={{ duration: 0.55, ease: EASE_LUXURY }}
            className="fixed inset-0 z-[850] overflow-y-auto bg-[#18110E] text-[#F5EFE6] lg:hidden"
          >
            {/* Subtle warm ambient radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(226,193,90,0.14)_0%,transparent_70%)]"
            />
            <div className="pb-safe relative flex min-h-[100dvh] flex-col justify-between px-6 pt-24 sm:px-10 sm:pt-28">
              <nav aria-label="Mobile links" className="my-auto space-y-2 py-6">
                {MOBILE_LINKS.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 16, opacity: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.1 + i * 0.055,
                      ease: EASE_LUXURY,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleGo(l.href)}
                      className="group flex w-full items-baseline gap-4 py-1.5 text-left"
                    >
                      <span className="num-lining text-xs font-medium text-[#E2C15A]">
                        0{i + 1}
                      </span>
                      <span
                        className={cn(
                          "font-serif text-[2.6rem] font-light italic leading-tight transition-colors sm:text-5xl",
                          active === l.href
                            ? "text-[#E2C15A]"
                            : "text-[#F5EFE6] group-hover:text-[#E2C15A] group-active:text-[#E2C15A]"
                        )}
                      >
                        {l.label}
                      </span>
                    </button>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.35, ease: EASE_LUXURY }}
                className="space-y-5 border-t border-white/10 pt-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-white/45">
                      Roastery &amp; Tasting Bar
                    </p>
                    <p className="mt-1 font-serif text-xl italic text-[#F5EFE6]">
                      {BRAND.shortAddress}
                    </p>
                    <p className="mt-0.5 text-xs text-white/50">{BRAND.hours}</p>
                  </div>
                  <ThemeToggle variant="pill" onDarkSurface />
                </div>

                <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-white/40">
                  <span>Prices in INR (₹)</span>
                  <span>{BRAND.email}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
