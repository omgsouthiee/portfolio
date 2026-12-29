import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { easeInOut, easeOut } from "../motion";

/** Original animated disclosure, informed by animated-primitive patterns without copying Animate UI. */
export function MotionDisclosure({ title, eyebrow, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const reducedMotion = useReducedMotion();
  const panelId = `disclosure-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div className="motion-disclosure">
      <button
        type="button"
        className="disclosure-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <span className="disclosure-title">{title}</span>
        </span>
        <motion.span
          className="disclosure-icon"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.28, ease: easeInOut }}
          aria-hidden="true"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            className="disclosure-panel"
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.38, ease: easeOut }}
          >
            <div className="disclosure-content">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Original React Bits-inspired orbital mark; no React Bits source is copied. */
export function OrbitMark({ children }) {
  return (
    <div className="orbit-mark">
      <svg className="orbit-lines" viewBox="0 0 420 420" aria-hidden="true">
        <circle cx="210" cy="210" r="156" />
        <circle cx="210" cy="210" r="112" />
        <path d="M54 210h312M210 54v312" />
        <circle className="orbit-satellite" cx="210" cy="54" r="5" />
      </svg>
      <div className="orbit-core">{children}</div>
    </div>
  );
}
