import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "../data";
import Logo from "./Logo";

// Nav labels mirror the site's own menu [VERIFIED: sonshinedetailingatl.com]
const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#our-work" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "glass py-2.5 shadow-lg shadow-black/50" : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo className="h-11 sm:h-12" />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-cream/80 transition hover:text-brand-soft"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <a
            href={BUSINESS.phoneHref}
            data-track="call-click"
            className="btn-ghost hidden !min-h-0 px-4 py-2 text-xs md:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {BUSINESS.phoneDisplay}
          </a>
          <a href="#quote" data-track="quote-click" className="btn-primary hidden sm:inline-flex">
            Request a Quote
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-cream lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden lg:hidden"
            aria-label="Mobile"
          >
            <div className="mx-4 mb-3 flex flex-col gap-1 rounded-2xl border border-line bg-coal/95 p-3 backdrop-blur">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-cream/90 transition hover:bg-brand/10 hover:text-brand-soft"
                >
                  {l.label}
                </a>
              ))}
              <a href="#quote" onClick={() => setOpen(false)} className="btn-primary mt-1">
                Request a Quote
              </a>
              <a
                href={BUSINESS.phoneHref}
                data-track="call-click"
                onClick={() => setOpen(false)}
                className="btn-ghost mt-1"
              >
                <Phone className="h-4 w-4" /> Call / Text {BUSINESS.phoneDisplay}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* scroll progress bar — brand gradient [VERIFIED: #27b6ff→#0077c6] */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-brand-sky via-brand to-brand-deep"
        style={{ scaleX: progress }}
      />
    </header>
  );
}
