import { BUSINESS } from "../data";

// [VERIFIED: sonshinedetailingatl.com — services + "we come to you" + "across Metro Atlanta"
// + pricing line "Only pay for what you need"]
// Suburb names: [INFERRED] from "Metro Atlanta" service area — owner to adjust.
const ITEMS = [
  "We come to you",
  "Interior detailing",
  "Exterior hand wash",
  "Wheel & tire care",
  "Never a rushed wash",
  "Only pay for what you need",
  ...BUSINESS.areaList,
];

export default function Marquee() {
  return (
    <div className="relative z-20 -my-3 -rotate-1 overflow-hidden border-y-2 border-ink bg-brand-sky py-3.5 shadow-lg shadow-brand/20">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
            {ITEMS.map((t) => (
              <span
                key={`${half}-${t}`}
                className="flex items-center whitespace-nowrap font-display text-sm font-extrabold uppercase tracking-[0.22em] text-ink"
              >
                <span className="px-5">{t}</span>
                <span className="text-ink/45">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
