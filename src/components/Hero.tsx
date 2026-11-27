import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, ChevronDown, MapPin, Phone } from "lucide-react";
import { BUSINESS, HERO_IMG } from "../data";

// Trust chips — [VERIFIED: sonshinedetailingatl.com hero + local.yahoo.com listing]
const CHIPS = [
  "We come to you",
  "Every detail matters",
  "Scope & price confirmed up front",
  "Weekday & weekend",
];

export default function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 160]);
  const glowY = useTransform(scrollY, [0, 700], [0, -90]);
  const contentY = useTransform(scrollY, [0, 650], [0, 90]);
  const contentOpacity = useTransform(scrollY, [0, 520], [1, 0]);

  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden">
      {/* Parallax background — real hero image + the site's own overlay gradient
          [VERIFIED CSS: linear-gradient(90deg,#020508fa 0%,#030609e8 34%,#03060933 72%), url(/images/hero.png)] */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src={HERO_IMG}
          alt="Black Audi sedan beaded with foam in blue studio light — Son Shine Detailing hero"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#020508fa_0%,#030609e8_34%,#03060933_72%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink" />
        <div className="vignette absolute inset-0" />
      </motion.div>

      {/* animated blue glow */}
      <motion.div
        aria-hidden
        className="animate-pulse-glow absolute -top-24 right-[-8%] h-[26rem] w-[26rem] rounded-full bg-brand/20 blur-[130px]"
        style={{ y: glowY }}
      />

      <motion.div
        className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-32 pt-36 sm:px-6 sm:pt-40"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* [VERIFIED: sonshinedetailingatl.com hero badge — "✦ Precision · Protection · Perfection"] */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          <span className="text-brand">✦</span> Precision · Protection · Perfection
        </motion.p>

        {/* [VERIFIED headline: sonshinedetailingatl.com "Bring Back the Showroom Shine." —
            accent word styled like the site's h1 em (outline + glow)] */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-4xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-cream sm:text-7xl lg:text-[5.2rem]"
        >
          Bring back the
          <br />
          <span className="text-shine">showroom shine.</span>
        </motion.h1>

        {/* [VERIFIED: sonshinedetailingatl.com hero copy] */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg"
        >
          Detailed care for every surface, inside and out. We bring a meticulous, professional
          finish directly to you across Metro Atlanta — and we confirm scope &amp; price{" "}
          <em>before</em> we start. No rushed washes, no surprise charges.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a href="#quote" data-track="quote-click" className="btn-primary btn-lg group">
            Request a custom quote
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a href={BUSINESS.phoneHref} data-track="call-click" className="btn-ghost btn-lg">
            <Phone className="h-5 w-5" />
            {BUSINESS.phoneDisplay}
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5"
        >
          {CHIPS.map((c) => (
            <li key={c} className="flex items-center gap-2 text-sm font-semibold text-cream/85">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand/15">
                <Check className="h-3 w-3 text-brand-soft" strokeWidth={3.5} />
              </span>
              {c}
            </li>
          ))}
        </motion.ul>

        {/* [VERIFIED: local.yahoo.com — based in Suwanee, listed open 24 hours all 7 days] */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-fog"
        >
          <MapPin className="h-3.5 w-3.5 text-brand" />
          Based in Suwanee, GA · Serving Metro Atlanta · Listed open 24/7
        </motion.p>
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#pain"
        aria-label="Scroll to next section"
        className="animate-bounce-soft absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-brand/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <ChevronDown className="h-7 w-7" />
      </motion.a>
    </section>
  );
}
