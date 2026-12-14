import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark";

export type ThemeOrigin = {
  x: number;
  y: number;
};

type ThemeContextValue = {
  theme: Theme;
  isDark: boolean;
  toggleTheme: (origin?: ThemeOrigin) => void;
  setTheme: (next: Theme, origin?: ThemeOrigin) => void;
};

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition?: () => void;
};

type DocumentWithVT = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

const STORAGE_KEY = "koppee-theme";
const LIGHT_META = "#F8F5F0";
const DARK_META = "#120D0B";

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readStoredTheme(): Theme | null {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === "dark" || val === "light" ? val : null;
  } catch {
    return null;
  }
}

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = readStoredTheme();
  if (stored) return stored;
  if (document.documentElement.classList.contains("dark")) return "dark";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyThemeToDOM(theme: Theme) {
  const root = document.documentElement;
  const isDark = theme === "dark";
  root.classList.toggle("dark", isDark);
  root.style.colorScheme = isDark ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isDark ? DARK_META : LIGHT_META);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);
  const themeRef = useRef<Theme>(theme);
  const fallbackTimerRef = useRef<number | null>(null);
  const activeTransitionRef = useRef<ViewTransitionLike | null>(null);

  // Keep DOM synchronized on mount and whenever theme changes
  useEffect(() => {
    themeRef.current = theme;
    applyThemeToDOM(theme);
  }, [theme]);

  // Follow OS theme changes only if the user hasn't explicitly picked a theme
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return;
    const onChange = (e: MediaQueryListEvent) => {
      if (readStoredTheme() !== null) return;
      const next: Theme = e.matches ? "dark" : "light";
      setThemeState(next);
      applyThemeToDOM(next);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      document.documentElement.classList.remove("theme-transitioning", "vt-active");
    };
  }, []);

  const setTheme = useCallback((next: Theme, origin?: ThemeOrigin) => {
    if (next === themeRef.current) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage quota/privacy restrictions
    }

    const root = document.documentElement;
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const doc = document as DocumentWithVT;

    const commit = () => {
      themeRef.current = next;
      applyThemeToDOM(next);
      setThemeState(next);
    };

    if (prefersReduced) {
      commit();
      return;
    }

    // Cancel any previous in-flight view transition smoothly
    if (activeTransitionRef.current?.skipTransition) {
      try {
        activeTransitionRef.current.skipTransition();
      } catch {
        // Ignore already-finished transition
      }
      activeTransitionRef.current = null;
    }

    // Cinematic circular reveal via View Transitions API when supported
    if (typeof doc.startViewTransition === "function") {
      const x = origin?.x ?? window.innerWidth - 56;
      const y = origin?.y ?? 40;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      root.classList.add("vt-active");

      try {
        const transition = doc.startViewTransition(() => {
          flushSync(commit);
        });
        activeTransitionRef.current = transition;

        transition.ready
          .then(() => {
            if (activeTransitionRef.current !== transition) return;
            root.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${Math.ceil(endRadius)}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 650,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(() => {
            // Transition was skipped or aborted; state is already committed
          });

        transition.finished
          .catch(() => {
            // Swallow abort errors on rapid toggles
          })
          .finally(() => {
            if (activeTransitionRef.current === transition) {
              activeTransitionRef.current = null;
              root.classList.remove("vt-active");
            }
          });
        return;
      } catch {
        root.classList.remove("vt-active");
      }
    }

    // Graceful synchronized CSS color-transition fallback
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
    }
    root.classList.add("theme-transitioning");
    commit();
    fallbackTimerRef.current = window.setTimeout(() => {
      root.classList.remove("theme-transitioning");
      fallbackTimerRef.current = null;
    }, 600);
  }, []);

  const toggleTheme = useCallback(
    (origin?: ThemeOrigin) => {
      setTheme(themeRef.current === "dark" ? "light" : "dark", origin);
    },
    [setTheme]
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      isDark: theme === "dark",
      toggleTheme,
      setTheme,
    }),
    [theme, toggleTheme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
