import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Clock, Mail, MapPin, Sparkles, X } from "lucide-react";
import { BRAND, LEGAL_DOCS, type LegalKey } from "../data";
import { EASE_LUXURY } from "./MotionPrimitives";

function SocialIcon({ id }: { id: (typeof BRAND.socials)[number]["id"] }) {
  switch (id) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4" aria-hidden="true">
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="M10 9.2l5 2.8-5 2.8V9.2z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 1 1 4 0v3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

type ContactFooterProps = {
  onOverlayChange: (open: boolean) => void;
};

export default function ContactFooter({ onOverlayChange }: ContactFooterProps) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [legalKey, setLegalKey] = useState<LegalKey | null>(null);
  const sentTimerRef = useRef<number | null>(null);
  const subTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (sentTimerRef.current !== null) window.clearTimeout(sentTimerRef.current);
      if (subTimerRef.current !== null) window.clearTimeout(subTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const open = legalKey !== null;
    onOverlayChange(open);
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLegalKey(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      onOverlayChange(false);
    };
  }, [legalKey, onOverlayChange]);

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    if (sentTimerRef.current !== null) window.clearTimeout(sentTimerRef.current);
    sentTimerRef.current = window.setTimeout(() => setSent(false), 4500);
  };

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
    if (subTimerRef.current !== null) window.clearTimeout(subTimerRef.current);
    subTimerRef.current = window.setTimeout(() => setSubscribed(false), 4500);
  };

  const currentYear = Math.max(2026, new Date().getFullYear());
  const activeDoc = legalKey ? LEGAL_DOCS[legalKey] : null;

  return (
    <footer
      id="contact"
      data-surface="dark"
      className="relative overflow-hidden border-t border-white/8 bg-[#241A17] text-[#F5EFE6] dark:bg-[#0C0807]"
    >
      {/* Subtle drifting ambient light */}
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(226,193,90,0.11)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-1/4 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(79,107,87,0.18)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pb-10 pt-20 sm:px-6 sm:pt-24 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Pune address & details */}
          <div>
            <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] uppercase text-[#E2C15A]">
              <span aria-hidden="true" className="h-px w-9 bg-[#E2C15A]" />
              Get in touch
            </p>
            <h2 className="mt-4 font-serif text-5xl font-light leading-[0.95] sm:text-6xl md:text-7xl">
              Let&apos;s talk
              <br />
              <em className="italic text-[#E2C15A]">coffee.</em>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F5EFE6]/65">
              Visit our roastery and tasting bar in Pune, inquire about wholesale partnerships, or
              ask our baristas which roast suits your brewer best.
            </p>

            <address className="mt-8 space-y-4 text-sm not-italic">
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 text-[#F5EFE6]/78 transition-colors hover:text-[#E2C15A]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E2C15A]" />
                <span>{BRAND.address}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 text-[#F5EFE6]/78 transition-colors hover:text-[#E2C15A]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#E2C15A]" />
                <span>{BRAND.email}</span>
              </a>
              <p className="flex items-center gap-3 text-[#F5EFE6]/75">
                <Clock className="h-4 w-4 shrink-0 text-[#E2C15A]" />
                <span>{BRAND.hours}</span>
              </p>
            </address>

            <div className="mt-8 flex gap-3">
              {BRAND.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`KOPPEE on ${s.name}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#F5EFE6] transition-colors duration-300 hover:border-[#E2C15A] hover:bg-[#E2C15A] hover:text-[#120D0B]"
                >
                  <SocialIcon id={s.id} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Separate Contact form & Newsletter form (no nested submit bug) */}
          <div className="space-y-6">
            <form onSubmit={handleContactSubmit} className="space-y-4" noValidate={false}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-3.5 text-base text-[#F5EFE6] placeholder:text-white/40 outline-none transition-colors focus:border-[#E2C15A] sm:py-4 sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="Email address"
                    className="w-full rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-3.5 text-base text-[#F5EFE6] placeholder:text-white/40 outline-none transition-colors focus:border-[#E2C15A] sm:py-4 sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="sr-only">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Subject (optional)"
                  className="w-full rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-3.5 text-base text-[#F5EFE6] placeholder:text-white/40 outline-none transition-colors focus:border-[#E2C15A] sm:py-4 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Tell us about your perfect cup…"
                  className="w-full resize-none rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-3.5 text-base text-[#F5EFE6] placeholder:text-white/40 outline-none transition-colors focus:border-[#E2C15A] sm:py-4 sm:text-sm"
                />
              </div>

              <button
                type="submit"
                data-cursor="gold"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#E2C15A] px-7 py-4 text-[12px] font-bold tracking-[0.2em] uppercase text-[#120D0B] transition-colors duration-300 hover:bg-[#F5EFE6]"
              >
                {sent ? (
                  <>
                    <Check className="h-4 w-4" /> Message Sent — Thank You
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                  </>
                )}
              </button>
              <p role="status" aria-live="polite" className="sr-only">
                {sent ? "Your message has been received. Thank you for contacting KOPPEE." : ""}
              </p>
            </form>

            {/* Independent newsletter form */}
            <form
              onSubmit={handleNewsletterSubmit}
              className="border-t border-white/10 pt-6"
              aria-label="Newsletter signup"
            >
              <p className="mb-3 text-[10px] font-semibold tracking-[0.24em] uppercase text-white/50">
                Roast dispatches · 10% off your first bag
              </p>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Newsletter email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email for 10% off"
                  className="w-full rounded-full border border-white/12 bg-white/[0.05] px-5 py-3.5 text-base text-[#F5EFE6] placeholder:text-white/40 outline-none transition-colors focus:border-[#E2C15A] sm:text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/25 px-6 py-3.5 text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5EFE6] transition-colors hover:border-[#E2C15A] hover:text-[#E2C15A]"
                >
                  {subscribed ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E2C15A]" /> Joined
                    </>
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </div>
              {subscribed && (
                <p role="status" className="mt-2.5 text-xs text-[#E2C15A]">
                  Welcome to KOPPEE. Use code <span className="font-semibold">PUNE10</span> on your
                  first order.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[11px] tracking-[0.18em] uppercase text-white/45 sm:mt-20 md:flex-row md:items-center">
          <p>
            © {currentYear} {BRAND.name} Coffee Co. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            {(["privacy", "terms", "shipping"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setLegalKey(key)}
                className="link-line uppercase transition-colors hover:text-white"
              >
                {key}
              </button>
            ))}
          </div>
          <p className="flex items-center gap-2 text-white/60">
            <Sparkles className="h-3.5 w-3.5 text-[#E2C15A]" /> Crafted in {BRAND.city}
          </p>
        </div>
      </div>

      {/* Monumental KOPPEE wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden"
      >
        <p className="text-stroke-cream whitespace-nowrap text-center font-serif text-[23vw] font-semibold leading-[0.78] tracking-[0.05em] opacity-25">
          {BRAND.name}
        </p>
      </div>

      {/* Legal info dialog */}
      <AnimatePresence>
        {activeDoc && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalKey(null)}
            className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.3, ease: EASE_LUXURY }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[1.75rem] border border-white/12 bg-[#1B1310] p-6 text-[#F5EFE6] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setLegalKey(null)}
                aria-label="Close dialog"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#E2C15A] hover:text-[#E2C15A]"
              >
                <X className="h-4 w-4" />
              </button>
              <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#E2C15A]">
                {activeDoc.updated}
              </p>
              <h3 id="legal-modal-title" className="mt-2 font-serif text-3xl font-light italic">
                {activeDoc.title}
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#F5EFE6]/75">
                {activeDoc.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E2C15A]"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
