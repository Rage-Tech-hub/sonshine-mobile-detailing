import { useState } from "react";
import type { FormEvent } from "react";
import { Check, Mail, MessageSquareText, Phone, Send } from "lucide-react";
import { BUSINESS } from "../data";
import Reveal from "./Reveal";

type Form = { name: string; phone: string; vehicle: string; service: string };

const SERVICE_OPTIONS = [
  "Full detail — inside + out",
  "Interior detailing",
  "Exterior hand wash",
  "Wheel & tire care",
  "Not sure — help me choose",
];

const STEPS = [
  { n: "1", t: "Send your details", d: "30-second form — or call/text us directly." },
  { n: "2", t: "We confirm scope & price", d: "By text or email, before any work starts." },
  { n: "3", t: "We come to you & shine", d: "Home, office — anywhere in Metro Atlanta." },
];

export default function QuoteSection() {
  const [form, setForm] = useState<Form>({ name: "", phone: "", vehicle: "", service: SERVICE_OPTIONS[0] });
  const [sent, setSent] = useState(false);

  // Handoff matches their current funnel [VERIFIED: sonshinedetailingatl.com — form "prepared as a
  // text on phones or an email on computers"]: sms: on mobile, mailto: on desktop.
  const isMobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const rawMessage = `Hi Son Shine Detailing! I'd like a custom quote.\nName: ${form.name}\nPhone: ${form.phone}\nVehicle: ${form.vehicle}\nService: ${form.service}\nPlease text me back the scope & price.`;
  const encoded = encodeURIComponent(rawMessage);
  const smsUrl = `sms:${BUSINESS.smsNumber}?&body=${encoded}`;
  const mailUrl = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    `Quote request — ${form.vehicle || "my vehicle"}`
  )}&body=${encoded}`;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.vehicle.trim()) return;
    setSent(true);
    // Fire the native handoff after the confirmation panel renders.
    window.setTimeout(() => {
      window.location.href = isMobile ? smsUrl : mailUrl;
    }, 350);
  };

  const inputCls =
    "w-full rounded-xl border border-line bg-ink/70 px-4 py-3.5 text-sm font-medium text-cream placeholder:text-fog/60 outline-none transition focus:border-brand/70 focus:ring-2 focus:ring-brand/20";

  return (
    <section id="quote" className="relative overflow-hidden border-t border-line bg-coal py-24 sm:py-32">
      <div
        aria-hidden
        className="animate-pulse-glow absolute -top-32 left-1/2 h-[24rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand/10 blur-[130px]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-2">
        {/* left: pitch + steps */}
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-brand-soft">
              <span className="text-brand">✦</span> Book your detail
            </p>
            {/* [VERIFIED heading: sonshinedetailingatl.com "Tell Us About Your Vehicle."] */}
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-cream sm:text-5xl">
              Tell us about <span className="text-shine font-accent font-medium italic">your vehicle.</span>
            </h2>
            {/* [VERIFIED: sonshinedetailingatl.com booking copy] */}
            <p className="mt-4 max-w-lg text-base leading-relaxed text-fog sm:text-lg">
              Send a few details and we'll follow up to confirm scope, price, and availability — by text
              on phones or by email on computers. Nothing happens until you approve the quote.
            </p>
          </Reveal>

          <ol className="mt-9 space-y-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={0.1 * i}>
                <li className="flex items-start gap-4 rounded-2xl border border-line bg-panel/80 p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand font-display text-sm font-bold text-ink">
                    {s.n}
                  </span>
                  <div>
                    <p className="font-display text-base font-bold text-cream">{s.t}</p>
                    <p className="mt-0.5 text-sm text-fog">{s.d}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {/* [VERIFIED: sonshinedetailingatl.com availability chips] */}
              <span className="rounded-full border border-brand/25 bg-brand/5 px-4 py-1.5 text-xs font-bold text-brand-soft">
                {BUSINESS.scheduling.split("·")[0].trim()}
              </span>
              <span className="rounded-full border border-brand/25 bg-brand/5 px-4 py-1.5 text-xs font-bold text-brand-soft">
                {BUSINESS.scheduling.split("·")[1].trim()}
              </span>
            </div>
            <a
              href={BUSINESS.phoneHref}
              data-track="call-click"
              className="mt-7 inline-flex items-center gap-2.5 rounded-2xl border border-line bg-panel px-5 py-4 transition hover:border-brand/50"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/15">
                <Phone className="h-5 w-5 text-brand" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-fog">Rather talk it through?</span>
                <span className="block font-display text-lg font-bold text-cream">
                  Call / text {BUSINESS.phoneDisplay}
                </span>
              </span>
            </a>
          </Reveal>
        </div>

        {/* right: form card */}
        <Reveal delay={0.15}>
          <div className="glass rounded-3xl p-6 shadow-2xl shadow-black/50 sm:p-8">
            {sent ? (
              <div className="flex flex-col items-center py-8 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-brand/15">
                  <Check className="h-8 w-8 text-brand" strokeWidth={3} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-cream">Your request is ready!</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-fog">
                  {/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)
                    ? "We've opened a text message to us in your SMS app — just hit send."
                    : "We've opened your email app with everything filled in — just hit send."}{" "}
                  Prefer another way? Use the buttons below.
                </p>
                <div className="mt-6 flex w-full flex-col gap-2.5">
                  <a
                    href={smsUrl}
                    data-track="sms-submit"
                    className="btn-primary w-full"
                  >
                    <MessageSquareText className="h-4 w-4" /> Text us: {BUSINESS.phoneDisplay}
                  </a>
                  <a
                    href={mailUrl}
                    data-track="email-submit"
                    className="btn-ghost w-full"
                  >
                    <Mail className="h-4 w-4" /> Email: {BUSINESS.email}
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    data-track="call-click"
                    className="btn-ghost w-full"
                  >
                    <Phone className="h-4 w-4" /> Call {BUSINESS.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 text-xs font-bold uppercase tracking-wider text-fog underline-offset-4 hover:text-brand hover:underline"
                >
                  Edit my details
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-cream">Free custom quote</h3>
                  <span className="rounded-full bg-brand/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand">
                    No obligation
                  </span>
                </div>
                <div>
                  <label htmlFor="q-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-fog">
                    Your name
                  </label>
                  <input
                    id="q-name"
                    required
                    autoComplete="name"
                    placeholder="Jordan Smith"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="q-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-fog">
                    Phone number
                  </label>
                  <input
                    id="q-phone"
                    required
                    type="tel"
                    autoComplete="tel"
                    placeholder="(470) 555-0123"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="q-vehicle" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-fog">
                    Vehicle — year / make / model
                  </label>
                  <input
                    id="q-vehicle"
                    required
                    placeholder="2022 Toyota Camry"
                    value={form.vehicle}
                    onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="q-service" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-fog">
                    What do you want done?
                  </label>
                  <select
                    id="q-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={inputCls}
                  >
                    {SERVICE_OPTIONS.map((o) => (
                      <option key={o} value={o} className="bg-ink">
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  data-track="form-submit"
                  className="btn-primary btn-lg group mt-2 w-full"
                >
                  Send my quote request
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <p className="text-center text-[11px] leading-relaxed text-fog">
                  On a phone we'll open a text to {BUSINESS.phoneDisplay}. On a computer, your email to{" "}
                  {BUSINESS.email}. We reply with scope &amp; price — nothing is booked until you say go.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
