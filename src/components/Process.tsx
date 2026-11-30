import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../utils/cn";
import { PROCESS } from "../data/content";
import { pad } from "../lib/hooks";
import { CONTAINER, Reveal, SectionLabel } from "./ui";

export function Process({ onReserve }: { onReserve: () => void }) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-48% 0px -48% 0px", threshold: 0 }
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = PROCESS[active];

  return (
    <section id="process" className="relative bg-ink py-24 lg:py-36">
      <div className={CONTAINER}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel n="VI">Process</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-cream">
                From page to <span className="gild italic">pour.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-5">
            <p className="max-w-md text-[15.5px] leading-relaxed text-cream/60 lg:ml-auto">
              Eight stages — one for each paragraph. Roughly 210 hours of handwork go into every Maquette before it is
              allowed to face west.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Sticky frame (desktop) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-24 h-[calc(100svh-8rem)] max-h-[760px] overflow-hidden rounded-[24px] border border-cream/10 bg-ink-3">
              {PROCESS.map((s, i) => (
                <img
                  key={s.title}
                  src={s.image}
                  alt=""
                  loading="lazy"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)]",
                    i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                  )}
                  style={{ objectPosition: s.pos ?? "50% 50%" }}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/25" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-sheen">
                  Stage {pad(active + 1)} / {pad(PROCESS.length)} · {current.meta}
                </div>
                <div key={current.title} className="rise mt-2 font-serif text-[44px] font-light leading-none text-cream" style={{ animationDuration: "0.8s" }}>
                  {current.title}
                </div>
                <div className="mt-6 flex gap-1.5">
                  {PROCESS.map((_, i) => (
                    <span
                      key={i}
                      className={cn(
                        "h-[3px] flex-1 rounded-full transition-colors duration-500",
                        i <= active ? "bg-sheen" : "bg-cream/15"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Steps */}
          <ol className="lg:col-span-6">
            {PROCESS.map((s, i) => {
              const on = i === active;
              return (
                <li
                  key={s.title}
                  data-index={i}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  className="border-t border-cream/10 py-10 lg:flex lg:min-h-[46svh] lg:flex-col lg:justify-center lg:py-14"
                >
                  <div className="mb-6 aspect-[16/10] overflow-hidden rounded-2xl border border-cream/10 lg:hidden">
                    <img
                      src={s.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: s.pos ?? "50% 50%" }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={cn(
                        "font-mono text-[12px] tracking-[0.2em] transition-colors duration-500",
                        on ? "text-sheen" : "text-cream/35"
                      )}
                    >
                      {pad(i + 1)}
                    </span>
                    <span className="rounded-full border border-cream/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/55">
                      {s.meta}
                    </span>
                  </div>
                  <h3
                    className={cn(
                      "mt-4 font-serif text-[34px] font-light leading-none tracking-tight transition-colors duration-500 sm:text-[42px]",
                      on ? "text-cream" : "text-cream/50 lg:text-cream/30"
                    )}
                  >
                    {s.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-4 max-w-lg text-[15.5px] leading-relaxed transition-colors duration-500",
                      on ? "text-cream/70" : "text-cream/50 lg:text-cream/30"
                    )}
                  >
                    {s.body}
                  </p>
                </li>
              );
            })}
            <li className="border-t border-cream/10 pt-10">
              <button
                onClick={onReserve}
                className="btn-bronze inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-[14px] font-medium"
              >
                Reserve your cast
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-[12.5px] text-cream/45">Pour IV closes when its 300 numbers are gone.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
