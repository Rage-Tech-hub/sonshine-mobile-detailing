import { BUSINESS } from "../data";

export default function Logo({ className = "h-12" }: { className?: string }) {
  // Real logo [VERIFIED: sonshinedetailingatl.com/images/son-shine-logo.png]
  return (
    <a href="#top" className="flex items-center" aria-label="Son Shine Detailing — back to top">
      <img
        src={BUSINESS.logo}
        alt={BUSINESS.logoAlt}
        className={`${className} w-auto object-contain`}
      />
    </a>
  );
}
