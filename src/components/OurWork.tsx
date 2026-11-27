import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { motion } from "framer-motion";
import { MoveVertical } from "lucide-react";
import { OUR_WORK_GALLERY, OUR_WORK_SLIDER } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/**
 * Draggable before/after reveal built from the business's REAL composite photo
 * (vertical split: "Before" on top, "After" on bottom — labels baked into the image).
 * The base layer shows the whole composite; a second copy of the same image,
 * anchored to the bottom edge and clipped by the divider, reveals the "after" half.
 */
function CompareSlider() {
  const [pos, setPos] = useState(50); // divider position, % from top
  const [h, setH] = useState(0); // container height in px (for the anchored copy)
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setH(el.clientHeight));
    ro.observe(el);
    setH(el.clientHeight);
    return () => ro.disconnect();
  }, []);

  const update = (e: PointerEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const p = ((e.clientY - rect.top) / rect.height) * 100;
    setPos(Math.min(97, Math.max(3, p)));
  };

  return (
    <div
      ref={ref}
      onPointerDown={update}
      onPointerMove={(e) => {
        if (e.buttons === 1) update(e);
      }}
      className="relative aspect-[4/5] w-full max-w-md cursor-ns-resize touch-none select-none overflow-hidden rounded-3xl border border-line shadow-2xl shadow-black/60 sm:aspect-[3/4] sm:max-w-lg lg:max-w-xl"
      role="slider"
      aria-label="Before and after comparison — drag up or down"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
    >
      {/* base layer: full composite (before on top, after on bottom) */}
      <img
        src={OUR_WORK_SLIDER.img}
        alt={OUR_WORK_SLIDER.alt}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* top layer: same image anchored to bottom, clipped from the top by the divider */}
      <div
        className="absolute inset-x-0 bottom-0 overflow-hidden"
        style={{ height: `${100 - pos}%` }}
      >
        <img
          src={OUR_WORK_SLIDER.img}
          alt=""
          aria-hidden
          draggable={false}
          className="absolute bottom-0 left-0 object-cover"
          style={{ height: h > 0 ? h : "100%", width: "100%" }}
        />
      </div>

      {/* divider + handle */}
      <div
        className="absolute inset-x-0 h-[2px] bg-brand-soft shadow-[0_0_18px_rgba(93,194,255,0.9)]"
        style={{ top: `${pos}%` }}
      />
      <motion.div
        className="absolute left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ink bg-brand-soft text-ink shadow-xl"
        style={{ top: `${pos}%` }}
      >
        <MoveVertical className="h-6 w-6" />
      </motion.div>
    </div>
  );
}

export default function OurWork() {
  return (
    <section id="our-work" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead
        eyebrow="Our work"
        title={
          <>
            Real cars. <span className="text-shine">Real shine.</span>
          </>
        }
        sub="Drag the handle on our Corvette job photo to reveal the after — then scroll the gallery. Every photo below is from our own work page."
      />

      <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="flex justify-center lg:justify-start">
          <CompareSlider />
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {OUR_WORK_GALLERY.map((g, i) => (
            <Reveal key={g.img} delay={(i % 2) * 0.08} className={i === 0 ? "col-span-2" : ""}>
              <figure className="group relative overflow-hidden rounded-2xl border border-line">
                <img
                  src={g.img}
                  alt={g.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                />
                <figcaption className="absolute bottom-2.5 left-2.5 rounded-full bg-ink/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-soft backdrop-blur">
                  {g.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.15}>
        <p className="mt-8 text-center text-xs text-fog">{OUR_WORK_SLIDER.caption}</p>
      </Reveal>
    </section>
  );
}
