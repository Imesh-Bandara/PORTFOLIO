import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 750);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090909]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              IMESH<span className="text-[#C5A46D]">.</span>
            </div>
            <div className="mt-3 flex items-center justify-center gap-2">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="block h-px w-24 origin-left bg-gradient-to-r from-transparent via-[#C5A46D] to-[#E2C99C]"
              />
            </div>
            <p className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.3em] text-[#A1A1AA]">
              Portfolio · 2026
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
