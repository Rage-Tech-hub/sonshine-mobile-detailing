import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "../data";

export default function StickyBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 520));

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 110, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 110, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.7rem,env(safe-area-inset-bottom))] sm:hidden"
        >
          <div className="glass flex items-center gap-2 rounded-2xl p-2 shadow-2xl shadow-black/60">
            <a
              href={BUSINESS.phoneHref}
              data-track="sticky-call-click"
              className="btn-primary flex-1 !min-h-0 !py-3 !text-xs"
            >
              <Phone className="h-4 w-4" /> Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href="#quote"
              data-track="sticky-quote-click"
              className="btn-ghost flex-1 !min-h-0 !py-3 !text-xs"
            >
              Free Quote <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
