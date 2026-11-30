import { useEffect, useId, useState, type CSSProperties, type ReactNode } from "react";
import { Star } from "lucide-react";
import { cn } from "../utils/cn";
import { useInView } from "../lib/hooks";

export const CONTAINER = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";

export function Reveal({
  children,
  className,
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("reveal", inView && "is-in", className)}
      style={{ ...style, ["--d" as string]: `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function SectionLabel({
  n,
  children,
  tone = "dark",
  className,
}: {
  n: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em]",
        tone === "dark" ? "text-sheen/85" : "text-bronze-deep",
        className
      )}
    >
      <span>{n}</span>
      <span className="h-px w-10 bg-current opacity-50" />
      <span>{children}</span>
    </div>
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5", className)} role="img" aria-label="Rated 5 out of 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
      ))}
    </span>
  );
}

/** The amber, slit-pupilled eye — "and the sky was held in it". */
export function EyeMark({ className }: { className?: string }) {
  const id = "eye" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="38%" cy="34%" r="72%">
          <stop offset="0" stopColor="#f8d27e" />
          <stop offset=".55" stopColor="#dd8f22" />
          <stop offset="1" stopColor="#5e3009" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="30.5" fill="none" stroke="currentColor" strokeOpacity=".35" />
      <circle cx="32" cy="32" r="23" fill={`url(#${id})`} />
      <ellipse cx="32" cy="32" rx="4.4" ry="19.5" fill="#0d0b09" />
      <circle cx="23.5" cy="22.5" r="3.2" fill="#fff" opacity=".85" />
    </svg>
  );
}

export function CountUp({
  to,
  duration = 1800,
  decimals = 0,
}: {
  to: number;
  duration?: number;
  decimals?: number;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.1, rootMargin: "0px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const e = 1 - Math.pow(1 - p, 3);
      setVal(to * e);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
    </span>
  );
}

export function EditionBar({
  reserved,
  total,
  className,
}: {
  reserved: number;
  total: number;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.5 });
  const pct = Math.round((reserved / total) * 100);
  return (
    <div ref={ref} className={cn("h-[3px] w-full overflow-hidden rounded-full bg-cream/10", className)}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-bronze via-sheen to-gold transition-[width] duration-[1600ms] ease-[cubic-bezier(.2,.7,.2,1)]"
        style={{ width: inView ? `${pct}%` : "0%" }}
      />
    </div>
  );
}
