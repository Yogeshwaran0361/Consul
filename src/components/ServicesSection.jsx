import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Plus } from 'lucide-react';
import { getWhatsAppUrl } from '../config/business';
import { SERVICES } from '../data/buses';
import { WhatsAppIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const [expandedIdx, setExpandedIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-row', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-list',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activePreviewIdx = hoveredIdx !== null ? hoveredIdx : expandedIdx;
  const activePreview =
    activePreviewIdx !== null ? SERVICES[activePreviewIdx] : SERVICES[0];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#0B0E13] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/25 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              Our Services
            </p>
            <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.02] text-[clamp(2rem,4.2vw,3.6rem)] text-[#F5F3EE]">
              Focused Bus Consultancy,{' '}
              <span className="text-gold-gradient">End To End.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#9CA3AF]">
            Select any service below to view how we assist owners and buyers
            through direct, transparent consultation.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Interactive Numbered List */}
          <div className="services-list lg:col-span-8 border-t border-white/[0.1]">
            {SERVICES.map((service, idx) => {
              const isOpen = expandedIdx === idx;
              return (
                <div
                  key={service.number}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="service-row group relative border-b border-white/[0.1] transition-colors duration-300"
                >
                  {/* Animated gold bottom border on hover / open */}
                  <span
                    className={`pointer-events-none absolute bottom-[-1px] left-0 h-[1.5px] bg-gradient-to-r from-[#D9A441] to-[#F5E2B3] transition-all duration-500 ease-out ${
                      isOpen ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    onClick={() => setExpandedIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start gap-4 sm:gap-8 py-7 sm:py-9 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] rounded-sm"
                  >
                    <span
                      className={`font-display text-2xl sm:text-4xl font-bold tabular-nums transition-colors duration-300 ${
                        isOpen
                          ? 'text-[#D9A441]'
                          : 'text-white/20 group-hover:text-[#D9A441]/80'
                      }`}
                    >
                      {service.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3
                        className={`font-display text-xl sm:text-3xl font-semibold tracking-tight transition-colors duration-300 ${
                          isOpen
                            ? 'text-[#F5F3EE]'
                            : 'text-[#F5F3EE]/88 group-hover:text-[#F5F3EE]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm sm:text-base text-[#9CA3AF]">
                        {service.summary}
                      </p>
                    </div>

                    <div
                      className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'border-[#D9A441] bg-[#D9A441] text-[#080A0D] rotate-45'
                          : 'border-white/15 bg-white/[0.02] text-[#F5F3EE] group-hover:border-[#D9A441]/60 group-hover:text-[#D9A441]'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-11 sm:pl-[4.75rem] pb-8 pr-4 flex flex-col gap-5">
                          <div className="lg:hidden overflow-hidden rounded-2xl border border-white/10 bg-[#080A0D]">
                            <img
                              src={service.previewImage}
                              alt={`${service.previewTitle} handover reference`}
                              loading="lazy"
                              className="aspect-[16/11] w-full object-cover object-top"
                            />
                          </div>
                          <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[#F5F3EE]/80">
                            {service.details}
                          </p>
                          <div>
                            <a
                              href={getWhatsAppUrl(service.ctaMessage)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2.5 rounded-full border border-[#D9A441]/45 bg-[#D9A441]/10 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5E2B3] transition-all duration-300 hover:bg-[#D9A441] hover:text-[#080A0D]"
                            >
                              <WhatsAppIcon className="h-3.5 w-3.5" />
                              <span>Discuss on WhatsApp</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Sticky Editorial Preview Frame (Desktop) */}
          <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#11151B] shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
              <div className="relative aspect-[4/4.4] overflow-hidden bg-[#080A0D]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePreview.number}
                    src={activePreview.previewImage}
                    alt={`${activePreview.previewTitle} handover preview`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080A0D] via-[#080A0D]/55 to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
                    Service {activePreview.number}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#F5F3EE]">
                    {activePreview.title}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-3.5 text-xs text-[#9CA3AF]">
                <span>Real Handover Reference</span>
                <span className="font-medium text-[#F5F3EE]">
                  {activePreview.previewTitle}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
