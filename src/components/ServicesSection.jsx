import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { getWhatsAppUrl } from '../config/business';
import { SERVICES } from '../data/buses';
import { useLanguage } from '../context/LanguageContext';
import AnimatedHeading from './motion/AnimatedHeading';
import TypewriterText from './motion/TypewriterText';
import { WhatsAppIcon } from './Icons';

export default function ServicesSection() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="services"
      className="relative overflow-x-clip bg-[#07090C] py-20 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/30 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              {t.services.eyebrow}
            </p>
            <AnimatedHeading className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.0] text-[clamp(2rem,4.4vw,3.5rem)] text-[#F5F3EE]">
              {t.services.heading}{' '}
              <span className="text-gold-gradient">{t.services.headingGold}</span>
            </AnimatedHeading>
          </div>
          <p className="max-w-sm text-[15px] text-[#A5A5A5]">
            <TypewriterText
              mode="scrub"
              text={t.services.subtitle}
              hideCursorOnDone
            />
          </p>
        </div>

        {/* Clean Editorial Accordion — Zero Cluttered Side Photo Boxes */}
        <div className="mt-12 border-t border-white/[0.12]">
          {SERVICES.map((service, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={service.number}
                className="relative border-b border-white/[0.12]"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-[-1px] left-0 h-[1.5px] bg-gradient-to-r from-[#D9A441] via-[#FFE4A1] to-transparent transition-all duration-500 ${
                    isOpen ? 'w-full' : 'w-0'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="group flex min-h-[76px] w-full items-center gap-4 sm:gap-8 py-6 sm:py-7 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] rounded-sm"
                >
                  <span
                    className={`font-display text-lg sm:text-2xl font-bold tabular-nums transition-colors duration-300 ${
                      isOpen
                        ? 'text-[#FFE4A1]'
                        : 'text-white/30 group-hover:text-[#D9A441]'
                    }`}
                  >
                    {service.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={`font-display text-xl sm:text-[1.75rem] font-semibold tracking-tight transition-colors duration-300 ${
                        isOpen
                          ? 'text-[#F5F3EE]'
                          : 'text-[#F5F3EE]/85 group-hover:text-[#F5F3EE]'
                      }`}
                    >
                      {t.services.items[idx]?.title || service.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-[15px] text-[#A5A5A5] line-clamp-2">
                      {t.services.items[idx]?.summary || service.summary}
                    </p>
                  </div>

                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'border-[#D9A441] bg-[#D9A441] text-[#07090C] rotate-45'
                        : 'border-white/15 text-[#F5F3EE] group-hover:border-[#D9A441]/60 group-hover:text-[#D9A441]'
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
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pl-9 sm:pl-16 pb-7 pr-2 space-y-5">
                        <p className="max-w-2xl text-[15px] leading-relaxed text-[#F5F3EE]/85">
                          <TypewriterText
                            mode="auto"
                            text={t.services.items[idx]?.details || service.details}
                            speed={28}
                            startDelay={80}
                          />
                        </p>
                        <a
                          href={getWhatsAppUrl(service.ctaMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D9A441]/50 bg-[#D9A441]/10 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#FFE4A1] transition-all duration-300 hover:bg-[#D9A441] hover:text-[#07090C]"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          <span>{t.services.cta}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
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
