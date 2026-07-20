"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-lg border border-jet/10 bg-paper p-5 shadow-lg sm:left-6 sm:right-auto sm:bottom-6"
          role="region"
          aria-label="Cookie consent"
        >
          <p className="text-sm leading-relaxed text-graphite">
            We use cookies to improve your experience — quietly, like everything else we do.
          </p>
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setVisible(false)}
              className="h-10 bg-jet px-6 text-[11px] font-medium uppercase tracking-[0.15em] text-paper transition-colors hover:bg-graphite"
            >
              Accept
            </button>
            <button
              onClick={() => setVisible(false)}
              className="h-10 border border-jet/20 px-6 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors hover:border-jet"
            >
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
