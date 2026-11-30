import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { cn } from "../utils/cn";
import { useScrolled } from "../lib/hooks";
import { CONTAINER, EyeMark } from "./ui";

const LINKS = [
  { href: "#anatomy", label: "Anatomy" },
  { href: "#text", label: "The Text" },
  { href: "#process", label: "Process" },
  { href: "#editions", label: "Editions" },
  { href: "#collectors", label: "Collectors" },
  { href: "#faq", label: "FAQ" },
];

export function Header({ onReserve, remaining }: { onReserve: () => void; remaining: number }) {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  const solid = scrolled || open;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement */}
      <div
        className={cn(
          "overflow-hidden bg-ink text-cream transition-[max-height,opacity] duration-500 ease-out",
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        )}
      >
        <div className={cn(CONTAINER, "flex h-10 items-center justify-center gap-3 text-[12px]")}>
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" />
          </span>
          <p className="truncate text-cream/75">
            <span className="font-medium text-cream">Pour IV is open</span>
            <span className="hidden sm:inline">
              {" "}— {remaining} of 300 Maquettes remain. Deposits refundable until the pour.
            </span>
            <span className="sm:hidden"> · {remaining} Maquettes left</span>
          </p>
          <button
            onClick={onReserve}
            className="group inline-flex shrink-0 items-center gap-1 font-medium text-sheen transition-colors hover:text-gold"
          >
            Reserve
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* Nav */}
      <nav
        aria-label="Primary"
        className={cn(
          "border-b transition-[background-color,border-color,color] duration-500",
          solid ? "glass border-cream/[0.07] text-cream" : "border-transparent text-cream desk:text-ink"
        )}
      >
        <div className={cn(CONTAINER, "flex h-16 items-center justify-between gap-6")}>
          <a href="#top" className="flex items-center gap-2.5" aria-label="Tableland Foundry — back to top">
            <EyeMark className="h-8 w-8 shrink-0" />
            <span className="leading-none">
              <span className="block font-serif text-[17px] tracking-tight">Tableland Foundry</span>
              <span
                className={cn(
                  "mt-1 block font-mono text-[9.5px] uppercase tracking-[0.3em]",
                  solid ? "text-cream/50" : "text-cream/55 desk:text-ink/55"
                )}
              >
                Bestiary No. III
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={cn(
                    "relative text-[13px] tracking-wide transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full",
                    solid ? "text-cream/70 hover:text-cream" : "text-cream/75 hover:text-cream desk:text-ink/70 desk:hover:text-ink"
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={onReserve}
              className="btn-bronze hidden items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium sm:inline-flex"
            >
              Reserve your cast
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-current/20 lg:hidden"
            >
              {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            "overflow-hidden transition-[max-height] duration-500 ease-out lg:hidden",
            open ? "max-h-[85vh]" : "max-h-0"
          )}
        >
          <ul className={cn(CONTAINER, "flex flex-col pb-8 pt-2")}>
            {LINKS.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-cream/10 py-4 font-serif text-2xl font-light"
                >
                  <span>
                    <span className="mr-4 font-mono text-[11px] text-sheen/70">{String(i + 1).padStart(2, "0")}</span>
                    {l.label}
                  </span>
                  <ArrowRight className="h-4 w-4 text-cream/40" />
                </a>
              </li>
            ))}
            <li className="pt-6">
              <button
                onClick={() => {
                  setOpen(false);
                  onReserve();
                }}
                className="btn-bronze w-full rounded-full py-4 text-sm font-medium"
              >
                Reserve your cast — from $3,200
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
