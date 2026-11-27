import { ArrowDown, Check, Quote } from "lucide-react";
import { PAINS } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function PainPoints() {
  return (
    <section id="pain" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead
        eyebrow="Sound familiar?"
        title={
          <>
            The complaints we hear — <span className="text-shine font-accent font-medium italic">and how we answer them.</span>
          </>
        }
        sub="We read the public reviews of Atlanta mobile detailers before writing a word of this page. These are the three things drivers complain about most — and exactly what we do differently."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {PAINS.map((p, i) => (
          <Reveal key={p.pain} delay={i * 0.12}>
            <article className="group flex h-full flex-col rounded-3xl border border-line bg-panel p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10">
              <Quote className="h-7 w-7 text-brand/70" />
              <h3 className="mt-4 font-display text-xl font-bold text-cream">{p.pain}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fog">{p.detail}</p>
              <div className="my-5 flex justify-center">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-brand/30 bg-brand/10">
                  <ArrowDown className="h-4 w-4 text-brand" />
                </span>
              </div>
              <p className="mt-auto flex items-start gap-2.5 rounded-2xl bg-brand/5 p-4 text-sm font-medium leading-relaxed text-cream/90 ring-1 ring-brand/15">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand">
                  <Check className="h-3 w-3 text-ink" strokeWidth={3.5} />
                </span>
                {p.fix}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
