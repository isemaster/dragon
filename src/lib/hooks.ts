import { useEffect, useRef, useState } from "react";

/** Observe whether an element has entered the viewport. */
export function useInView<T extends Element>({
  once = true,
  rootMargin = "0px 0px -10% 0px",
  threshold = 0.12,
}: { once?: boolean; rootMargin?: string; threshold?: number } = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin, threshold]);

  return [ref, inView] as const;
}

/** Track an element's rendered size. */
export function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", update);
      return () => window.removeEventListener("resize", update);
    }
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, size] as const;
}

/**
 * Map a point in an image's natural pixel space to container pixels,
 * replicating `object-fit: cover` + `object-position`.
 */
export function coverMap(
  box: { w: number; h: number },
  nat: { w: number; h: number },
  posX = 0.5,
  posY = 0.5
) {
  const s = Math.max(box.w / nat.w, box.h / nat.h) || 0;
  const ox = (box.w - nat.w * s) * posX;
  const oy = (box.h - nat.h * s) * posY;
  return {
    s,
    map: (px: number, py: number) => ({ x: ox + px * s, y: oy + py * s }),
  };
}

export function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > threshold);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [threshold]);
  return scrolled;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id.replace(/^#/, ""));
  if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}

/* ─────────── formatting ─────────── */

export const fmtMoney = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export type Units = "metric" | "imperial";

export function fmtLength(cm: number, unit: Units) {
  if (unit === "metric") {
    return cm >= 100 ? `${(cm / 100).toFixed(2).replace(/\.?0+$/, "")} m` : `${cm} cm`;
  }
  const inches = cm / 2.54;
  if (inches >= 120) {
    let ft = Math.floor(inches / 12);
    let inch = Math.round(inches - ft * 12);
    if (inch === 12) {
      ft += 1;
      inch = 0;
    }
    return `${ft} ft ${inch} in`;
  }
  return `${Math.round(inches)} in`;
}

export function fmtWeight(kg: number, unit: Units) {
  if (unit === "metric") return kg >= 1000 ? `${(kg / 1000).toFixed(1)} t` : `${kg} kg`;
  const lb = kg * 2.20462;
  return lb >= 2000 ? `${(lb / 2000).toFixed(1)} US tons` : `${Math.round(lb)} lb`;
}

export const pad = (n: number, len = 2) => String(n).padStart(len, "0");
