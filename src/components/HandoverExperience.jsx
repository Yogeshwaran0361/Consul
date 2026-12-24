import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { HANDOVER_EXPERIENCE_BUSES } from '../data/buses';
import { useLanguage } from '../context/LanguageContext';
import AnimatedHeading from './motion/AnimatedHeading';
import TypewriterText from './motion/TypewriterText';

export default function HandoverExperience({ onOpenBus }) {
  const { t } = useLanguage();
  const stageRef = useRef(null);
  const touchStartX = useRef(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [rotation, setRotation] = useState({ rx: 0, ry: 0 });
  const [paused, setPaused] = useState(false);

  const bus = HANDOVER_EXPERIENCE_BUSES[selectedIdx];

  // Auto-rotate every 2.5s when user isn't hovering/interacting
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || paused) return;

    const id = window.setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % HANDOVER_EXPERIENCE_BUSES.length);
    }, 2500);

    return () => window.clearInterval(id);
  }, [paused]);

  const goNext = () => {
    setSelectedIdx((prev) => (prev + 1) % HANDOVER_EXPERIENCE_BUSES.length);
  };

  const goPrev = () => {
    setSelectedIdx(
      (prev) =>
        (prev - 1 + HANDOVER_EXPERIENCE_BUSES.length) %
        HANDOVER_EXPERIENCE_BUSES.length
    );
  };

  const handleMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    // Gentle subtle photographic depth — never distorts faces
    setRotation({ rx: -ny * 5.5, ry: nx * 7 });
  };

  const handleTouchStart = (e) => {
    setPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(dx) > 42) {
        if (dx < 0) goNext();
        else goPrev();
      }
      touchStartX.current = null;
    }
    window.setTimeout(() => setPaused(false), 1800);
  };

  return (
    <section
      aria-label="The Handover Experience"
      className="relative overflow-x-clip bg-[#101318] py-20 sm:py-28 lg:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setRotation({ rx: 0, ry: 0 });
      }}
    >
      {/* Subtle Ambient Photo Wash */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={bus.id}
            src={bus.images[0].thumb}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.14 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
            className="h-full w-full object-cover blur-3xl scale-110"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090C] via-[#101318]/80 to-[#07090C]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              {t.handover.eyebrow}
            </p>
            <AnimatedHeading className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.05] text-[clamp(2rem,4.4vw,3.6rem)] text-[#F5F3EE]">
              {t.handover.heading}{' '}
              <span className="text-gold-gradient">{t.handover.headingGold}</span>
            </AnimatedHeading>
          </div>
          <p className="max-w-sm text-[15px] text-[#A5A5A5]">
            <TypewriterText
              mode="scrub"
              text={t.handover.subtitle}
              hideCursorOnDone
            />
          </p>
        </div>

        {/* Main Spotlight Stage */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 flex flex-col items-center">
            <div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              style={{ perspective: '1200px' }}
              className="relative w-full max-w-[540px] touch-pan-y"
            >
              {/* Layered Shadow Backplate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 -z-10 rounded-3xl bg-[#07090C]/70 blur-2xl"
                style={{
                  transform: `translate3d(${rotation.ry * -1.4}px, ${14 + rotation.rx}px, -24px)`,
                }}
              />

              <div
                className="relative overflow-hidden rounded-3xl bg-[#07090C] shadow-[0_32px_90px_rgba(0,0,0,0.72)] transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${rotation.rx}deg) rotateY(${rotation.ry}deg)`,
                }}
              >
                <button
                  type="button"
                  onClick={() => onOpenBus?.(bus, HANDOVER_EXPERIENCE_BUSES)}
                  data-cursor-label="VIEW"
                  className="group relative block w-full aspect-[4/4.25] overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                  aria-label={`Open ${bus.title} full screen`}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={bus.id}
                      src={bus.images[0].src}
                      alt={bus.images[0].alt}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover object-top"
                    />
                  </AnimatePresence>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090C]/92 via-[#07090C]/35 to-transparent" />

                  <span className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#07090C]/65 text-[#F5F3EE] backdrop-blur-md transition-colors group-hover:text-[#FFE4A1]">
                    <Expand className="h-4 w-4" />
                  </span>

                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
                        {t.categories[bus.category] || bus.category}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-[#F5F3EE]">
                        {bus.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-medium text-[#F5F3EE]/80 tabular-nums">
                      0{selectedIdx + 1} / 0{HANDOVER_EXPERIENCE_BUSES.length}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Editorial Details + Compact Thumbnail Rail */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#FFE4A1] uppercase">
                {t.storyLabels[bus.storyLabel] || bus.storyLabel}
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F5F3EE]">
                {bus.title}
              </h3>
              <p className="mt-3 max-w-md text-[15px] sm:text-base leading-relaxed text-[#A5A5A5]">
                <TypewriterText
                  mode="auto"
                  text={t.busDescriptions[bus.id] || bus.description}
                  speed={34}
                  startDelay={100}
                />
              </p>
              {bus.registration && (
                <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-[#F5F3EE]/80 uppercase tabular-nums">
                  {t.handover.regPrefix} {bus.registration}
                </p>
              )}
            </div>

            {/* Compact Thumbnail Navigation */}
            <div>
              <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
                {HANDOVER_EXPERIENCE_BUSES.map((item, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setPaused(true);
                        setSelectedIdx(idx);
                      }}
                      className={`relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] ${
                        active
                          ? 'ring-2 ring-[#D9A441] opacity-100 scale-100'
                          : 'opacity-45 hover:opacity-80 scale-95'
                      }`}
                      aria-label={`View ${item.title}`}
                      aria-current={active}
                    >
                      <img
                        src={item.images[0].thumb}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    goPrev();
                  }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
                  aria-label={t.handover.prev}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    goNext();
                  }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
                  aria-label={t.handover.next}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
