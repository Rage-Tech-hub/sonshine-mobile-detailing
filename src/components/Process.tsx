import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead
        eyebrow="Our process"
        title={
          <>
            More than <span className="text-shine font-accent font-medium italic">a quick wash.</span>
          </>
        }
      />

      <div ref={ref} className="relative mt-16">
        {/* progress track */}
        <div className="absolute left-0 right-0 top-7 hidden h-[2px] rounded bg-line md:block">
          <motion.div
            className="h-full w-full origin-left rounded bg-gradient-to-r from-brand-soft to-brand"
            style={{ scaleX }}
          />
        </div>

        <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
          {PROCESS.map((s, i) => (
            <li key={s.n} className="relative list-none">
              <Reveal delay={i * 0.15} className="h-full">
                <div className="group relative flex h-full flex-col rounded-3xl border border-line bg-panel p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10">
                  <span className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-sky to-brand font-display text-lg font-bold text-ink shadow-lg shadow-brand/25">
                    {s.n}
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-cream">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fog">{s.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      {/* [VERIFIED: sonshinedetailingatl.com — booking flow] */}
      <Reveal delay={0.2}>
        <p className="mx-auto mt-14 max-w-2xl rounded-2xl border border-brand/20 bg-brand/5 p-6 text-center text-sm leading-relaxed text-cream/85">
          <span className="font-bold text-brand-soft">Then it's simple:</span> send us your vehicle's
          details, we confirm the scope &amp; price by text or email, and we come to you — home, office,
          wherever the car is parked.
        </p>
      </Reveal>
    </section>
  );
}
