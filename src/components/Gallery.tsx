import { cn } from "../utils/cn";
import { IMG } from "../assets/images";
import { CONTAINER, Reveal, SectionLabel } from "./ui";

const SWATCHES = [
  { name: "Warm yellow sheen", hex: "#d9b26a" },
  { name: "Uneven bronze", hex: "#a9783e" },
  { name: "Blackened green", hex: "#2b3a2f" },
  { name: "Cream plate", hex: "#ede3cf" },
  { name: "Dark red membrane", hex: "#7a1e1a" },
  { name: "Amber", hex: "#e39b2d" },
];

function Tile({
  img,
  alt,
  className,
  fig,
  quote,
  pos = "50% 50%",
  delay = 0,
}: {
  img: string;
  alt: string;
  className?: string;
  fig: string;
  quote: string;
  pos?: string;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className={cn("group relative overflow-hidden rounded-[20px] border border-cream/10 bg-ink-3", className)}
    >
      <figure className="absolute inset-0">
        <img
          src={img}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]"
          style={{ objectPosition: pos }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/60">{fig}</div>
          <div className="mt-2 font-serif text-[22px] font-light italic leading-snug text-cream sm:text-2xl">“{quote}”</div>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="relative bg-ink pb-24 lg:pb-32">
      <div className={CONTAINER}>
        <div className="grid gap-8 border-t border-cream/10 pt-20 lg:grid-cols-12 lg:items-end lg:pt-28">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel n="III">Close reading</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="gallery-title"
                className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-cream"
              >
                It was bronze, but <span className="gild italic">not an even bronze.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-5">
            <p className="max-w-md text-[15.5px] leading-relaxed text-cream/60 lg:ml-auto">
              Photographed at Dry Wash between 5:50 and 6:50 p.m. Patina exactly as it left the torch — yellow where
              hands would go, green where dust would gather.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[300px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[290px] lg:grid-cols-12">
          <Tile
            img={IMG.head}
            alt="Close-up of the bronze head: amber slit-pupil eye, ringed horns, bared teeth and steam from the nostril."
            className="sm:col-span-2 sm:row-span-2 lg:col-span-7"
            fig="Fig. 2 — The eye"
            quote="…and the sky was held in it."
            pos="55% 40%"
          />
          <Tile
            img={IMG.wing}
            alt="A dark red wing membrane glowing in low sun between bronze finger bones, its free edge scalloped."
            className="lg:col-span-5"
            fig="Fig. 3 — The free edge"
            quote="not straight but toothed."
            pos="40% 50%"
            delay={80}
          />
          <Tile
            img={IMG.scales}
            alt="Macro of bronze flank scales with worn yellow sheen above overlapping cream belly plates."
            className="lg:col-span-5"
            fig="Fig. 4 — The lattice"
            quote="a dull, broken glitter, like an old coin."
            delay={160}
          />

          <Reveal className="relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-cream/10 bg-ink-2 p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/50">The palette, as written</div>
              <p className="mt-3 font-serif text-[22px] font-light leading-snug text-cream">
                Six colours. <span className="text-cream/45">Every one of them named in the text.</span>
              </p>
            </div>
            <ul className="grid grid-cols-3 gap-x-3 gap-y-4">
              {SWATCHES.map((s) => (
                <li key={s.name} className="group/sw">
                  <span
                    className="block h-8 w-full rounded-lg border border-cream/10 transition-transform duration-500 group-hover/sw:-translate-y-0.5"
                    style={{
                      background: `linear-gradient(135deg, rgba(255,255,255,.2), rgba(0,0,0,.28)), ${s.hex}`,
                    }}
                  />
                  <span className="mt-2 block text-[11px] leading-tight text-cream/80">{s.name}</span>
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.1em] text-cream/35">{s.hex}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Tile
            img={IMG.claws}
            alt="A bronze hind foot with dark curved claws sunk in gravel, dust lifting in golden light."
            className="lg:col-span-7"
            fig="Fig. 5 — The stance"
            quote="pushing the small stones aside."
            pos="60% 60%"
            delay={80}
          />
        </div>
      </div>
    </section>
  );
}
