import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ScanEye, ShieldCheck, Truck } from "lucide-react";
import { cn } from "../utils/cn";
import { IMG, HERO_SIZE } from "../assets/images";
import { coverMap, prefersReducedMotion, useElementSize } from "../lib/hooks";
import { CONTAINER, CountUp, Stars } from "./ui";

const DESK_QUERY = "(min-width: 1024px) and (min-aspect-ratio: 5/4)";

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

/** Dust lifting a little and hanging in the slanting light. */
function DustCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;

    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number; ph: number };
    let ps: P[] = [];

    const spawn = (anywhere: boolean): P => ({
      x: anywhere ? Math.random() * w : w + 8,
      y: h * (0.22 + Math.random() * 0.74),
      r: Math.random() < 0.86 ? 0.35 + Math.random() * 1.05 : 1.3 + Math.random() * 1.5,
      vx: -(0.06 + Math.random() * 0.34),
      vy: -0.03 + Math.random() * 0.05,
      a: 0.25 + Math.random() * 0.6,
      tw: 0.4 + Math.random() * 1.6,
      ph: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(170, Math.round((w * h) / 8500));
      ps = Array.from({ length: n }, () => spawn(true));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy + Math.sin(t * 0.0006 + p.ph) * 0.06;
          if (p.x < -10 || p.y < -10 || p.y > h + 10) Object.assign(p, spawn(false));
        }
        // brighter where the slanting light crosses the floor of the bowl
        const band = Math.exp(-Math.pow(p.y / h - 0.6 + (p.x / w) * 0.14, 2) / 0.045);
        const flicker = 0.6 + 0.4 * Math.sin(t * 0.001 * p.tw + p.ph);
        const alpha = p.a * (0.18 + 0.82 * band) * flicker;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,236,204,${alpha.toFixed(3)})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (t: number) => {
      draw(t);
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const restart = () => {
      cancelAnimationFrame(raf);
      if (reduce) draw(0);
      else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    resize();
    restart();

    const ro = new ResizeObserver(() => {
      resize();
      restart();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      restart();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", restart);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", restart);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

const STATS = [
  { to: 41000, suffix: "", label: "Scales, chased by hand" },
  { to: 11, suffix: "", label: "Layers of torch patina" },
  { to: 1400, suffix: "", label: "Hours carved in wax" },
  { to: 88, suffix: " / 300", label: "Maquettes left · Pour IV" },
];

const STAT_BORDERS = [
  "",
  "border-l pl-5 sm:pl-6 desk:pl-8",
  "border-t desk:border-t-0 desk:border-l desk:pl-8",
  "border-l border-t pl-5 sm:pl-6 desk:border-t-0 desk:pl-8",
];

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as CSSProperties;

export function Hero({ onReserve }: { onReserve: () => void }) {
  const desk = useMedia(DESK_QUERY);
  const posX = desk ? 0.06 : 0.74;
  const [frameRef, box] = useElementSize<HTMLDivElement>();
  const { s, map } = coverMap(box, HERO_SIZE, posX, 0.5);
  const nostril = map(566, 196);
  const chest = map(747, 337);

  return (
    <section id="top" className="relative overflow-hidden bg-ink pt-[104px] desk:min-h-[100svh] desk:pt-0">
      {/* ── Image frame ── */}
      <figure
        ref={frameRef}
        className="relative h-[56svh] max-h-[620px] min-h-[340px] overflow-hidden desk:absolute desk:inset-0 desk:h-auto desk:max-h-none"
      >
        <div className="breathe absolute inset-0">
          <img
            src={IMG.hero}
            alt="A bronze dragon with wings spread wide stands in a stone bowl of desert gravel at evening; steam leaves its nostrils and the low sun glows through its dark red wing membranes."
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: `${posX * 100}% 50%` }}
            fetchPriority="high"
          />
          {box.w > 0 && (
            <>
              <div
                className="chest-ripple"
                style={{
                  left: chest.x - 55 * s,
                  top: chest.y - 130 * s,
                  width: 110 * s,
                  height: 260 * s,
                  transform: "rotate(-22deg)",
                }}
              />
              <div className="absolute" style={{ left: nostril.x, top: nostril.y }} aria-hidden="true">
                {[0, 0.3, 0.62].map((delay, i) => (
                  <span
                    key={i}
                    className="steam-puff"
                    style={
                      {
                        width: 62 * s,
                        height: 62 * s,
                        left: -31 * s,
                        top: -31 * s,
                        animationDelay: `${delay}s`,
                        "--sx": `${-(105 + i * 34) * s}px`,
                        "--sy": `${(14 - i * 30) * s}px`,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* legibility washes */}
        <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(236,231,222,0.93)_0%,rgba(236,231,222,0.7)_24%,rgba(236,231,222,0.16)_44%,rgba(236,231,222,0)_54%)] desk:block" />
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-40 bg-gradient-to-b from-[rgba(236,231,222,0.55)] to-transparent desk:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-ink via-ink/70 to-transparent desk:h-[24%]" />

        <DustCanvas className="pointer-events-none absolute inset-0 h-full w-full" />

        <figcaption className="absolute bottom-[132px] right-[clamp(1.5rem,4vw,4rem)] hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-cream/75 desk:flex">
          <span className="h-px w-10 bg-cream/40" />
          Fig. 1 — Monument, cast 3/7 · Dry Wash, 6:41 p.m.
        </figcaption>
      </figure>

      {/* ── Copy ── */}
      <div
        className={cn(
          CONTAINER,
          "relative z-10 -mt-20 pb-12 desk:mx-0 desk:mt-0 desk:flex desk:min-h-[100svh] desk:max-w-none desk:flex-col desk:justify-center desk:pb-[150px] desk:pl-[clamp(3rem,5vw,6rem)] desk:pt-28"
        )}
      >
        <div className="max-w-[560px] desk:max-w-[min(540px,40vw)]">
          <div
            className="rise flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-sheen desk:text-bronze-deep"
            style={d(0)}
          >
            <span className="h-px w-8 bg-current opacity-60" />
            Bestiary No. III · Cast bronze
          </div>

          <h1 className="mt-6 font-serif text-[clamp(3.1rem,min(6.4vw,10.5vh),7rem)] font-light leading-[0.94] tracking-[-0.03em] text-cream desk:text-ink">
            <span className="rise block" style={d(90)}>
              Not a roar.
            </span>
            <span className="rise block" style={d(220)}>
              <span className="hero-accent pr-[0.1em] italic">A breath.</span>
            </span>
          </h1>

          <p
            className="rise mt-7 max-w-[30rem] text-[16.5px] leading-relaxed text-cream/75 desk:text-ink/75"
            style={d(340)}
          >
            A hand-patinated bronze dragon, cast in three scales from eight paragraphs of prose — every plate, vein
            and claw exactly where the words put it.
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" style={d(460)}>
            <button
              onClick={onReserve}
              className="btn-bronze inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-[14px] font-medium desk:hidden"
            >
              Reserve your cast
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={onReserve}
              className="btn-ink hidden items-center gap-2.5 rounded-full px-7 py-4 text-[14px] font-medium desk:inline-flex"
            >
              Reserve your cast
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#anatomy"
              className="group inline-flex items-center gap-3 text-[14px] font-medium text-cream desk:text-ink"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-current/25 transition-colors group-hover:border-current/60">
                <ScanEye className="h-4 w-4" />
              </span>
              Explore the anatomy
            </a>
          </div>

          <p className="rise mt-4 text-[12.5px] text-cream/55 desk:text-ink/60" style={d(520)}>
            From $3,200 · Nothing to pay today · Deposit refundable until the pour
          </p>

          <div
            className="rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12.5px] text-cream/70 desk:text-ink/70"
            style={d(600)}
          >
            <span className="flex items-center gap-2">
              <Stars className="text-sheen desk:text-bronze" />
              <span>
                <b className="font-semibold text-cream desk:text-ink">4.9</b> · 1,284 collectors
              </span>
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.6} /> Signed &amp; numbered
            </span>
            <span className="flex items-center gap-2">
              <Truck className="h-4 w-4" strokeWidth={1.6} /> Free white-glove delivery
            </span>
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="relative z-10 border-t border-cream/10 desk:absolute desk:inset-x-0 desk:bottom-0 desk:border-cream/15">
        <dl className={cn(CONTAINER, "grid grid-cols-2 desk:grid-cols-4")}>
          {STATS.map((st, i) => (
            <div key={st.label} className={cn("flex flex-col border-cream/10 py-6 desk:border-cream/15 desk:py-7", STAT_BORDERS[i])}>
              <dt className="order-2 mt-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/55">{st.label}</dt>
              <dd className="font-serif text-[28px] font-light leading-none text-cream sm:text-[34px]">
                <CountUp to={st.to} />
                <span className="text-cream/45">{st.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
