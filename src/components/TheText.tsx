import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { cn } from "../utils/cn";
import { MARGIN_NOTES, PASSAGE, READ_MINUTES, WORD_COUNT } from "../data/content";
import { pad } from "../lib/hooks";
import { CONTAINER, Reveal, SectionLabel } from "./ui";

export function TheText({ onTarget }: { onTarget: (target: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const shown = expanded ? PASSAGE : PASSAGE.slice(0, 3);

  // Ink each paragraph in as it passes through the reading zone.
  useEffect(() => {
    const root = listRef.current;
    if (!root) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = vh * 0.4;
      root.querySelectorAll<HTMLElement>("[data-ink]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = (start - r.top) / (r.height + start - end);
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
      });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [expanded]);

  return (
    <section id="text" className="relative bg-haze py-24 text-ink lg:py-36">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 85% 0%, rgba(242,196,141,.35), transparent 70%), radial-gradient(ellipse 50% 40% at 0% 100%, rgba(203,188,163,.35), transparent 70%)",
        }}
      />
      <div className={cn(CONTAINER, "relative grid gap-12 lg:grid-cols-12 lg:gap-14")}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <SectionLabel n="V" tone="light">
                The text
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-serif text-[clamp(2.3rem,4.2vw,3.9rem)] font-light leading-[1.04] tracking-[-0.02em] text-ink">
                Every cast begins with the same <span className="text-bronze-ink pr-[0.06em] italic">eight paragraphs.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-sm text-[15.5px] leading-relaxed text-ink/65">
                They were the sculptor’s only specification. We print them on cotton paper and crate them with every
                cast — read them here first.
              </p>
              <dl className="mt-9 flex gap-9 border-t border-ink/10 pt-6">
                {[
                  { k: "Words", v: String(WORD_COUNT) },
                  { k: "Paragraphs", v: String(PASSAGE.length) },
                  { k: "Reading", v: `${READ_MINUTES} min` },
                ].map((s) => (
                  <div key={s.k}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">{s.k}</dt>
                    <dd className="mt-1 font-serif text-3xl font-light text-ink">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div ref={listRef} className="relative">
            {shown.map((para, i) => {
              const note = MARGIN_NOTES[i];
              const clipped = !expanded && i === 2;
              return (
                <div
                  key={i}
                  className={cn(
                    "grid gap-5 border-t border-ink/10 py-9 first:border-t-0 first:pt-0 md:grid-cols-[1fr_190px] md:gap-10",
                    clipped && "max-h-44 overflow-hidden"
                  )}
                >
                  <p
                    data-ink
                    className={cn(
                      "ink-fill font-serif text-[19px] font-normal leading-[1.72] sm:text-[21px]",
                      i === 0 &&
                        "first-letter:float-left first-letter:mr-3 first-letter:mt-1.5 first-letter:font-serif first-letter:text-[4.6em] first-letter:font-light first-letter:leading-[0.78] first-letter:text-[#7a4f22]"
                    )}
                  >
                    {para}
                  </p>
                  <aside className="md:pt-2">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-deep">¶ {pad(i + 1)}</div>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink/60">{note.note}</p>
                    <button
                      onClick={() => onTarget(note.target)}
                      className="group mt-3 inline-flex items-center gap-1.5 border-b border-bronze-deep/30 pb-0.5 text-[12.5px] font-medium text-bronze-deep transition-colors hover:border-ink hover:text-ink"
                    >
                      {note.cta}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </aside>
                </div>
              );
            })}
            {!expanded && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-haze via-haze/90 to-transparent" />
            )}
          </div>

          {!expanded ? (
            <button
              onClick={() => setExpanded(true)}
              className="btn-ink mt-4 inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-[14px] font-medium"
            >
              Continue reading — {PASSAGE.length - 2} more paragraphs
              <ArrowDown className="h-4 w-4" />
            </button>
          ) : (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-8">
              <p className="font-serif text-xl font-light italic text-ink/60">— End of text. Now, the metal.</p>
              <a
                href="#editions"
                className="btn-ink inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-[14px] font-medium"
              >
                See the three editions
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
