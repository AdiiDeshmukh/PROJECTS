import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ThemeProvider } from "./context/ThemeContext";
import { BRAND, GRIND_OPTIONS, PRODUCTS, type Coffee, type GrindOption } from "./data";
import ContactFooter from "./components/ContactFooter";
import Cursor from "./components/Cursor";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import { FAQ, Journey, Marquee, Products, Showcase, StatsWhy, Story } from "./components/Sections";
import { CartDrawer, CoffeeModal, type CartItem } from "./components/ShopOverlays";

gsap.registerPlugin(ScrollTrigger);
// Prevent mobile browser address-bar show/hide from triggering jarring ScrollTrigger recalculations
ScrollTrigger.config({ ignoreMobileResize: true });

const CART_STORAGE_KEY = "koppee-bag-v1";

type StoredCartEntry = {
  id: number;
  grind: GrindOption;
  quantity: number;
};

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const validGrinds = new Set<string>(GRIND_OPTIONS);
    const items: CartItem[] = [];
    for (const entry of parsed as Partial<StoredCartEntry>[]) {
      const coffee = PRODUCTS.find((p) => p.id === entry?.id);
      if (
        coffee &&
        typeof entry.grind === "string" &&
        validGrinds.has(entry.grind) &&
        typeof entry.quantity === "number" &&
        entry.quantity >= 1 &&
        entry.quantity <= 20
      ) {
        items.push({ coffee, grind: entry.grind as GrindOption, quantity: Math.floor(entry.quantity) });
      }
    }
    return items;
  } catch {
    return [];
  }
}

function Preloader({
  onExitStart,
  onDone,
}: {
  onExitStart: () => void;
  onDone: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onExitStart();
      onDone();
      return;
    }

    // Safety fallback so a backgrounded tab can never stay stuck behind the preloader
    const safetyTimer = window.setTimeout(() => {
      onExitStart();
      onDone();
    }, 2600);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimer);
          onDone();
        },
      });
      tl.fromTo(
        ".pre-letter",
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.055, duration: 0.6, ease: "power4.out" }
      )
        .fromTo(
          ".pre-bar",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: "power3.inOut" },
          "-=0.35"
        )
        .call(onExitStart, [], "+=0.12")
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.75,
          ease: "power4.inOut",
        });
    }, rootRef);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, [onExitStart, onDone]);

  return (
    <div
      ref={rootRef}
      data-surface="dark"
      aria-hidden="true"
      className="fixed inset-0 z-[5000] flex flex-col items-center justify-center bg-[#18110E] text-[#F5EFE6]"
    >
      <div className="flex overflow-hidden pr-4 pl-[calc(1rem+0.22em)] font-serif text-5xl font-light sm:text-6xl md:text-8xl">
        {BRAND.name.split("").map((letter, i) => (
          <span key={i} className="pre-letter tracking-[0.22em]">
            {letter}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[10px] font-semibold tracking-[0.38em] uppercase text-white/45">
        {BRAND.tagline}
      </p>
      <div className="mt-7 h-px w-44 overflow-hidden bg-white/12">
        <div className="pre-bar h-full w-full origin-left bg-[#E2C15A]" style={{ transform: "scaleX(0)" }} />
      </div>
    </div>
  );
}

function KoppeeExperience() {
  const [heroReady, setHeroReady] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const [selectedCoffee, setSelectedCoffee] = useState<Coffee | null>(null);
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);

  const lenisRef = useRef<Lenis | null>(null);

  const handlePreloaderExit = useCallback(() => setHeroReady(true), []);
  const handlePreloaderDone = useCallback(() => {
    setHeroReady(true);
    setPreloaderDone(true);
  }, []);

  // Persist shopping bag safely
  useEffect(() => {
    try {
      const compact: StoredCartEntry[] = cart.map((item) => ({
        id: item.coffee.id,
        grind: item.grind,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota/privacy restrictions
    }
  }, [cart]);

  // Smooth wheel scrolling via Lenis on desktop; keep native momentum touch on mobile
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !isFinePointer) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      syncTouch: false,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Unified scroll lock whenever any modal, drawer, lightbox, or mobile menu is open
  const anyOverlayOpen =
    menuOpen || cartOpen || lightboxOpen || legalOpen || selectedCoffee !== null;

  useEffect(() => {
    const lenis = lenisRef.current;
    if (anyOverlayOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [anyOverlayOpen]);

  // Unified smooth section navigation (works with both Lenis desktop and native mobile)
  const navigateTo = useCallback((href: string) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (href === "#home" || href === "#") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: reduced });
      } else {
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }
      return;
    }

    const target = document.querySelector(href) as HTMLElement | null;
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, immediate: reduced });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
    }
  }, []);

  const addToCart = useCallback(
    (coffee: Coffee, grind: GrindOption = "Whole Bean", quantity = 1) => {
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.coffee.id === coffee.id && i.grind === grind);
        if (idx === -1) return [...prev, { coffee, grind, quantity }];
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: Math.min(20, item.quantity + quantity) } : item
        );
      });
    },
    []
  );

  const handleQuickAdd = useCallback(
    (coffee: Coffee) => addToCart(coffee, "Whole Bean", 1),
    [addToCart]
  );

  const handleModalAdd = useCallback(
    (coffee: Coffee, grind: GrindOption, quantity: number) => {
      addToCart(coffee, grind, quantity);
      setCartOpen(true);
    },
    [addToCart]
  );

  const updateCartQty = useCallback((coffeeId: number, grind: GrindOption, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.coffee.id === coffeeId && item.grind === grind
            ? { ...item, quantity: Math.min(20, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeCartItem = useCallback((coffeeId: number, grind: GrindOption) => {
    setCart((prev) =>
      prev.filter((item) => !(item.coffee.id === coffeeId && item.grind === grind))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const closeCoffeeModal = useCallback(() => setSelectedCoffee(null), []);
  const browseShopFromCart = useCallback(() => {
    window.setTimeout(() => navigateTo("#shop"), 140);
  }, [navigateTo]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  return (
    <div className="grain relative min-h-[100svh] bg-[#F8F5F0] text-[#241A17] dark:bg-[#120D0B] dark:text-[#F5EFE6]">
      {!preloaderDone && (
        <Preloader onExitStart={handlePreloaderExit} onDone={handlePreloaderDone} />
      )}

      <Cursor />

      <Navbar
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        onNavigate={navigateTo}
        cartCount={cartCount}
        onOpenCart={openCart}
      />

      <main>
        <Hero
          ready={heroReady}
          onSelectCoffee={setSelectedCoffee}
          onNavigate={navigateTo}
        />
        <Marquee />
        <Story onNavigate={navigateTo} />
        <Showcase onSelectCoffee={setSelectedCoffee} />
        <Journey />
        <Products onSelectCoffee={setSelectedCoffee} onQuickAdd={handleQuickAdd} />
        <StatsWhy />
        <Gallery onOverlayChange={setLightboxOpen} />
        <FAQ />
      </main>

      <ContactFooter onOverlayChange={setLegalOpen} />

      <CoffeeModal
        coffee={selectedCoffee}
        onClose={closeCoffeeModal}
        onAddToCart={handleModalAdd}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={closeCart}
        onUpdateQty={updateCartQty}
        onRemove={removeCartItem}
        onClear={clearCart}
        onBrowseShop={browseShopFromCart}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <KoppeeExperience />
      </MotionConfig>
    </ThemeProvider>
  );
}
