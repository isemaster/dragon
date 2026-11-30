import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, ChevronDown, Loader2, Lock } from "lucide-react";
import { cn } from "../utils/cn";
import { IMG } from "../assets/images";
import { COUNTRIES, EDITIONS, type Edition, type EditionId } from "../data/content";
import { pad } from "../lib/hooks";
import { CONTAINER, EditionBar, EyeMark, Reveal, SectionLabel } from "./ui";

type FormState = {
  name: string;
  email: string;
  country: string;
  phone: string;
  message: string;
  breath: boolean;
  plan: boolean;
  agree: boolean;
};
type Key = keyof FormState;

const EMPTY: FormState = {
  name: "",
  email: "",
  country: "",
  phone: "",
  message: "",
  breath: false,
  plan: false,
  agree: false,
};

const HOLD_MS = 48 * 3600 * 1000;

function validate(f: FormState) {
  const e: Partial<Record<Key, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!f.country) e.country = "Choose a delivery country.";
  if (!f.agree) e.agree = "Please confirm you’ve read the reservation terms.";
  return e;
}

const NEXT = [
  { when: "Today", what: "Your cast number is held for 48 hours. No card required." },
  { when: "Within 2 days", what: "A short call or email with the foundry to confirm patina, plinth and delivery." },
  { when: "Before the pour", what: "Pay your deposit — fully refundable until your cast enters the shell." },
  { when: "At sunset", what: "Your cast is photographed facing west, then crated and delivered." },
];

const inputCls = (bad?: string) =>
  cn(
    "w-full rounded-xl border bg-ink/60 px-4 py-3.5 text-[15px] text-cream outline-none transition-[border-color,box-shadow] placeholder:text-cream/30 focus:border-sheen focus:ring-4 focus:ring-sheen/10",
    bad ? "border-[#e8845a]/70" : "border-cream/12 hover:border-cream/25"
  );

function Field({
  label,
  htmlFor,
  error,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="flex items-baseline justify-between font-mono text-[10.5px] uppercase tracking-[0.18em] text-cream/55"
      >
        {label}
        {optional && <span className="font-sans text-[11px] normal-case tracking-normal text-cream/35">Optional</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${htmlFor}-err`} className="mt-1.5 text-[12px] text-[#e8845a]">
          {error}
        </p>
      )}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  name,
  children,
  error,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  name: string;
  children: ReactNode;
  error?: string;
}) {
  return (
    <div>
      <label className="group flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-err` : undefined}
        />
        <span
          className={cn(
            "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-sheen",
            checked ? "border-gold bg-gold text-ink" : error ? "border-[#e8845a]/80" : "border-cream/30 group-hover:border-cream/60"
          )}
        >
          {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
        </span>
        <span className="text-[13.5px] leading-relaxed text-cream/70">{children}</span>
      </label>
      {error && (
        <p id={`${name}-err`} className="ml-8 mt-1 text-[12px] text-[#e8845a]">
          {error}
        </p>
      )}
    </div>
  );
}

type Result = { cast: number; code: string; email: string; first: string; edition: Edition; at: number };

export function Reserve({
  edition,
  onEditionChange,
}: {
  edition: EditionId;
  onEditionChange: (id: EditionId) => void;
}) {
  const e = EDITIONS.find((x) => x.id === edition) ?? EDITIONS[0];
  const [form, setForm] = useState<FormState>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [result, setResult] = useState<Result | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const errors = validate(form);
  const err = (k: Key) => (touched[k] ? errors[k] : undefined);
  const set = <K extends Key>(k: K, v: FormState[K]) => setForm((f) => ({ ...f, [k]: v }));
  const blur = (k: Key) => setTouched((t) => ({ ...t, [k]: true }));

  useEffect(() => {
    if (status !== "success") return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [status]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const remaining = e.editionSize - e.reserved;
  const cast = e.reserved + 1;
  const isMonument = e.id === "monument";

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    setTouched({ name: true, email: true, country: true, agree: true });
    const bad = Object.keys(errors) as Key[];
    if (bad.length) {
      formRef.current?.querySelector<HTMLElement>(`[name="${bad[0]}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    timer.current = window.setTimeout(() => {
      const code = `TF-III-${e.id[0].toUpperCase()}${pad(cast, 3)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
      setResult({ cast, code, email: form.email.trim(), first: form.name.trim().split(/\s+/)[0], edition: e, at: Date.now() });
      setNow(Date.now());
      setStatus("success");
    }, 1400);
  };

  const reset = () => {
    setForm(EMPTY);
    setTouched({});
    setResult(null);
    setStatus("idle");
  };

  const left = result ? Math.max(0, HOLD_MS - (now - result.at)) : HOLD_MS;
  const hh = pad(Math.floor(left / 3600000));
  const mm = pad(Math.floor((left % 3600000) / 60000));
  const ss = pad(Math.floor((left % 60000) / 1000));

  return (
    <section id="reserve" className="relative overflow-hidden bg-ink py-24 lg:py-36">
      <img
        src={IMG.hero}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.13] blur-[2px]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />

      <div className={cn(CONTAINER, "relative grid gap-12 lg:grid-cols-12 lg:gap-14")}>
        {/* Summary */}
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel n="X">Reserve</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.4rem)] font-light leading-[1.02] tracking-[-0.02em] text-cream">
              Hold your <span className="gild italic">cast number.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15.5px] leading-relaxed text-cream/60">
              Nothing is charged today. We hold your number for 48 hours while we confirm the details with you by email.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <div className="card-sheen mt-10 overflow-hidden rounded-[24px] bg-ink-2">
              <div className="relative aspect-[16/10] overflow-hidden">
                {EDITIONS.map((x) => (
                  <img
                    key={x.id}
                    src={x.image}
                    alt=""
                    loading="lazy"
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
                      x.id === e.id ? "opacity-100" : "opacity-0"
                    )}
                    style={{ objectPosition: x.imagePos }}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/10 to-transparent" />
                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-sheen">
                      Bestiary No. III · {e.scale}
                    </div>
                    <div className="mt-1 font-serif text-3xl font-light text-cream">{e.name}</div>
                  </div>
                  <div className="text-right font-serif text-2xl font-light text-cream">{e.priceLabel}</div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.16em]">
                  <span className="text-cream/55">
                    {isMonument ? "Sites by consultation" : `Next: Cast No. ${pad(cast, 3)} / ${e.editionSize}`}
                  </span>
                  <span className={remaining <= 15 ? "text-[#e8845a]" : "text-sheen"}>{remaining} remain</span>
                </div>
                <EditionBar className="mt-2.5" reserved={e.reserved} total={e.editionSize} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <ol className="mt-10 space-y-5">
              {NEXT.map((n, i) => (
                <li key={n.when} className="flex gap-4">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-sheen/40 font-mono text-[10.5px] text-sheen">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-cream/50">{n.when}</span>
                    <span className="mt-0.5 block text-[14px] leading-relaxed text-cream/75">{n.what}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <Reveal delay={120}>
            <div className="card-sheen rounded-[28px] bg-ink-2/95 p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)] backdrop-blur sm:p-10">
              {status === "success" && result ? (
                <div className="py-6 text-center" role="status">
                  <EyeMark className="mx-auto h-16 w-16 text-sheen" />
                  <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.24em] text-sheen">Reservation received</div>
                  <h3 className="mx-auto mt-3 max-w-lg font-serif text-[clamp(1.9rem,3.4vw,2.6rem)] font-light leading-tight text-cream">
                    {result.edition.id === "monument"
                      ? `Thank you, ${result.first}. Your consultation is requested.`
                      : `${result.first}, Cast No. ${pad(result.cast, 3)} / ${result.edition.editionSize} is held in your name.`}
                  </h3>
                  <p className="mx-auto mt-4 max-w-md text-[14.5px] leading-relaxed text-cream/60">
                    We’ve sent the details to <span className="text-cream">{result.email}</span>. The foundry will be in
                    touch within two days — nothing is charged until you say so.
                  </p>
                  <div className="mx-auto mt-8 grid max-w-lg gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-cream/10 bg-ink/50 p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/45">Hold expires in</div>
                      <div className="mt-1 font-serif text-3xl font-light text-cream tabular-nums">
                        {hh}:{mm}:{ss}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-cream/10 bg-ink/50 p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/45">Reference</div>
                      <div className="mt-2 font-mono text-[15px] text-cream">{result.code}</div>
                    </div>
                  </div>
                  <button
                    onClick={reset}
                    className="mt-8 border-b border-sheen/40 pb-0.5 text-[13.5px] font-medium text-sheen transition-colors hover:border-sheen hover:text-gold"
                  >
                    Make another reservation
                  </button>
                </div>
              ) : (
                <form ref={formRef} noValidate onSubmit={submit} className="space-y-7">
                  <fieldset>
                    <legend className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-cream/55">Edition</legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {EDITIONS.map((x) => {
                        const on = x.id === e.id;
                        return (
                          <label
                            key={x.id}
                            className={cn(
                              "relative cursor-pointer rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sheen",
                              on ? "border-sheen/80 bg-sheen/[0.07]" : "border-cream/12 hover:border-cream/30"
                            )}
                          >
                            <input
                              type="radio"
                              name="edition"
                              value={x.id}
                              checked={on}
                              onChange={() => onEditionChange(x.id)}
                              className="sr-only"
                            />
                            <span className="flex items-center justify-between">
                              <span className="font-serif text-xl font-light text-cream">{x.name}</span>
                              <span
                                className={cn(
                                  "grid h-[18px] w-[18px] place-items-center rounded-full border",
                                  on ? "border-gold bg-gold" : "border-cream/40"
                                )}
                              >
                                {on && <span className="h-1.5 w-1.5 rounded-full bg-ink" />}
                              </span>
                            </span>
                            <span className="mt-1 block text-[12.5px] text-cream/65">{x.priceLabel}</span>
                            <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-cream/40">
                              {x.editionSize - x.reserved} of {x.editionSize} left
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" htmlFor="name" error={err("name")}>
                      <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={form.name}
                        onChange={(ev) => set("name", ev.target.value)}
                        onBlur={() => blur("name")}
                        placeholder="Inês Robalo"
                        aria-invalid={!!err("name")}
                        aria-describedby={err("name") ? "name-err" : undefined}
                        className={inputCls(err("name"))}
                      />
                    </Field>
                    <Field label="Email" htmlFor="email" error={err("email")}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(ev) => set("email", ev.target.value)}
                        onBlur={() => blur("email")}
                        placeholder="you@example.com"
                        aria-invalid={!!err("email")}
                        aria-describedby={err("email") ? "email-err" : undefined}
                        className={inputCls(err("email"))}
                      />
                    </Field>
                    <Field label="Delivery country" htmlFor="country" error={err("country")}>
                      <div className="relative">
                        <select
                          id="country"
                          name="country"
                          autoComplete="country-name"
                          value={form.country}
                          onChange={(ev) => set("country", ev.target.value)}
                          onBlur={() => blur("country")}
                          aria-invalid={!!err("country")}
                          aria-describedby={err("country") ? "country-err" : undefined}
                          className={cn(inputCls(err("country")), "appearance-none pr-10", !form.country && "text-cream/35")}
                        >
                          <option value="" disabled className="bg-ink text-cream/50">
                            Select a country
                          </option>
                          {COUNTRIES.map((c) => (
                            <option key={c} value={c} className="bg-ink text-cream">
                              {c}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/50" />
                      </div>
                    </Field>
                    <Field label="Phone" htmlFor="phone" optional>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(ev) => set("phone", ev.target.value)}
                        placeholder="For delivery scheduling"
                        className={inputCls()}
                      />
                    </Field>
                  </div>

                  {isMonument ? (
                    <Field label="Tell us about the site" htmlFor="message" optional>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        value={form.message}
                        onChange={(ev) => set("message", ev.target.value)}
                        placeholder="A courtyard, a wash, a horizon — orientation, access, anything that helps."
                        className={cn(inputCls(), "resize-none")}
                      />
                    </Field>
                  ) : (
                    <div className="space-y-3.5 rounded-2xl border border-cream/10 bg-ink/40 p-5">
                      {e.id === "studio" && (
                        <Toggle name="breath" checked={form.breath} onChange={(v) => set("breath", v)}>
                          Add the silent breath module <span className="text-cream/45">(+$1,200)</span> — a thin plume of
                          vapour from the nostrils, at a rhythm you choose.
                        </Toggle>
                      )}
                      <Toggle name="plan" checked={form.plan} onChange={(v) => set("plan", v)}>
                        Send me details of 12 interest-free monthly payments
                        {e.monthly ? <span className="text-cream/45"> (from ${e.monthly.toLocaleString("en-US")}/mo)</span> : null}.
                      </Toggle>
                    </div>
                  )}

                  <Toggle name="agree" checked={form.agree} onChange={(v) => set("agree", v)} error={err("agree")}>
                    I understand nothing is charged today, and that any deposit is fully refundable until my cast enters
                    the ceramic shell.
                  </Toggle>

                  <div>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="btn-bronze inline-flex w-full items-center justify-center gap-2.5 rounded-full py-[18px] text-[15px] font-medium disabled:cursor-wait disabled:opacity-80"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Holding your number…
                        </>
                      ) : isMonument ? (
                        <>
                          Request a private consultation <ArrowRight className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          Hold Cast No. {pad(cast, 3)} — {e.name} <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                    <p className="mt-4 flex items-center justify-center gap-2 text-center text-[12px] text-cream/45">
                      <Lock className="h-3.5 w-3.5" /> Used only for this reservation. No newsletters unless you ask.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
