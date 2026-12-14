import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { cn } from "../utils/cn";

type ThemeToggleProps = {
  variant?: "icon" | "pill";
  /** Force light-on-dark styling (e.g. when placed over the dark mobile menu) */
  onDarkSurface?: boolean;
  className?: string;
};

/**
 * Animated celestial Sun / Crescent Moon theme toggle.
 * Emits its exact viewport center so the dark-mode circular reveal blooms from the button.
 */
export default function ThemeToggle({
  variant = "icon",
  onDarkSurface = false,
  className,
}: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (rect) {
      toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    } else {
      toggleTheme();
    }
  };

  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  const icon = (
    <span className="relative flex h-5 w-5 items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.svg
            key="moon"
            viewBox="0 0 24 24"
            fill="none"
            className="h-[18px] w-[18px] text-[#E2C15A]"
            initial={{ rotate: -65, scale: 0.45, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 65, scale: 0.45, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <path
              d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Delicate twinkling star */}
            <motion.circle
              cx="18"
              cy="6"
              r="1.2"
              fill="currentColor"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.25, 1], opacity: [0, 1, 0.85] }}
              transition={{ duration: 0.55, delay: 0.14, ease: "easeOut" }}
            />
            <motion.circle
              cx="14.5"
              cy="4.2"
              r="0.7"
              fill="currentColor"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.7 }}
              transition={{ duration: 0.45, delay: 0.24 }}
            />
          </motion.svg>
        ) : (
          <motion.svg
            key="sun"
            viewBox="0 0 24 24"
            fill="none"
            className={cn(
              "h-[18px] w-[18px]",
              onDarkSurface ? "text-[#F5EFE6]" : "text-[#241A17]"
            )}
            initial={{ rotate: 65, scale: 0.45, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: -65, scale: 0.45, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="4"
              fill="#D4AF37"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M12 2.5v2.2" />
              <path d="M12 19.3v2.2" />
              <path d="M4.93 4.93l1.55 1.55" />
              <path d="M17.52 17.52l1.55 1.55" />
              <path d="M2.5 12h2.2" />
              <path d="M19.3 12h2.2" />
              <path d="M4.93 19.07l1.55-1.55" />
              <path d="M17.52 6.48l1.55-1.55" />
            </g>
          </motion.svg>
        )}
      </AnimatePresence>
    </span>
  );

  if (variant === "pill") {
    return (
      <button
        ref={btnRef}
        type="button"
        onClick={handleClick}
        aria-label={label}
        aria-pressed={isDark}
        title={label}
        data-cursor="gold"
        className={cn(
          "group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors",
          onDarkSurface || isDark
            ? "border-white/15 bg-white/5 text-[#F5EFE6] hover:border-[#E2C15A]/50"
            : "border-[#241A17]/15 bg-white/70 text-[#241A17] hover:border-[#241A17]/35",
          className
        )}
      >
        {icon}
        <span className="relative h-4 w-[48px] overflow-hidden text-left">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isDark ? "dark" : "light"}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="block leading-4"
            >
              {isDark ? "Dark" : "Light"}
            </motion.span>
          </AnimatePresence>
        </span>
      </button>
    );
  }

  return (
    <motion.button
      ref={btnRef}
      type="button"
      onClick={handleClick}
      whileTap={{ scale: 0.9 }}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      data-cursor="gold"
      className={cn(
        "group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-300",
        onDarkSurface
          ? "border-white/20 bg-white/10 hover:border-[#E2C15A]/60 hover:bg-white/15"
          : isDark
            ? "border-[#E2C15A]/25 bg-[#211814]/80 shadow-[0_0_20px_rgba(226,193,90,0.12)] hover:border-[#E2C15A]/60 hover:bg-[#2A1F1A]"
            : "border-[#241A17]/15 bg-white/65 hover:border-[#D4AF37]/70 hover:bg-white",
        className
      )}
    >
      {/* Soft ambient ring glow */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          isDark
            ? "bg-[radial-gradient(circle,rgba(226,193,90,0.22)_0%,transparent_70%)]"
            : "bg-[radial-gradient(circle,rgba(212,175,55,0.20)_0%,transparent_70%)]"
        )}
      />
      {icon}
    </motion.button>
  );
}
