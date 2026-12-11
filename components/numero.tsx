"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/** Numeral fijo que cambia con un fundido visible (como un dígito que se enciende). */
export function Numero({ valor, className = "" }: { valor: number | string; className?: string }) {
  const quieto = useReducedMotion();
  return (
    <span className={`relative inline-grid cifras ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={valor}
          className="col-start-1 row-start-1"
          initial={quieto ? false : { opacity: 0, filter: "blur(6px)", y: "0.18em" }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={quieto ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, filter: "blur(6px)", y: "-0.18em" }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        >
          {valor}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
