import { useEffect, useRef, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "../utils/cn";
import { IMG } from "../assets/images";
import { PARTS } from "../data/content";
import { pad } from "../lib/hooks";
import { CONTAINER, Reveal, SectionLabel } from "./ui";

export function Anatomy({
  active,
  onSelect,
  onReserve,
}: {
  active: string;
  onSelect: (id: string) => void;
  onReserve: () => void;
}) {
  const found = PARTS.findIndex((p) => p.id === active);
  const idx = found === -1 ? 0 : found;
  const part = PARTS[idx];
  const go = (dir: number) => onSelect(PARTS[(idx + dir + PARTS.length) % PARTS.length].id);
  const chipsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = chipsRef.current;
    const el = strip?.querySelector<HTMLElement>(`[data-id="${part.id}"]`);
    if (strip && el) {
      strip.scrollTo({ left: el.offsetLeft - strip.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    }
  }, [part.id]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  const quote = /^[a-z]/.test(part.quote) ? `…${part.quote}` : part.quote;

  return (
    <section id="anatomy" className="relative bg-ink pb-24 pt-8 lg:pb-32">
      <div className={CONTAINER}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel n="II">Anatomy</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-cream">
                Ten details the text <span className="gild italic">insisted on.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-5">
            <p className="max-w-md text-[15.5px] leading-relaxed text-cream/60 lg:ml-auto">
              Tap a point on the cast. Each one is answered by the line that asked for it — and by exactly how we made
              it in bronze, glass and membrane.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Frame with hotspots */}
          <Reveal className="min-w-0 lg:col-span-8">
            <div
              className="relative aspect-video overflow-hidden rounded-[22px] border border-cream/10 bg-ink-3 outline-none"
              tabIndex={0}
              onKeyDown={onKey}
              aria-label="Annotated photograph of the dragon. Use left and right arrow keys to move between details."
            >
              <img
                src={IMG.hero}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="spotlight pointer-events-none absolute inset-0"
                style={{ "--hx": `${part.x}%`, "--hy": `${part.y}%` } as CSSProperties}
              />

              {PARTS.map((p, i) => {
                const on = p.id === part.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => onSelect(p.id)}
                    aria-label={`${pad(i + 1)} ${p.name} — ${p.label}`}
                    aria-pressed={on}
                    className="group absolute z-10 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  >
                    {!on && <span className="absolute inset-0 animate-ping rounded-full bg-gold/35" />}
                    <span
                      className={cn(
                        "relative grid h-6 w-6 place-items-center rounded-full border font-mono text-[9px] transition-all duration-300 sm:h-8 sm:w-8 sm:text-[10px]",
                        on
                          ? "scale-110 border-gold bg-gold text-ink shadow-[0_0_0_6px_rgba(239,217,162,0.18),0_0_30px_rgba(239,217,162,0.6)]"
                          : "border-cream/75 bg-ink/50 text-cream backdrop-blur-sm group-hover:border-gold group-hover:bg-ink/75"
                      )}
                    >
                      {pad(i + 1)}
                    </span>
                    <span
                      className={cn(
                        "pointer-events-none absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cream backdrop-blur transition-all duration-300 sm:block",
                        on ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                      )}
                    >
                      {p.label}
                    </span>
                  </button>
                );
              })}

              <div className="pointer-events-none absolute left-4 top-4 hidden rounded-full bg-ink/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/80 backdrop-blur sm:block">
                Fig. 1a · Monument, cast 3/7
              </div>
            </div>

            <div ref={chipsRef} className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
              {PARTS.map((p, i) => {
                const on = p.id === part.id;
                return (
                  <button
                    key={p.id}
                    data-id={p.id}
                    onClick={() => onSelect(p.id)}
                    className={cn(
                      "shrink-0 rounded-full border px-4 py-2 text-[12.5px] transition-colors duration-300",
                      on
                        ? "border-sheen/80 bg-sheen/10 text-cream"
                        : "border-cream/10 text-cream/55 hover:border-cream/30 hover:text-cream"
                    )}
                  >
                    <span className="mr-2 font-mono text-[10px] text-sheen/80">{pad(i + 1)}</span>
                    {p.name}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Detail panel */}
          <Reveal delay={120} className="min-w-0 lg:col-span-4">
            <div className="card-sheen relative flex h-full flex-col rounded-[22px] bg-ink-2 p-7 sm:p-9" aria-live="polite">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-cream/45">
                <span>
                  {pad(idx + 1)} <span className="text-cream/25">/ {pad(PARTS.length)}</span>
                </span>
                <span className="text-sheen/90">{part.label}</span>
              </div>

              <div key={part.id} className="rise" style={{ animationDuration: "0.75s" }}>
                <h3 className="mt-8 font-serif text-[40px] font-light leading-none tracking-tight text-cream">
                  {part.name}
                </h3>
                <blockquote className="mt-6 border-l border-sheen/50 pl-5 font-serif text-[19px] font-light italic leading-snug text-cream/85">
                  “{quote}”
                </blockquote>
                <p className="mt-6 text-[14.5px] leading-relaxed text-cream/60">{part.craft}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {part.specs.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-cream/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/70"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex items-center justify-between gap-4 pt-10">
                <div className="flex gap-2">
                  <button
                    onClick={() => go(-1)}
                    aria-label="Previous detail"
                    className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-sheen hover:text-sheen"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => go(1)}
                    aria-label="Next detail"
                    className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-sheen hover:text-sheen"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={onReserve}
                  className="group inline-flex items-center gap-2 text-[13px] font-medium text-sheen transition-colors hover:text-gold"
                >
                  Reserve a cast
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
