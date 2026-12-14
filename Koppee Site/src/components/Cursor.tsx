import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useTheme } from "../context/ThemeContext";

type CursorMode = "default" | "link" | "view" | "gold" | "timeline" | "hidden";

/**
 * Desktop-only GSAP custom cursor with smooth inertia.
 * - Completely inactive (zero listeners / zero RAF) on touch & mobile devices.
 * - Automatically adapts contrast for both dark mode and `[data-surface="dark"]` bands.
 * - Uses refs to avoid triggering React re-renders on every `mousemove`.
 */
export default function Cursor() {
  const { isDark } = useTheme();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [overDarkSurface, setOverDarkSurface] = useState(false);

  const modeRef = useRef<CursorMode>("default");
  const visibleRef = useRef(false);
  const darkSurfaceRef = useRef(false);

  // Enable strictly on fine-pointer hover devices without reduced-motion
  useEffect(() => {
    const pointerMQ = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionMQ = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => setEnabled(pointerMQ.matches && !motionMQ.matches);
    update();

    pointerMQ.addEventListener("change", update);
    motionMQ.addEventListener("change", update);
    return () => {
      pointerMQ.removeEventListener("change", update);
      motionMQ.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("custom-cursor");
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.body.classList.add("custom-cursor");

    const setDotX = gsap.quickSetter(dot, "x", "px");
    const setDotY = gsap.quickSetter(dot, "y", "px");
    const setRingX = gsap.quickSetter(ring, "x", "px");
    const setRingY = gsap.quickSetter(ring, "y", "px");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let initialized = false;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;

      if (!initialized) {
        rx = mx;
        ry = my;
        initialized = true;
      }

      setDotX(mx);
      setDotY(my);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const surfaceEl = target.closest("[data-surface]");
      const isSurfaceDark = surfaceEl?.getAttribute("data-surface") === "dark";
      if (isSurfaceDark !== darkSurfaceRef.current) {
        darkSurfaceRef.current = isSurfaceDark;
        setOverDarkSurface(isSurfaceDark);
      }

      let nextMode: CursorMode = "default";
      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        nextMode = "hidden";
      } else if (target.closest("[data-cursor='gold']")) {
        nextMode = "gold";
      } else if (target.closest("[data-cursor='view']")) {
        nextMode = "view";
      } else if (target.closest("[data-cursor='timeline']")) {
        nextMode = "timeline";
      } else if (target.closest("a, button, [role='button'], [data-cursor='link']")) {
        nextMode = "link";
      }

      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const tick = () => {
      if (!visibleRef.current) return;
      rx += (mx - rx) * 0.17;
      ry += (my - ry) * 0.17;
      setRingX(rx);
      setRingY(ry);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      gsap.ticker.remove(tick);
      document.body.classList.remove("custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  const lightInk = isDark || overDarkSurface;
  const isShown = visible && mode !== "hidden";

  const ringWidth =
    mode === "view" ? 78 : mode === "gold" ? 58 : mode === "link" ? 52 : mode === "timeline" ? 48 : 34;
  const ringHeight = ringWidth;

  const ringBg =
    mode === "view"
      ? lightInk
        ? "#E2C15A"
        : "#241A17"
      : mode === "gold"
        ? "rgba(226, 193, 90, 0.16)"
        : mode === "timeline"
          ? "rgba(108, 145, 119, 0.22)"
          : "transparent";

  const ringBorder =
    mode === "view"
      ? "transparent"
      : mode === "gold"
        ? "#E2C15A"
        : mode === "timeline"
          ? "#E2C15A"
          : lightInk
            ? "rgba(245, 239, 230, 0.55)"
            : "rgba(36, 26, 23, 0.45)";

  const ringShadow =
    mode === "gold" ? "0 0 24px rgba(226, 193, 90, 0.35)" : "none";

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[10000] transition-opacity duration-200"
        style={{ opacity: isShown && mode !== "view" ? 1 : 0 }}
      >
        <div
          className="-translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full transition-colors duration-200"
          style={{ backgroundColor: lightInk ? "#F5EFE6" : "#241A17" }}
        />
      </div>

      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] transition-opacity duration-200"
        style={{ opacity: isShown ? 1 : 0 }}
      >
        <div
          className="flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,box-shadow,transform] duration-300 ease-out"
          style={{
            width: ringWidth,
            height: ringHeight,
            backgroundColor: ringBg,
            border: `1px solid ${ringBorder}`,
            boxShadow: ringShadow,
            transform: `translate(-50%, -50%) scale(${pressed ? 0.86 : 1})`,
          }}
        >
          <span
            className="text-[10px] font-bold tracking-[0.2em] uppercase transition-opacity duration-200"
            style={{
              opacity: mode === "view" ? 1 : 0,
              color: lightInk ? "#120D0B" : "#F8F5F0",
            }}
          >
            View
          </span>
        </div>
      </div>
    </>
  );
}
