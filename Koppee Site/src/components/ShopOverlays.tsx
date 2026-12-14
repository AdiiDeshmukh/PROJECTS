import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { BRAND, GRIND_OPTIONS, type Coffee, type GrindOption } from "../data";
import { cn } from "../utils/cn";
import { formatINR } from "../utils/currency";
import { EASE_LUXURY, Price, SafeImage } from "./MotionPrimitives";

export type CartItem = {
  coffee: Coffee;
  grind: GrindOption;
  quantity: number;
};

const FLAT_SHIPPING_INR = 99;

/* ==================== Coffee Detail Modal ==================== */
export function CoffeeModal({
  coffee,
  onClose,
  onAddToCart,
}: {
  coffee: Coffee | null;
  onClose: () => void;
  onAddToCart: (coffee: Coffee, grind: GrindOption, quantity: number) => void;
}) {
  const [grind, setGrind] = useState<GrindOption>("Whole Bean");
  const [qty, setQty] = useState(1);

  // Reset selections whenever a different coffee opens
  useEffect(() => {
    if (coffee) {
      setGrind("Whole Bean");
      setQty(1);
    }
  }, [coffee]);

  useEffect(() => {
    if (!coffee) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [coffee, onClose]);

  return (
    <AnimatePresence>
      {coffee && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="coffee-modal-title"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[1800] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.36, ease: EASE_LUXURY }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] border border-[#241A17]/10 bg-[#F8F5F0] text-[#241A17] shadow-2xl sm:max-h-[88dvh] sm:rounded-[2rem] md:grid-cols-[1fr_1.15fr] dark:border-white/12 dark:bg-[#19120F] dark:text-[#F5EFE6]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close coffee details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#16100D]/70 text-white backdrop-blur-md transition hover:bg-[#E2C15A] hover:text-[#120D0B] md:border-[#241A17]/15 md:bg-white/80 md:text-[#241A17] md:dark:border-white/15 md:dark:bg-[#241A17]/80 md:dark:text-[#F5EFE6]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Photo */}
            <div className="relative aspect-[16/11] w-full overflow-hidden md:aspect-auto md:min-h-[460px]">
              <SafeImage
                asset={coffee.img}
                sizes="(max-width: 768px) 100vw, 400px"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent md:hidden" />
              {coffee.tag && (
                <span className="absolute left-4 top-4 rounded-full bg-[#E2C15A] px-3 py-1 text-[10px] font-bold tracking-[0.16em] uppercase text-[#120D0B]">
                  {coffee.tag}
                </span>
              )}
            </div>

            {/* Details */}
            <div className="pb-safe flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-[10px] font-bold tracking-[0.26em] uppercase text-[#5C4033] dark:text-[#E2C15A]">
                  {coffee.origin} · {coffee.category}
                </p>
                <h3
                  id="coffee-modal-title"
                  className="mt-1.5 pr-8 font-serif text-3xl font-light italic leading-tight sm:text-4xl"
                >
                  {coffee.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-3">
                  <Price
                    amount={coffee.price}
                    serif
                    showCode
                    className="font-serif text-3xl text-[#241A17] dark:text-[#E2C15A]"
                  />
                  <span className="text-xs text-[#241A17]/55 dark:text-[#F5EFE6]/55">
                    / {coffee.weight} · Incl. of taxes
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#241A17]/72 dark:text-[#F5EFE6]/72">
                  {coffee.description}
                </p>

                {/* Tasting notes */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {coffee.notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full bg-[#EFE6D8] px-3 py-1 text-[11px] font-semibold text-[#5C4033] dark:bg-[#E2C15A]/12 dark:text-[#E9CFA0]"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {/* Specs */}
                <div className="mt-5 grid grid-cols-3 gap-3 border-y border-[#241A17]/10 py-3.5 text-xs dark:border-white/10">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase opacity-50">
                      Roast
                    </p>
                    <p className="mt-0.5 font-semibold">{coffee.roast}</p>
                    <div className="mt-1.5 flex gap-1" aria-label={`Roast level ${coffee.roastLevel} of 5`}>
                      {[1, 2, 3, 4, 5].map((lvl) => (
                        <span
                          key={lvl}
                          className={cn(
                            "h-1 w-3 rounded-full",
                            lvl <= coffee.roastLevel
                              ? "bg-[#5C4033] dark:bg-[#E2C15A]"
                              : "bg-[#241A17]/15 dark:bg-white/15"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase opacity-50">
                      Altitude
                    </p>
                    <p className="num-lining mt-0.5 font-semibold">{coffee.altitude}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase opacity-50">
                      Process
                    </p>
                    <p className="mt-0.5 font-semibold">{coffee.process}</p>
                  </div>
                </div>

                <p className="mt-3 text-xs text-[#241A17]/60 dark:text-[#F5EFE6]/60">
                  <span className="font-semibold text-[#241A17] dark:text-[#F5EFE6]">
                    Brew guide:
                  </span>{" "}
                  {coffee.brewGuide}
                </p>

                {/* Grind selector */}
                <div className="mt-5">
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-60">
                    Select Grind
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {GRIND_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setGrind(option)}
                        aria-pressed={grind === option}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors",
                          grind === option
                            ? "border-[#241A17] bg-[#241A17] text-[#F8F5F0] dark:border-[#E2C15A] dark:bg-[#E2C15A] dark:text-[#120D0B]"
                            : "border-[#241A17]/15 text-[#241A17]/75 hover:border-[#241A17]/40 dark:border-white/15 dark:text-[#F5EFE6]/75 dark:hover:border-[#E2C15A]/45"
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quantity + Add CTA */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex items-center rounded-full border border-[#241A17]/15 dark:border-white/15">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-11 w-10 items-center justify-center rounded-l-full transition hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="num-lining w-7 text-center text-sm font-semibold">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-11 w-10 items-center justify-center rounded-r-full transition hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  data-cursor="gold"
                  onClick={() => {
                    onAddToCart(coffee, grind, qty);
                    onClose();
                  }}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#241A17] px-5 text-[11px] font-bold tracking-[0.16em] uppercase text-[#F8F5F0] transition-colors hover:bg-[#5C4033] dark:bg-[#E2C15A] dark:text-[#120D0B] dark:hover:bg-[#F5EFE6]"
                >
                  <span>Add to Bag</span>
                  <span aria-hidden="true">·</span>
                  <Price amount={coffee.price * qty} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ==================== Slide-Over Shopping Bag Drawer ==================== */
export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
  onBrowseShop,
}: {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (coffeeId: number, grind: GrindOption, delta: number) => void;
  onRemove: (coffeeId: number, grind: GrindOption) => void;
  onClear: () => void;
  onBrowseShop: () => void;
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (items.length > 0 && orderPlaced) {
      setOrderPlaced(false);
    }
  }, [items.length, orderPlaced]);

  useEffect(() => {
    if (!open) {
      const t = window.setTimeout(() => setOrderPlaced(false), 300);
      return () => window.clearTimeout(t);
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.coffee.price * item.quantity, 0);
  const remainingForFree = Math.max(0, BRAND.freeShippingThreshold - subtotal);
  const shipping = subtotal === 0 || remainingForFree === 0 ? 0 : FLAT_SHIPPING_INR;
  const total = subtotal + shipping;
  const progressPct = Math.min(100, (subtotal / BRAND.freeShippingThreshold) * 100);

  const handleCheckout = () => {
    setOrderPlaced(true);
    onClear();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[1900] flex justify-end bg-black/65 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: EASE_LUXURY }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[100dvh] w-full max-w-md flex-col border-l border-[#241A17]/10 bg-[#F8F5F0] text-[#241A17] shadow-2xl dark:border-white/10 dark:bg-[#16100D] dark:text-[#F5EFE6]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#241A17]/10 px-6 py-5 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#5C4033] dark:text-[#E2C15A]" />
                <h2 className="font-serif text-2xl font-light">Your Bag</h2>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-50">
                  INR (₹)
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#241A17]/15 transition hover:border-[#241A17]/40 dark:border-white/15 dark:hover:border-[#E2C15A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free shipping meter */}
            {items.length > 0 && (
              <div className="border-b border-[#241A17]/10 bg-[#EFE6D8]/60 px-6 py-3 dark:border-white/8 dark:bg-[#1F1612]">
                <p className="text-xs text-[#241A17]/75 dark:text-[#F5EFE6]/75">
                  {remainingForFree === 0 ? (
                    <span className="font-semibold text-[#4F6B57] dark:text-[#84B292]">
                      Complimentary shipping across India unlocked.
                    </span>
                  ) : (
                    <>
                      Add <span className="num-lining font-semibold">{formatINR(remainingForFree)}</span>{" "}
                      more for free shipping across India.
                    </>
                  )}
                </p>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#241A17]/10 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#D4AF37] transition-[width] duration-500 ease-out dark:bg-[#E2C15A]"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderPlaced ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4F6B57] text-white">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-3xl font-light italic">
                    Order request received
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed opacity-70">
                    Thank you for choosing {BRAND.name}. This is a storefront preview — no payment
                    was charged. Connect your preferred Indian gateway (Razorpay / UPI) when going
                    live.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-7 rounded-full bg-[#241A17] px-6 py-3 text-[11px] font-bold tracking-[0.18em] uppercase text-[#F8F5F0] dark:bg-[#E2C15A] dark:text-[#120D0B]"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 opacity-25" />
                  <h3 className="mt-4 font-serif text-2xl font-light italic">Your bag is empty</h3>
                  <p className="mt-1.5 max-w-xs text-sm opacity-60">
                    Explore single-origin lots roasted fresh to order in {BRAND.city}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseShop();
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#241A17] px-6 py-3 text-[11px] font-bold tracking-[0.18em] uppercase text-[#F8F5F0] transition hover:bg-[#5C4033] dark:bg-[#E2C15A] dark:text-[#120D0B]"
                  >
                    Browse Coffees <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#241A17]/10 dark:divide-white/10">
                  {items.map((item) => (
                    <li
                      key={`${item.coffee.id}-${item.grind}`}
                      className="flex gap-4 py-4 first:pt-0"
                    >
                      <SafeImage
                        asset={item.coffee.img}
                        sizes="72px"
                        className="h-20 w-18 shrink-0 rounded-xl object-cover"
                      />
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate font-serif text-lg leading-tight">
                              {item.coffee.name}
                            </p>
                            <p className="mt-0.5 text-[11px] opacity-60">
                              {item.grind} · {item.coffee.weight}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(item.coffee.id, item.grind)}
                            aria-label={`Remove ${item.coffee.name} (${item.grind})`}
                            className="p-1 opacity-45 transition hover:text-red-600 hover:opacity-100 dark:hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-[#241A17]/15 dark:border-white/15">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.coffee.id, item.grind, -1)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center rounded-l-full hover:bg-black/5 dark:hover:bg-white/10"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="num-lining w-6 text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.coffee.id, item.grind, 1)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center rounded-r-full hover:bg-black/5 dark:hover:bg-white/10"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <Price
                            amount={item.coffee.price * item.quantity}
                            className="text-sm font-semibold"
                          />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer totals */}
            {items.length > 0 && (
              <div className="pb-safe border-t border-[#241A17]/10 px-6 pt-5 dark:border-white/10">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between opacity-70">
                    <span>Subtotal</span>
                    <Price amount={subtotal} />
                  </div>
                  <div className="flex justify-between opacity-70">
                    <span>Shipping (India)</span>
                    <span>{shipping === 0 ? "Free" : formatINR(shipping)}</span>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-[#241A17]/10 pt-3 font-semibold dark:border-white/10">
                    <span>Total (incl. GST)</span>
                    <Price amount={total} serif showCode className="font-serif text-2xl" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  data-cursor="gold"
                  className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#241A17] px-6 py-4 text-[11px] font-bold tracking-[0.2em] uppercase text-[#F8F5F0] transition-colors hover:bg-[#5C4033] dark:bg-[#E2C15A] dark:text-[#120D0B] dark:hover:bg-[#F5EFE6]"
                >
                  Proceed to Checkout
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </button>
                <p className="mt-2.5 text-center text-[10px] tracking-wide opacity-50">
                  Dispatched fresh from {BRAND.shortAddress}
                </p>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
