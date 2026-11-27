import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { BUSINESS } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

// Answers use only [VERIFIED] facts from sonshinedetailingatl.com / local.yahoo.com,
// plus labeled market context. Anything unknown is answered honestly, not invented.
const FAQS: { q: string; a: string }[] = [
  {
    q: "Do you really come to me?",
    a: "Yes. We're fully mobile — we detail at your home, office, or wherever your vehicle is parked across Metro Atlanta. You don't have to drive anywhere.",
  },
  {
    q: "How much will my detail cost?",
    a: "Every vehicle is different, so we price custom based on vehicle type, size, condition, and how much you want done — and we confirm it with you before any work starts. For context, full details across Atlanta typically run about $120–$400.",
  },
  {
    q: "How long does a detail take?",
    a: "It depends on your vehicle's size, condition, and the scope we agree on. We'll confirm the expected time when we confirm your quote.",
  },
  {
    q: "Do you work on weekends?",
    a: "Yes — we offer flexible weekday afternoons and very flexible weekend scheduling.",
  },
  {
    q: "What areas do you serve?",
    a: `Metro Atlanta and the surrounding suburbs. We're based in Suwanee, GA (${BUSINESS.street}). If you're not sure whether we cover you, just ask — call or text ${BUSINESS.phoneDisplay}.`,
  },
  {
    q: "Do I need to be home during the detail?",
    a: "No — just make the vehicle accessible to us. We'll text you when we arrive and when we're finished, so you can check the result.",
  },
  {
    q: "What should I include in my quote request?",
    a: "Your name, phone number, vehicle year/make/model, and anything we should know — pet hair, stains, odors, heavy dirt — plus which services you want. The form below takes about 30 seconds.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead
        eyebrow="Good questions"
        title={
          <>
            Everything you're <span className="text-shine font-accent font-medium italic">wondering.</span>
          </>
        }
      />

      <div className="mt-12 space-y-3">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={i * 0.05}>
              <div
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen ? "border-brand/50 bg-panel" : "border-line bg-panel/60 hover:border-brand/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-bold text-cream sm:text-lg">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${
                      isOpen ? "border-brand bg-brand text-ink" : "border-line text-brand"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-fog sm:text-base">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
