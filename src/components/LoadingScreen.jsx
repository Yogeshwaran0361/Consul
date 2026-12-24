import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS } from '../config/business';
import { BusSilhouette } from './Icons';

export default function LoadingScreen({ onDone }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) {
      onDone?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 1050);

    return () => window.clearTimeout(timer);
  }, [visible, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.68, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07090C]"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-5 px-6">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-[#D9A441]"
            >
              <BusSilhouette className="w-20 h-10" />
            </motion.div>

            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.45em' }}
                animate={{ opacity: 1, letterSpacing: '0.28em' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-xl sm:text-2xl font-bold text-[#F5F3EE] uppercase"
              >
                {BUSINESS.shortName}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.78 }}
                transition={{ delay: 0.18, duration: 0.45 }}
                className="mt-1 text-[10px] tracking-[0.42em] text-[#D9A441] uppercase"
              >
                {BUSINESS.subtitle}
              </motion.p>
            </div>

            <div className="mt-2 h-[1px] w-48 overflow-hidden bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-gradient-to-r from-[#B88024] via-[#D9A441] to-[#FFE4A1]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
