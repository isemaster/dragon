import { ArrowRight } from "lucide-react";
import { cn } from "../utils/cn";
import { PRESS } from "../data/content";
import { CONTAINER, Reveal, SectionLabel } from "./ui";

const PHRASES = [
  "like roof tiles in wind",
  "not an even bronze",
  "a dull, broken glitter, like an old coin",
  "carved rather than stretched",
  "and the sky was held in it",
  "not straight but toothed",
  "pushing the small stones aside",
  "thin edges that let the light through",
  "the way it is toward evening",
];

export function PressStrip() {
  return (
    <section aria-label="Press" className="relative border-b border-cream/[0.06] bg-ink">
      <div className={cn(CONTAINER, "flex flex-col items-center gap-6 py-10 lg:flex-row lg:justify-between lg:gap-10")}>
        <p className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.28em] text-cream/40">As written about in</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 lg:justify-end lg:gap-x-14">
          {PRESS.map((p) => (
            <li key={p.name} className={cn("text-cream/45 transition-colors duration-300 hover:text-cream/90", p.cls)}>
              {p.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PhraseMarquee() {
  const row = [...PHRASES, ...PHRASES];
  return (
    <div className="relative overflow-hidden border-b border-cream/[0.06] bg-ink py-7" aria-hidden="true">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div className="marquee flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((p, i) => (
          <span key={i} className="flex items-center gap-10">
            <span
              className={cn(
                "font-serif text-[26px] font-light italic tracking-tight sm:text-[34px]",
                i % 2 === 0 ? "text-cream/25" : "text-sheen/75"
              )}
            >
              {p}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-bronze/60" />
          </span>
        ))}
      </div>
    </div>
  );
}

const PILLARS = [
  {
    n: "01",
    t: "Written first",
    b: "Commissioned as prose. The sculptor worked from the page — no sketches, no references, no liberties.",
  },
  {
    n: "02",
    t: "Cast literally",
    b: "If the text says each tooth sits in its own place, each tooth gets its own socket. All forty-six of them.",
  },
  {
    n: "03",
    t: "Finished by hand",
    b: "Patina, burnish, glass and membrane: 210 hours of handwork in every Maquette, 1,100 in every Studio.",
  },
];

export function Manifesto() {
  return (
    <section id="brief" className="relative overflow-hidden bg-ink py-24 lg:py-36">
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full opacity-[0.10] blur-3xl"
        style={{ background: "radial-gradient(circle, #d9b26a, transparent 65%)" }}
      />
      <div className={cn(CONTAINER, "relative grid gap-10 lg:grid-cols-12 lg:gap-12")}>
        <div className="lg:col-span-3">
          <Reveal>
            <SectionLabel n="I">The brief</SectionLabel>
          </Reveal>
        </div>
        <div className="lg:col-span-9">
          <Reveal>
            <p className="font-serif text-[clamp(1.85rem,3.5vw,3.3rem)] font-light leading-[1.14] tracking-[-0.015em] text-cream">
              Before there was wax, there were <span className="gild italic">eight paragraphs.</span>{" "}
              <span className="text-cream/40">
                A dragon in a stone bowl. A breath that lifts the chest plates from the belly upward. A wing that glows
                where the sun is going down.
              </span>{" "}
              We promised to cast every clause — and nothing the words didn’t ask for.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-10 border-t border-cream/10 pt-10 sm:grid-cols-3 sm:gap-8">
            {PILLARS.map((p, i) => (
              <Reveal key={p.n} delay={i * 120}>
                <div className="font-mono text-[11px] tracking-[0.2em] text-sheen/80">{p.n}</div>
                <h3 className="mt-3 font-serif text-2xl font-light text-cream">{p.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-cream/60">{p.b}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <a
              href="#text"
              className="group mt-12 inline-flex items-center gap-3 border-b border-sheen/40 pb-1 text-[14px] font-medium text-sheen transition-colors hover:border-sheen hover:text-gold"
            >
              Read the eight paragraphs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
