import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import * as THREE from 'three';
import { useLanguage } from '../context/LanguageContext';
import BusInterior3D from './three/BusInterior3D';
import ErrorBoundary3D from './three/ErrorBoundary3D';

const TOUR_KEYFRAMES = [
  { id: 'exterior', mode: 'exterior', from: { scale: 1.0, x: '-2%' }, to: { scale: 1.12, x: '2%' } },
  { id: 'front', mode: 'exterior', from: { scale: 1.28, x: '-14%' }, to: { scale: 1.5, x: '-20%' } },
  { id: 'cabin', mode: 'interior', shot: 'cabin' },
  { id: 'seats', mode: 'interior', shot: 'seats' },
  { id: 'driver', mode: 'interior', shot: 'driver' },
  { id: 'ceiling', mode: 'interior', shot: 'ceiling' },
];

const SCENE_DURATION_MS = 4000;

/**
 * Interactive 3D Coach Interior & Automatic Motion-Video Walkthrough.
 * Triggered by tapping the 3D bus (without dragging to rotate) or clicking "Inside & Motion Tour".
 */
export default function BusWalkthroughModal({
  open,
  coaches,
  coachIdx,
  onSelectCoach,
  onClose,
}) {
  const { t } = useLanguage();
  const [stepIdx, setStepIdx] = useState(2); // Start straight inside the 3D cabin seats!
  const [playing, setPlaying] = useState(true);
  const touchStartX = useRef(null);

  const coach = coaches[coachIdx] || coaches[0];
  const coachCopy = t.showroom.coaches[coachIdx] || t.showroom.coaches[0];
  const kf = TOUR_KEYFRAMES[stepIdx] || TOUR_KEYFRAMES[0];
  const stepCopy = t.showroom.tourSteps[stepIdx] || t.showroom.tourSteps[0];

  useEffect(() => {
    if (!open) return;
    setStepIdx(2);
    setPlaying(true);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('lightbox-open');

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight')
        setStepIdx((p) => (p + 1) % TOUR_KEYFRAMES.length);
      if (e.key === 'ArrowLeft')
        setStepIdx((p) => (p - 1 + TOUR_KEYFRAMES.length) % TOUR_KEYFRAMES.length);
      if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('lightbox-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !playing) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % TOUR_KEYFRAMES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(id);
  }, [open, playing]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 48) return;
    setPlaying(false);
    if (dx < 0) setStepIdx((p) => (p + 1) % TOUR_KEYFRAMES.length);
    else setStepIdx((p) => (p - 1 + TOUR_KEYFRAMES.length) % TOUR_KEYFRAMES.length);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="walkthrough-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${coachCopy.label} 3D interior & motion tour`}
          className="fixed inset-0 z-[95] flex flex-col bg-[#050608]/98 backdrop-blur-2xl"
        >
          {/* Top Bar: Bus Switcher + Close */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 sm:px-7 py-3.5">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {coaches.map((item, idx) => {
                const copy = t.showroom.coaches[idx];
                const active = idx === coachIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectCoach(idx);
                      setStepIdx(2);
                      setPlaying(true);
                    }}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#D9A441] text-[#07090C]'
                        : 'border border-white/15 bg-white/[0.04] text-[#F5F3EE]/85 hover:border-[#D9A441]/60'
                    }`}
                  >
                    {copy.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F5F3EE] hover:border-[#D9A441] hover:text-[#FFE4A1]"
              aria-label="Close interior tour"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Story Progress Bar */}
          <div className="grid grid-cols-6 gap-1.5 px-4 sm:px-7 pt-3">
            {TOUR_KEYFRAMES.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => {
                  setStepIdx(idx);
                  setPlaying(true);
                }}
                aria-label={t.showroom.tourSteps[idx].label}
                className="relative h-1.5 overflow-hidden rounded-full bg-white/15"
              >
                {idx < stepIdx && <span className="absolute inset-0 bg-[#D9A441]" />}
                {idx === stepIdx && (
                  <motion.span
                    key={`prog-${coach.id}-${stepIdx}-${playing}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: playing ? 1 : 0.45 }}
                    transition={{
                      duration: playing ? SCENE_DURATION_MS / 1000 : 0.25,
                      ease: 'linear',
                    }}
                    className="absolute inset-0 origin-left bg-gradient-to-r from-[#D9A441] to-[#FFE4A1]"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Main 3D Cabin / Motion Exterior Viewport */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex-1 overflow-hidden m-4 sm:m-6 rounded-3xl border border-white/10 bg-[#07090C]"
          >
            {kf.mode === 'interior' ? (
              <ErrorBoundary3D
                fallback={
                  <div className="flex h-full items-center justify-center p-6 text-center text-sm text-[#A5A5A5]">
                    3D interior preview unavailable on this device.
                  </div>
                }
              >
                <Canvas
                  dpr={[1, 1.5]}
                  camera={{ position: [0, 1.55, 5.1], fov: 56, near: 0.1, far: 30 }}
                  gl={{
                    antialias: true,
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.08,
                  }}
                  className="h-full w-full"
                >
                  <Suspense fallback={null}>
                    <BusInterior3D
                      edition={coach.id}
                      shot={kf.shot}
                      playing={playing}
                      onUserInteract={() => setPlaying(false)}
                    />
                  </Suspense>
                </Canvas>
              </ErrorBoundary3D>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${coach.id}-${kf.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(217,164,65,0.22),#07090C_76%)] p-6"
                >
                  <motion.img
                    src={coach.thumb}
                    alt={`${coachCopy.label} — ${stepCopy.title}`}
                    initial={{ scale: kf.from.scale, x: kf.from.x }}
                    animate={{
                      scale: playing ? kf.to.scale : kf.from.scale,
                      x: playing ? kf.to.x : kf.from.x,
                    }}
                    transition={{
                      duration: SCENE_DURATION_MS / 1000,
                      ease: 'linear',
                    }}
                    className="max-h-[78%] max-w-[90%] object-contain drop-shadow-[0_32px_50px_rgba(0,0,0,0.92)]"
                  />
                </motion.div>
              </AnimatePresence>
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050608]/95 via-[#050608]/50 to-transparent" />
            <div className="pointer-events-none absolute top-4 left-4 rounded-full border border-white/10 bg-[#07090C]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#FFE4A1] uppercase backdrop-blur-md">
              {t.showroom.interiorBadge}
            </div>

            <div className="pointer-events-none absolute inset-x-5 bottom-5 sm:max-w-xl">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase tabular-nums">
                0{stepIdx + 1} / 0{TOUR_KEYFRAMES.length} &middot; {stepCopy.label}
              </p>
              <h3 className="mt-0.5 font-display text-xl sm:text-3xl font-bold text-[#F5F3EE]">
                {stepCopy.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#A5A5A5]">
                {stepCopy.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((p) => (p - 1 + TOUR_KEYFRAMES.length) % TOUR_KEYFRAMES.length);
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#07090C]/70 text-[#F5F3EE] backdrop-blur-md hover:border-[#D9A441] hover:text-[#FFE4A1]"
              aria-label="Previous bus part"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((p) => (p + 1) % TOUR_KEYFRAMES.length);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#07090C]/70 text-[#F5F3EE] backdrop-blur-md hover:border-[#D9A441] hover:text-[#FFE4A1]"
              aria-label="Next bus part"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Part Selector + Play / Pause */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 sm:px-7 py-3.5 safe-pb">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
              {TOUR_KEYFRAMES.map((frame, idx) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => {
                    setStepIdx(idx);
                    setPlaying(true);
                  }}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition-all ${
                    idx === stepIdx
                      ? 'bg-[#D9A441] text-[#07090C] font-semibold'
                      : 'border border-white/12 bg-white/[0.04] text-[#A5A5A5] hover:text-[#F5F3EE]'
                  }`}
                >
                  {t.showroom.tourSteps[idx].label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full border border-[#D9A441]/55 bg-[#D9A441]/12 px-5 py-2 text-xs font-semibold tracking-[0.1em] uppercase text-[#FFE4A1] transition-colors hover:bg-[#D9A441] hover:text-[#07090C]"
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>{t.showroom.pauseTour}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>{t.showroom.playTour}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
