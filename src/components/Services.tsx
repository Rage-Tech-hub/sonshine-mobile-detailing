import { ArrowRight, Check } from "lucide-react";
import { MARKET_PRICE_NOTE, SERVICES } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Services() {
  return (
    <section id="services" className="relative border-y border-line bg-coal py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead
          eyebrow="What we do"
          title={
            <>
              Detailing done <span className="text-shine font-accent font-medium italic">the right way.</span>
            </>
          }
          // [VERIFIED: sonshinedetailingatl.com — pricing varies by vehicle type, condition, time required]
          sub="Every service is tailored to your vehicle. Pricing varies based on vehicle type, condition, time required, and how much you want done — so we quote custom and confirm it with you up front."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel transition-all duration-300 hover:-translate-y-2 hover:border-brand/60 hover:shadow-2xl hover:shadow-brand/10">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-display text-xs font-bold tracking-widest text-brand backdrop-blur">
                    {s.n}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-cream">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fog">{s.desc}</p>
                  <ul className="mt-4 space-y-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm font-medium text-cream/85">
                        <span className="grid h-4.5 w-4.5 place-items-center rounded-full bg-brand/15 p-0.5">
                          <Check className="h-3 w-3 text-brand" strokeWidth={3.5} />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand">Custom quote</span>
                    <a
                      href="#quote"
                      data-track={`service-click-${s.title}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-cream transition group-hover:text-brand"
                    >
                      Request a quote
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-fog">
            {MARKET_PRICE_NOTE}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
