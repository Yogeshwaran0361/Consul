import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import AnimatedHeading from './motion/AnimatedHeading';
import TypewriterText from './motion/TypewriterText';

export default function FaqSection() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="faq"
      className="relative overflow-x-clip bg-[#F5F1E8] text-[#111418] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9A6E1C] uppercase">
            {t.faq.eyebrow}
          </p>
          <AnimatedHeading className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.02] text-[clamp(1.9rem,4.2vw,3.3rem)] text-[#111418]">
            {t.faq.heading}{' '}
            <span className="text-[#9A6E1C]">{t.faq.headingGold}</span>
          </AnimatedHeading>
        </div>

        <div className="mt-12 border-t border-[#111418]/15">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="border-b border-[#111418]/15"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="group flex min-h-[68px] w-full items-center justify-between gap-5 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6E1C] rounded-sm"
                >
                  <span className="font-display text-base sm:text-xl font-semibold text-[#111418]">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'border-[#111418] bg-[#111418] text-[#FFE4A1] rotate-45'
                        : 'border-[#111418]/25 text-[#111418] group-hover:border-[#9A6E1C] group-hover:text-[#9A6E1C]'
                    }`}
                    aria-hidden="true"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[#454A54]">
                        <TypewriterText
                          mode="auto"
                          tone="ivory"
                          text={item.a}
                          speed={26}
                          startDelay={60}
                        />
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
