import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  align?: "left" | "center";
};

export default function SectionHead({ eyebrow, title, sub, align = "center" }: Props) {
  const center = align === "center";
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p
        className={`inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-brand-soft ${
          center ? "" : ""
        }`}
      >
        <span className="text-brand">✦</span> {eyebrow}
      </p>
      <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-cream sm:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-4 text-base leading-relaxed text-fog sm:text-lg">{sub}</p>}
    </Reveal>
  );
}
