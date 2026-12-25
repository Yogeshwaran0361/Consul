import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import GoldenSparkleText from './motion/GoldenSparkleText';
import TypewriterText from './motion/TypewriterText';

const SHOWROOM_COACHES = [
  {
    id: 'blue',
    src: '/images/showroom/coach-blue.webp',
    accent: '#3B82F6',
    ringGlow: 'rgba(59, 130, 246, 0.28)',
    alt: 'Royal blue and silver coach bus illustration',
  },
  {
    id: 'graphic',
    src: '/images/showroom/coach-graphic.webp',
    accent: '#E04868',
    ringGlow: 'rgba(224, 72, 104, 0.28)',
    alt: 'Colorful custom graphic coach bus illustration',
  },
  {
    id: 'maroon',
    src: '/images/showroom/coach-maroon.webp',
    accent: '#D9A441',
    ringGlow: 'rgba(217, 164, 65, 0.3)',
    alt: 'Maroon, cream and gold luxury coach bus illustration',
  },
];

const LIGHTING_PRESETS = [
  {
    id: 'signature',
    bg: 'radial-gradient(ellipse 70% 58% at 50% 48%, rgba(217,164,65,0.22), rgba(16,19,24,0.85) 58%, #07090C 100%)',
    floor: 'rgba(217,164,65,0.24)',
    ring: 'rgba(217,164,65,0.52)',
    filter: 'brightness(1.02) contrast(1.06) saturate(1.06)',
  },
  {
    id: 'studio',
    bg: 'radial-gradient(ellipse 75% 62% at 50% 42%, rgba(245,243,238,0.24), rgba(32,37,46,0.72) 55%, #0D1015 100%)',
    floor: 'rgba(245,243,238,0.18)',
    ring: 'rgba(245,243,238,0.34)',
    filter: 'brightness(1.1) contrast(1.03) saturate(1.0)',
  },
  {
    id: 'night',
    bg: 'radial-gradient(ellipse 65% 52% at 50% 55%, rgba(59,130,246,0.22), rgba(7,10,16,0.92) 60%, #040507 100%)',
    floor: 'rgba(59,130,246,0.2)',
    ring: 'rgba(217,164,65,0.38)',
    filter: 'brightness(0.88) contrast(1.12) saturate(1.12)',
  },
  {
    id: 'golden',
    bg: 'radial-gradient(ellipse 72% 58% at 55% 48%, rgba(255,196,92,0.28), rgba(28,20,10,0.88) 60%, #0B0805 100%)',
    floor: 'rgba(255,196,92,0.26)',
    ring: 'rgba(255,212,128,0.55)',
    filter: 'brightness(1.04) contrast(1.06) sepia(0.14) saturate(1.18)',
  },
];

const VIEW_PRESETS = [
  { id: 'threeQuarter', scale: 1, y: 0, rx: 0, ry: 0 },
  { id: 'closeup', scale: 1.18, y: 12, rx: 1, ry: -5 },
  { id: 'low', scale: 1.08, y: -14, rx: 7, ry: 3 },
  { id: 'wide', scale: 0.88, y: 6, rx: -2, ry: 0 },
];

/**
 * Interactive 3D-Perspective Bus Showroom featuring the 3 user-supplied
 * transparent coach cutouts (Royal Blue default, Custom Graphic, Maroon Gold).
 * Supports bus switching, swipe, 3D hover tilt, lighting moods, camera presets & fullscreen.
 */
export default function BusShowroom() {
  const { t } = useLanguage();
  const stageRef = useRef(null);
  const touchStartX = useRef(null);

  const [coachIdx, setCoachIdx] = useState(0);
  const [lightingId, setLightingId] = useState('signature');
  const [viewId, setViewId] = useState('threeQuarter');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeCoach = SHOWROOM_COACHES[coachIdx];
  const activeCoachCopy = t.showroom.coaches[coachIdx] || t.showroom.coaches[0];
  const activeLight =
    LIGHTING_PRESETS.find((l) => l.id === lightingId) || LIGHTING_PRESETS[0];
  const activeView =
    VIEW_PRESETS.find((v) => v.id === viewId) || VIEW_PRESETS[0];

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const goPrev = () =>
    setCoachIdx((p) => (p - 1 + SHOWROOM_COACHES.length) % SHOWROOM_COACHES.length);
  const goNext = () => setCoachIdx((p) => (p + 1) % SHOWROOM_COACHES.length);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 11 });
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 42) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  const handleReset = () => {
    setViewId('threeQuarter');
    setLightingId('signature');
    setTilt({ rx: 0, ry: 0 });
  };

  const toggleFullscreen = () => {
    if (!stageRef.current) return;
    if (!document.fullscreenElement) {
      stageRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <section
      id="showroom-3d"
      className="relative overflow-x-clip bg-[#07090C] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/35 to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              <Compass className="h-3.5 w-3.5" />
              <span>{t.showroom.eyebrow}</span>
            </p>
            <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.06] text-[clamp(2rem,4.4vw,3.7rem)] text-[#F5F3EE]">
              {t.showroom.heading}{' '}
              <GoldenSparkleText
                text={t.showroom.headingGold}
                mode="entrance"
                className="inline-block"
              />
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-[15px] text-[#A5A5A5]">
              <TypewriterText
                mode="scrub"
                text={t.showroom.subtitle}
                hideCursorOnDone
              />
            </p>
          </div>

          {/* Quick Prev / Next Bus Arrows */}
          <div className="flex items-center gap-2.5 self-start lg:self-end">
            <button
              type="button"
              onClick={goPrev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101318] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
              aria-label={t.showroom.prevBus}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2 text-xs font-semibold text-[#F5F3EE] tabular-nums">
              0{coachIdx + 1} / 0{SHOWROOM_COACHES.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101318] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
              aria-label={t.showroom.nextBus}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Showroom Stage */}
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mt-8 sm:mt-10 overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#07090C] shadow-[0_32px_90px_rgba(0,0,0,0.78)] select-none"
        >
          {/* Lighting Backdrop */}
          <div
            className="relative flex min-h-[340px] h-[50vh] sm:h-[60vh] max-h-[620px] w-full items-center justify-center overflow-hidden px-4 sm:px-10 py-10 transition-all duration-700"
            style={{ background: activeLight.bg, perspective: '1250px' }}
          >
            {/* Dynamic Color Glow Behind Bus */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-all duration-700"
              style={{
                background: `radial-gradient(ellipse 46% 38% at 50% 56%, ${activeCoach.ringGlow}, transparent 72%)`,
              }}
            />

            {/* Reflective Showroom Floor & Concentric Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[-16%] left-1/2 h-[46%] w-[94%] -translate-x-1/2 rounded-[100%] border transition-all duration-700"
              style={{
                borderColor: activeLight.ring,
                background: `radial-gradient(ellipse at center, ${activeLight.floor}, transparent 70%)`,
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[-8%] left-1/2 h-[30%] w-[68%] -translate-x-1/2 rounded-[100%] border border-white/[0.08]"
            />

            {/* Top Overlay Badge + Controls */}
            <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-start justify-between gap-3">
              <div className="rounded-2xl border border-white/10 bg-[#07090C]/70 px-4 py-2.5 backdrop-blur-md">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
                  {activeCoachCopy.sub}
                </p>
                <p className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#F5F3EE]">
                  {activeCoachCopy.label}
                </p>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#07090C]/70 text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
                  aria-label={t.showroom.resetCamera}
                  title={t.showroom.resetCamera}
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#07090C]/70 text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Side Prev / Next Overlay Arrows */}
            <button
              type="button"
              onClick={goPrev}
              className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#07090C]/60 text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
              aria-label={t.showroom.prevBus}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#07090C]/60 text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
              aria-label={t.showroom.nextBus}
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* 3D Perspective Bus Cutout + Floor Reflection */}
            <div
              className="relative z-10 flex w-full max-w-[820px] flex-col items-center justify-center transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(0, ${activeView.y}px, 0) scale(${activeView.scale}) rotateX(${
                  tilt.rx + activeView.rx
                }deg) rotateY(${tilt.ry + activeView.ry}deg)`,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCoach.id}
                  initial={{ opacity: 0, x: 42, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -42, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex w-full flex-col items-center"
                >
                  <img
                    src={activeCoach.src}
                    alt={activeCoach.alt}
                    draggable={false}
                    style={{ filter: activeLight.filter }}
                    className="w-full max-h-[38vh] sm:max-h-[45vh] object-contain drop-shadow-[0_26px_42px_rgba(0,0,0,0.85)] transition-[filter] duration-500"
                  />
                  {/* Subtle Inverted Floor Reflection */}
                  <img
                    src={activeCoach.src}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="pointer-events-none -mt-3 hidden sm:block w-[86%] max-h-[12vh] object-contain object-top opacity-[0.14] scale-y-[-0.42] blur-[2px]"
                    style={{
                      maskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,0.85), transparent)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,0.85), transparent)',
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Note */}
            <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 z-20 flex items-center justify-between gap-3">
              <span className="rounded-full border border-white/[0.08] bg-[#07090C]/70 px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-[#A5A5A5] uppercase backdrop-blur-md">
                {t.showroom.conceptualNote}
              </span>
              <span className="hidden sm:inline text-[10px] font-medium tracking-[0.14em] text-[#A5A5A5]/80 uppercase">
                {t.showroom.dragHint}
              </span>
            </div>
          </div>

          {/* Controls Bar: Bus Switcher + Views + Lighting */}
          <div className="border-t border-white/[0.08] bg-[#101318]/95 px-4 sm:px-6 py-4 space-y-4">
            {/* Prominent 3-Bus Switcher Cards */}
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#D9A441] uppercase mb-2.5">
                {t.showroom.switchLabel}
              </p>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                {SHOWROOM_COACHES.map((coach, idx) => {
                  const copy = t.showroom.coaches[idx];
                  const active = idx === coachIdx;
                  return (
                    <button
                      key={coach.id}
                      type="button"
                      onClick={() => setCoachIdx(idx)}
                      aria-pressed={active}
                      className={`group flex flex-col sm:flex-row items-center gap-2 sm:gap-3.5 rounded-2xl border p-2 sm:p-3 text-center sm:text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] ${
                        active
                          ? 'border-[#D9A441] bg-[#D9A441]/12 shadow-[0_8px_28px_rgba(217,164,65,0.2)]'
                          : 'border-white/10 bg-[#07090C]/55 hover:border-white/25 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex h-12 sm:h-14 w-full sm:w-24 shrink-0 items-center justify-center rounded-xl bg-[#07090C]/70 p-1">
                        <img
                          src={coach.src}
                          alt={copy.label}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`truncate font-display text-xs sm:text-sm font-bold ${
                            active ? 'text-[#FFE4A1]' : 'text-[#F5F3EE]'
                          }`}
                        >
                          {copy.label}
                        </p>
                        <p className="hidden sm:block truncate text-[11px] text-[#A5A5A5]">
                          {copy.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Camera Views & Lighting Row */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between border-t border-white/[0.06] pt-3.5">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
                <span className="shrink-0 text-[10px] font-semibold tracking-[0.18em] text-[#A5A5A5] uppercase mr-1">
                  {t.showroom.viewLabel}
                </span>
                {VIEW_PRESETS.map((v) => {
                  const active = viewId === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setViewId(v.id)}
                      className={`shrink-0 min-h-[38px] rounded-full px-3.5 text-xs font-medium transition-all ${
                        active
                          ? 'bg-[#D9A441] text-[#07090C] font-semibold'
                          : 'border border-white/12 bg-white/[0.03] text-[#F5F3EE]/85 hover:border-[#D9A441]/55'
                      }`}
                    >
                      {t.showroom.views[v.id]}
                    </button>
                  );
                })}
              </div>

              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
                <span className="shrink-0 text-[10px] font-semibold tracking-[0.18em] text-[#A5A5A5] uppercase mr-1">
                  {t.showroom.lightingLabel}
                </span>
                {LIGHTING_PRESETS.map((lp) => {
                  const active = lightingId === lp.id;
                  return (
                    <button
                      key={lp.id}
                      type="button"
                      onClick={() => setLightingId(lp.id)}
                      className={`shrink-0 min-h-[38px] rounded-full px-3.5 text-xs font-medium transition-all ${
                        active
                          ? 'border border-[#D9A441] bg-[#D9A441]/18 text-[#FFE4A1]'
                          : 'border border-white/12 bg-white/[0.03] text-[#A5A5A5] hover:text-[#F5F3EE]'
                      }`}
                    >
                      {t.showroom.lighting[lp.id]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
