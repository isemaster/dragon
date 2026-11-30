import { useState } from "react";
import { CalendarDays, Mail, Plus } from "lucide-react";
import { cn } from "../utils/cn";
import { FAQS, TESTIMONIALS } from "../data/content";
import { CONTAINER, Reveal, SectionLabel, Stars } from "./ui";

const initials = (name: string) =>
  name
    .replace(/&/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export function Testimonials() {
  return (
    <section id="collectors" className="relative bg-ink py-24 lg:py-36">
      <div className={CONTAINER}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel n="VIII">Collectors</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-cream">
                From the <span className="gild italic">ledger.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-5">
            <div className="flex items-center gap-5 lg:justify-end">
              <span className="font-serif text-[64px] font-light leading-none text-cream">4.9</span>
              <span>
                <Stars className="text-sheen" />
                <span className="mt-1.5 block text-[13px] leading-snug text-cream/55">
                  from 1,284 verified collectors
                  <br />
                  in 31 countries
                </span>
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <figure className="card-sheen relative overflow-hidden rounded-[24px] bg-ink-2 p-8 sm:p-12 lg:p-14">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 right-6 font-serif text-[220px] leading-none text-sheen/10"
            >
              ”
            </span>
            <blockquote className="relative max-w-4xl font-serif text-[clamp(1.6rem,3vw,2.6rem)] font-light leading-[1.2] tracking-[-0.01em] text-cream">
              “The most convincing bronze animal made this decade — and it was <span className="gild italic">written</span>{" "}
              before it was ever sculpted.”
            </blockquote>
            <figcaption className="relative mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-cream/50">
              — The Foundry Review, Winter issue
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-6 columns-1 gap-6 md:columns-2 lg:columns-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 100} className="mb-6 break-inside-avoid">
              <figure className="rounded-[20px] border border-cream/10 bg-ink-2/60 p-7 transition-colors duration-500 hover:border-cream/20">
                <Stars className="text-sheen" />
                <blockquote className="mt-4 font-serif text-[20px] font-light leading-snug text-cream/90">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold via-sheen to-bronze-deep font-serif text-[13px] text-ink">
                    {initials(t.name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] font-medium leading-tight text-cream">{t.name}</span>
                    <span className="block truncate text-[12px] text-cream/50">{t.place}</span>
                  </span>
                  <span className="ml-auto shrink-0 rounded-full border border-cream/12 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-cream/55">
                    {t.edition} · {t.cast}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-ink-2 py-24 lg:py-36">
      <div className={cn(CONTAINER, "grid gap-12 lg:grid-cols-12 lg:gap-16")}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <SectionLabel n="IX">Questions</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-serif text-[clamp(2.3rem,4.2vw,3.9rem)] font-light leading-[1.04] tracking-[-0.02em] text-cream">
                Asked often. <span className="gild italic">Answered plainly.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <div className="card-sheen mt-10 rounded-[20px] bg-ink p-7">
                <h3 className="font-serif text-[22px] font-light text-cream">Still deciding?</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-cream/55">
                  Fifteen minutes with the patineur, on video or by phone — or come and watch a pour.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="mailto:studio@tablelandfoundry.com?subject=Call%20about%20Bestiary%20No.%20III"
                    className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2.5 text-[13px] text-cream transition-colors hover:border-sheen hover:text-sheen"
                  >
                    <CalendarDays className="h-4 w-4" /> Book a call
                  </a>
                  <a
                    href="mailto:studio@tablelandfoundry.com"
                    className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2.5 text-[13px] text-cream transition-colors hover:border-sheen hover:text-sheen"
                  >
                    <Mail className="h-4 w-4" /> Email the foundry
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-cream/10">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              const id = `faq-${i}`;
              return (
                <div key={f.q} className="border-b border-cream/10">
                  <h3>
                    <button
                      id={`${id}-btn`}
                      aria-controls={`${id}-panel`}
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={cn(
                          "font-serif text-[20px] font-light transition-colors sm:text-[23px]",
                          isOpen ? "text-cream" : "text-cream/80 group-hover:text-cream"
                        )}
                      >
                        {f.q}
                      </span>
                      <span
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500",
                          isOpen ? "rotate-45 border-sheen text-sheen" : "border-cream/20 text-cream/70 group-hover:border-cream/40"
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${id}-panel`}
                    role="region"
                    aria-labelledby={`${id}-btn`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-7 pr-12 text-[15px] leading-relaxed text-cream/60">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
