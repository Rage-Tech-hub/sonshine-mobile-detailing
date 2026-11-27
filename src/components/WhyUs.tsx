import { Check, Sparkles } from "lucide-react";
import { BUSINESS, WHY_US } from "../data";
import Reveal from "./Reveal";

export default function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden border-y border-line bg-coal py-24 sm:py-32">
      <div
        aria-hidden
        className="animate-pulse-glow absolute -left-32 bottom-0 h-[22rem] w-[22rem] rounded-full bg-brand/10 blur-[120px]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        {/* visual side */}
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-line shadow-2xl shadow-black/50">
            <img
              src="/images/mobile.jpg"
              alt="Son Shine technician washing a sports car in a customer's driveway — mobile detailing at home"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            {/* [VERIFIED tagline: sonshinedetailingatl.com — "Precision · Protection · Perfection"] */}
            <p className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-ink/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-brand-soft backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-brand" /> Precision · Protection · Perfection
            </p>
          </div>
          <div className="animate-float absolute -bottom-8 -right-3 hidden w-44 overflow-hidden rounded-2xl border-4 border-coal shadow-2xl sm:block lg:-right-8">
            <img
              src="/images/honda-steering-before-after.jpg"
              alt="Honda cockpit before and after interior detailing — real job photo"
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
          </div>
        </Reveal>

        {/* copy side */}
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-brand-soft">
              <span className="text-brand">✦</span> Why Son Shine
            </p>
            {/* [VERIFIED heading: sonshinedetailingatl.com "Care You Can See & Feel."] */}
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-cream sm:text-5xl">
              Care you can <span className="text-shine font-accent font-medium italic">see &amp; feel.</span>
            </h2>
            {/* [VERIFIED: sonshinedetailingatl.com] */}
            <p className="mt-4 max-w-xl text-base leading-relaxed text-fog sm:text-lg">
              We do not rush through a checklist. Each vehicle gets a thoughtful process designed
              around its current condition and the result you want.
            </p>
          </Reveal>

          <ul className="mt-8 space-y-3.5">
            {WHY_US.map((w, i) => (
              <Reveal key={w} delay={0.08 * i}>
                <li className="flex items-start gap-3 rounded-2xl border border-line bg-panel/80 px-5 py-4 transition hover:border-brand/40">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand">
                    <Check className="h-3.5 w-3.5 text-ink" strokeWidth={3.5} />
                  </span>
                  <span className="text-sm font-semibold leading-relaxed text-cream/90 sm:text-base">{w}</span>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#quote"
                data-track="quote-click"
                className="btn-primary"
              >
                Get your quote
              </a>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fog">
                {BUSINESS.area} · Based in {BUSINESS.city}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
