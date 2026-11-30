import { useState } from "react";
import { ArrowRight, Check, PenLine, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { cn } from "../utils/cn";
import { EDITIONS, GUARANTEES, type Edition, type EditionId } from "../data/content";
import { fmtLength, fmtMoney, fmtWeight, type Units } from "../lib/hooks";
import { CONTAINER, EditionBar, Reveal, SectionLabel } from "./ui";

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/40">{k}</dt>
      <dd className="mt-0.5 text-cream/85 tabular-nums">{v}</dd>
    </div>
  );
}

function EditionCard({
  e,
  units,
  selected,
  onSelect,
  onReserve,
  delay,
}: {
  e: Edition;
  units: Units;
  selected: boolean;
  onSelect: () => void;
  onReserve: () => void;
  delay: number;
}) {
  const remaining = e.editionSize - e.reserved;
  const urgent = remaining <= 15;

  return (
    <Reveal delay={delay} className="h-full">
      <article
        onClick={onSelect}
        className={cn(
          "group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[24px] bg-ink-2 transition-[box-shadow,transform] duration-500",
          selected
            ? "shadow-[0_0_0_1px_rgba(217,178,106,0.75),0_40px_90px_-40px_rgba(217,178,106,0.45)]"
            : "shadow-[0_0_0_1px_rgba(237,227,207,0.1)] hover:-translate-y-1 hover:shadow-[0_0_0_1px_rgba(237,227,207,0.25)]"
        )}
      >
        <div className="relative aspect-square overflow-hidden">
          <img
            src={e.image}
            alt={`The ${e.name} edition of the bronze dragon`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]"
            style={{ objectPosition: e.imagePos }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-ink/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-cream backdrop-blur">
              Scale {e.scale}
            </span>
            {e.badge && (
              <span className="rounded-full bg-gold px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                {e.badge}
              </span>
            )}
          </div>
          <button
            onClick={(ev) => {
              ev.stopPropagation();
              onSelect();
            }}
            aria-pressed={selected}
            aria-label={`Select the ${e.name} edition`}
            className={cn(
              "absolute right-4 top-4 grid h-7 w-7 place-items-center rounded-full border transition-colors",
              selected ? "border-gold bg-gold text-ink" : "border-cream/60 bg-ink/40 text-transparent backdrop-blur hover:border-gold"
            )}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex flex-1 flex-col p-7 pt-1">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-[34px] font-light tracking-tight text-cream">{e.name}</h3>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-cream/45">Edition of {e.editionSize}</span>
          </div>
          <p className="mt-1 font-serif italic text-cream/60">{e.tagline}</p>

          <div className="mt-6 font-serif text-[40px] font-light leading-none text-cream tabular-nums">{e.priceLabel}</div>
          <p className="mt-2 text-[12.5px] text-cream/55">
            {e.monthly ? (
              <>
                or <span className="text-cream/80">{fmtMoney(e.monthly)}/mo</span> at 0% APR · {e.depositLabel}
              </>
            ) : (
              e.depositLabel
            )}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3.5 border-y border-cream/10 py-5 text-[13.5px]">
            <Spec k="Height" v={fmtLength(e.heightCm, units)} />
            <Spec k="Wingspan" v={fmtLength(e.wingspanCm, units)} />
            <Spec k="Weight" v={fmtWeight(e.weightKg, units)} />
            <Spec k="Lead time" v={e.leadTime} />
          </dl>

          <ul className="mt-5 space-y-2.5">
            {e.features.map((f) => (
              <li key={f} className="flex gap-3 text-[13.5px] leading-snug text-cream/70">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sheen" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-8">
            <div className="mb-2 flex justify-between font-mono text-[10.5px] uppercase tracking-[0.16em]">
              <span className="text-cream/50">
                {e.reserved} of {e.editionSize} reserved
              </span>
              <span className={urgent ? "text-[#e8845a]" : "text-sheen"}>{remaining} remain</span>
            </div>
            <EditionBar reserved={e.reserved} total={e.editionSize} />
            <button
              onClick={(ev) => {
                ev.stopPropagation();
                onReserve();
              }}
              className={cn(
                "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full py-4 text-[14px] font-medium",
                selected ? "btn-bronze" : "border border-cream/20 text-cream transition-colors hover:border-sheen hover:text-sheen"
              )}
            >
              {e.cta}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Editions({
  selected,
  onSelect,
  onReserve,
}: {
  selected: EditionId;
  onSelect: (id: EditionId) => void;
  onReserve: (id: EditionId) => void;
}) {
  const [units, setUnits] = useState<Units>("metric");

  return (
    <section id="editions" className="relative overflow-hidden bg-ink py-24 lg:py-36">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1100px] -translate-x-1/2 opacity-[0.08] blur-3xl"
        style={{ background: "radial-gradient(ellipse, #d9b26a, transparent 65%)" }}
      />
      <div className={cn(CONTAINER, "relative")}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel n="VII">Editions</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-cream">
                Three scales. <span className="gild italic">One breath.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-5">
            <div className="flex flex-col gap-6 lg:items-end">
              <p className="max-w-md text-[15.5px] leading-relaxed text-cream/60 lg:text-right">
                Every edition is cast from the same wax master, patinated by the same hands, and closed for good when it
                sells out.
              </p>
              <div role="group" aria-label="Units" className="inline-flex self-start rounded-full border border-cream/15 p-1 lg:self-end">
                {(["metric", "imperial"] as Units[]).map((u) => (
                  <button
                    key={u}
                    onClick={() => setUnits(u)}
                    aria-pressed={units === u}
                    className={cn(
                      "rounded-full px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] transition-colors",
                      units === u ? "bg-cream text-ink" : "text-cream/60 hover:text-cream"
                    )}
                  >
                    {u === "metric" ? "cm · kg" : "in · lb"}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EDITIONS.map((e, i) => (
            <EditionCard
              key={e.id}
              e={e}
              units={units}
              selected={selected === e.id}
              onSelect={() => onSelect(e.id)}
              onReserve={() => onReserve(e.id)}
              delay={i * 120}
            />
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-[13px] leading-relaxed text-cream/50">
          Prices in USD and include crating, insurance and delivery. Import duties quoted up front.{" "}
          <span className="text-cream/75">Nothing is charged to reserve.</span>
        </p>
      </div>
    </section>
  );
}

const ICONS = { shield: ShieldCheck, pen: PenLine, truck: Truck, sparkles: Sparkles } as const;

export function Guarantees() {
  return (
    <section aria-label="Our guarantees" className="border-y border-cream/10 bg-ink-2">
      <div className={cn(CONTAINER, "py-4")}>
        <ul className="grid gap-px overflow-hidden rounded-[20px] bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
          {GUARANTEES.map((g, i) => {
            const Icon = ICONS[g.icon];
            return (
              <li key={g.title} className="bg-ink-2 p-7 sm:p-8">
                <Reveal delay={i * 90}>
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-sheen/40 text-sheen">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-5 font-serif text-[21px] font-light text-cream">{g.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-cream/55">{g.body}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
