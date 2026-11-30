import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "../utils/cn";
import { IMG } from "../assets/images";
import { CONTAINER, EyeMark } from "./ui";

const COLUMNS = [
  {
    title: "The piece",
    links: [
      { label: "Anatomy", href: "#anatomy" },
      { label: "The text", href: "#text" },
      { label: "Light", href: "#west" },
      { label: "Process", href: "#process" },
    ],
  },
  {
    title: "Collect",
    links: [
      { label: "Editions", href: "#editions" },
      { label: "Reserve", href: "#reserve" },
      { label: "Collectors", href: "#collectors" },
      { label: "Questions", href: "#faq" },
    ],
  },
  {
    title: "Foundry",
    links: [
      { label: "Visit on a pour day", href: "mailto:studio@tablelandfoundry.com?subject=Pour%20day%20visit" },
      { label: "Care guide", href: "#faq" },
      { label: "Press kit", href: "mailto:press@tablelandfoundry.com" },
      { label: "Contact", href: "mailto:studio@tablelandfoundry.com" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("error");
      return;
    }
    setState("done");
  };

  return (
    <footer id="footer" className="relative overflow-hidden border-t border-cream/10 bg-ink pt-20 lg:pt-28">
      <div className={CONTAINER}>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <EyeMark className="h-10 w-10 text-cream" />
              <span className="font-serif text-2xl tracking-tight text-cream">Tableland Foundry</span>
            </div>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-cream/55">
              A small bronze foundry at the edge of a dry wash. We cast slowly, from words, and finish everything to face
              west.
            </p>

            <form onSubmit={submit} noValidate className="mt-10 max-w-md">
              <label htmlFor="newsletter" className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-cream/55">
                Foundry Letters — one per pour
              </label>
              {state === "done" ? (
                <p className="mt-3 flex items-center gap-2 text-[14px] text-sheen">
                  <Check className="h-4 w-4" /> You’re on the list. The next letter arrives with Pour V.
                </p>
              ) : (
                <>
                  <div
                    className={cn(
                      "mt-3 flex items-center gap-2 rounded-full border bg-ink-2 p-1.5 pl-5 transition-colors focus-within:border-sheen",
                      state === "error" ? "border-[#e8845a]/70" : "border-cream/15"
                    )}
                  >
                    <input
                      id="newsletter"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (state === "error") setState("idle");
                      }}
                      placeholder="you@example.com"
                      aria-invalid={state === "error"}
                      className="min-w-0 flex-1 bg-transparent text-[14px] text-cream outline-none placeholder:text-cream/30"
                    />
                    <button type="submit" className="btn-bronze inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium">
                      Subscribe <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className={cn("mt-2 text-[12px]", state === "error" ? "text-[#e8845a]" : "text-cream/40")}>
                    {state === "error" ? "Please enter a valid email address." : "Pour dates and studio notes. Four letters a year, never more."}
                  </p>
                </>
              )}
            </form>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-cream/40">{c.title}</h3>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-[14px] text-cream/70 transition-colors hover:text-sheen">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="gild mt-20 select-none whitespace-nowrap px-4 pb-[0.08em] text-center font-serif text-[clamp(2.5rem,12.5vw,13rem)] font-light italic leading-[0.9] tracking-[-0.04em] opacity-90"
      >
        toward evening.
      </div>

      <div className={cn(CONTAINER, "mt-10 flex flex-col gap-4 border-t border-cream/10 py-8 text-[12px] text-cream/40 md:flex-row md:items-center md:justify-between")}>
        <p>© {new Date().getFullYear()} Tableland Foundry · Bestiary No. III. The eight paragraphs are reproduced in full with every cast.</p>
        <div className="flex gap-6">
          <a href="#faq" className="transition-colors hover:text-cream">Terms of reservation</a>
          <a href="#faq" className="transition-colors hover:text-cream">Privacy</a>
          <a href="#top" className="transition-colors hover:text-cream">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export function StickyCTA({ onReserve, remaining }: { onReserve: () => void; remaining: number }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reserve = document.getElementById("reserve");
    const footer = document.getElementById("footer");
    let hidden = { reserve: false, footer: false };
    const compute = () =>
      setShow(window.scrollY > window.innerHeight * 0.9 && !hidden.reserve && !hidden.footer);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.target === reserve) hidden = { ...hidden, reserve: en.isIntersecting };
          if (en.target === footer) hidden = { ...hidden, footer: en.isIntersecting };
        });
        compute();
      },
      { threshold: 0.02 }
    );
    if (reserve) io.observe(reserve);
    if (footer) io.observe(footer);
    window.addEventListener("scroll", compute, { passive: true });
    compute();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", compute);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition-[opacity,transform] duration-500 ease-out",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"
      )}
      aria-hidden={!show}
    >
      <div className="glass flex w-full max-w-lg items-center gap-3 rounded-full border border-cream/10 p-1.5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)]">
        <img src={IMG.maquette} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" />
        <div className="min-w-0 flex-1 leading-tight">
          <div className="truncate text-[13px] font-medium text-cream">
            <span className="hidden sm:inline">Bestiary No. III · </span>
            <span className="sm:hidden">No. III · </span>from $3,200
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 truncate text-[11.5px] text-cream/55">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
            {remaining} Maquettes left in Pour IV
          </div>
        </div>
        <button
          onClick={onReserve}
          tabIndex={show ? 0 : -1}
          className="btn-bronze inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-3 text-[13px] font-medium"
        >
          Reserve <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
