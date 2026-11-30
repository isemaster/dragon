import { useEffect, useRef, useState } from "react";
import { Compass } from "lucide-react";
import { cn } from "../utils/cn";
import { IMG } from "../assets/images";
import { prefersReducedMotion } from "../lib/hooks";
import { CONTAINER, Reveal, SectionLabel } from "./ui";

const START_MIN = 13 * 60; // 1:00 pm
const SPAN_MIN = 390; // → 7:30 pm

const STAGES = [
  {
    name: "Afternoon",
    body: "Flat, high light. The membrane reads as it should up close — thin, dark red, veined with brown lines that branch from the wrist.",
  },
  {
    name: "Golden hour",
    body: "Warmth gathers at the wrist. The folds radiating from it begin to show as bands of darker and lighter skin.",
  },
  {
    name: "Toward evening",
    body: "Where the sun is going down, the membrane glows through. This is why every cast is finished to face west.",
  },
];

const PRESETS = [
  { label: "1:00", t: 0 },
  { label: "5:00", t: (17 * 60 - START_MIN) / SPAN_MIN },
  { label: "6:50", t: (18 * 60 + 50 - START_MIN) / SPAN_MIN },
];

const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

const fmtTime = (m: number) => {
  const h24 = Math.floor(m / 60);
  const mm = Math.floor(m % 60);
  const h12 = h24 > 12 ? h24 - 12 : h24;
  return `${h12}:${String(mm).padStart(2, "0")}`;
};

export function FacingWest() {
  const [t, setT] = useState(PRESETS[2].t);
  const tRef = useRef(t);
  const raf = useRef(0);
  tRef.current = t;

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const animateTo = (target: number) => {
    cancelAnimationFrame(raf.current);
    if (prefersReducedMotion()) {
      setT(target);
      return;
    }
    const from = tRef.current;
    const start = performance.now();
    const dur = 900;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      setT(from + (target - from) * e);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const g = smooth(0.1, 1, t);
  const minutes = START_MIN + t * SPAN_MIN;
  const time = fmtTime(minutes);
  const altitude = 62 - t * 59;
  const shadow = 1 / Math.tan((altitude * Math.PI) / 180);
  const stage = t < 0.42 ? 0 : t < 0.78 ? 1 : 2;
  const sunX = 76 + 5.6 * t;
  const sunY = 2 + 79.3 * Math.pow(t, 1.15);

  // diagram geometry
  const th = (altitude * Math.PI) / 180;
  const dx = 100 + 88 * Math.cos(th);
  const dy = 66 - 54 * Math.sin(th);
  const shadowLen = Math.min(92, shadow * 9);

  return (
    <section id="west" className="relative overflow-hidden bg-ink-2 py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(217,178,106,.35), transparent)" }}
      />
      <div className={CONTAINER}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel n="IV">Light</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-cream">
                Place it facing <span className="gild italic">west.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-5">
            <p className="max-w-md text-[15.5px] leading-relaxed text-cream/60 lg:ml-auto">
              The membranes and the tail fin are translucent. Drag the sun across the afternoon and watch what the text
              meant by <em className="font-serif text-cream/85">“glowed through.”</em>
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-cream/10 bg-ink sm:aspect-[16/9]">
            <img
              src={IMG.wing}
              alt="A dragon wing membrane against the sky; its glow changes with the time of day selected below."
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              style={{
                filter: `brightness(${0.6 + 0.45 * g}) saturate(${0.42 + 0.9 * g}) contrast(${1.04 + 0.08 * g})`,
              }}
            />
            {/* flat noon haze */}
            <div className="absolute inset-0" style={{ background: `rgba(222,218,210,${0.4 * (1 - g)})` }} />
            {/* hide the low sun when it's high */}
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 81.6% 81.3%, rgba(206,200,190,${0.92 * (1 - g)}) 0, rgba(206,200,190,0) 17%)`,
              }}
            />
            {/* moving sun */}
            <div
              className="absolute inset-0 mix-blend-screen"
              style={{
                background: `radial-gradient(circle at ${sunX}% ${sunY}%, rgba(255,226,170,.95) 0, rgba(255,176,96,${0.25 + 0.5 * g}) 3.5%, rgba(255,150,80,0) ${16 + 16 * g}%)`,
              }}
            />
            {/* membrane backlight */}
            <div
              className="absolute inset-0 mix-blend-overlay"
              style={{
                background: `radial-gradient(ellipse at 58% 42%, rgba(236,98,46,${0.62 * g}) 0, rgba(236,98,46,0) 58%)`,
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(13,11,9,.55)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(13,11,9,.7),transparent_55%)]" />

            <div className="absolute left-5 top-5 sm:left-8 sm:top-8">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-cream/70">
                <Compass className="h-3.5 w-3.5" /> Facing west · local time
              </div>
              <div className="mt-2 font-serif text-[44px] font-light leading-none text-cream tabular-nums sm:text-[64px]">
                {time}
                <span className="ml-2 align-top font-mono text-sm tracking-[0.2em] text-cream/60">PM</span>
              </div>
              <div className="mt-3 inline-flex rounded-full border border-cream/20 bg-ink/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-sheen backdrop-blur">
                {STAGES[stage].name}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <label htmlFor="sun" className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-cream/55">
              Drag the sun
            </label>
            <input
              id="sun"
              type="range"
              min={0}
              max={1000}
              value={Math.round(t * 1000)}
              onChange={(e) => {
                cancelAnimationFrame(raf.current);
                setT(Number(e.target.value) / 1000);
              }}
              aria-valuetext={`${time} pm, ${STAGES[stage].name}`}
              className="range mt-3"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-cream/40">
              <span>1:00 pm</span>
              <span>4:15 pm</span>
              <span>7:30 pm</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {PRESETS.map((p, i) => (
                <button
                  key={p.label}
                  onClick={() => animateTo(p.t)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-[12.5px] transition-colors",
                    stage === i ? "border-sheen/80 bg-sheen/10 text-cream" : "border-cream/12 text-cream/60 hover:border-cream/30 hover:text-cream"
                  )}
                >
                  {STAGES[i].name} <span className="ml-1 font-mono text-[10.5px] text-cream/45">{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="card-sheen rounded-[20px] bg-ink p-6 sm:p-7 lg:col-span-5">
            <svg viewBox="0 0 200 76" className="w-full" aria-hidden="true">
              <path d="M12 66 A88 54 0 0 1 188 66" fill="none" stroke="rgba(237,227,207,.18)" strokeDasharray="2 4" />
              <line x1="0" y1="66" x2="200" y2="66" stroke="rgba(237,227,207,.25)" />
              <line x1={100} y1={66} x2={100 - shadowLen} y2={66} stroke="#0d0b09" strokeWidth="5" strokeLinecap="round" opacity=".9" />
              <line x1={100} y1={66} x2={100 - shadowLen} y2={66} stroke="rgba(217,178,106,.35)" strokeWidth="1" />
              <rect x="98" y="54" width="4" height="12" rx="1" fill="#d9b26a" />
              <circle cx={dx} cy={dy} r="9" fill="rgba(244,180,100,.18)" />
              <circle cx={dx} cy={dy} r="4.5" fill="#f4c46e" />
              <text x="4" y="75" fill="rgba(237,227,207,.4)" fontSize="6" fontFamily="JetBrains Mono, monospace">E</text>
              <text x="191" y="75" fill="rgba(237,227,207,.4)" fontSize="6" fontFamily="JetBrains Mono, monospace">W</text>
            </svg>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-cream/10 pt-5">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/45">Sun altitude</dt>
                <dd className="mt-1 font-serif text-3xl font-light text-cream tabular-nums">{Math.round(altitude)}°</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/45">Shadow</dt>
                <dd className="mt-1 font-serif text-3xl font-light text-cream tabular-nums">
                  {shadow.toFixed(1)}
                  <span className="text-lg text-cream/50">× height</span>
                </dd>
              </div>
            </dl>
            <p key={stage} className="rise mt-5 text-[14px] leading-relaxed text-cream/65" style={{ animationDuration: "0.7s" }}>
              {STAGES[stage].body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
