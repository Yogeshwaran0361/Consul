import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
} from 'lucide-react';
import { CAMERA_VIEWS, LIGHTING_MODES } from './three/sceneConfig';
import { useAdaptive3D } from './three/PerformanceAdaptiveScene';
import SceneFallback from './three/SceneFallback';
import BusWalkthroughModal from './BusWalkthroughModal';
import GoldenSparkleText from './motion/GoldenSparkleText';
import TypewriterText from './motion/TypewriterText';
import { useLanguage } from '../context/LanguageContext';

const Bus3DScene = lazy(() => import('./three/Bus3DScene'));

const SHOWROOM_COACHES = [
  {
    id: 'blue',
    thumb: '/images/showroom/coach-blue.webp',
    liveryUrl: '/models/textures/livery-blue.jpg',
  },
  {
    id: 'emerald',
    thumb: '/images/showroom/coach-emerald.webp',
    liveryUrl: '/models/textures/livery-emerald.jpg',
  },
  {
    id: 'maroon',
    thumb: '/images/showroom/coach-maroon.webp',
    liveryUrl: '/models/textures/livery-maroon.jpg',
  },
];

/**
 * Interactive 360° Real-Time 3D Bus Showroom (Three.js + OrbitControls).
 * Skins the real 360° draggable coach GLB with all 3 user-supplied liveries
 * (Royal Blue default, Custom Graphic, Maroon Gold), playing a smooth 360°
 * animated 3D spin transition whenever the user switches buses!
 */
export default function BusShowroom() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  const { webgl, isMobile, inView } = useAdaptive3D(sectionRef);

  const [coachIdx, setCoachIdx] = useState(0);
  const [spinKey, setSpinKey] = useState(0);
  const [viewId, setViewId] = useState('threeQuarter');
  const [presetActive, setPresetActive] = useState(true);
  const [lightingMode, setLightingMode] = useState('signature');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  const activeCoach = SHOWROOM_COACHES[coachIdx];
  const activeCoachCopy = t.showroom.coaches[coachIdx] || t.showroom.coaches[0];
  const activeView =
    CAMERA_VIEWS.find((v) => v.id === viewId) || CAMERA_VIEWS[0];

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const switchToCoach = (nextIdx) => {
    if (nextIdx === coachIdx) return;
    setCoachIdx(nextIdx);
    setSpinKey((k) => k + 1);
  };

  const goPrev = () =>
    switchToCoach(
      (coachIdx - 1 + SHOWROOM_COACHES.length) % SHOWROOM_COACHES.length
    );

  const goNext = () =>
    switchToCoach((coachIdx + 1) % SHOWROOM_COACHES.length);

  const selectView = (id) => {
    setViewId(id);
    setPresetActive(true);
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
      ref={sectionRef}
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

        {/* Real 360° 3D Canvas Stage */}
        <div
          ref={stageRef}
          className="relative mt-8 sm:mt-10 overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#07090C] shadow-[0_32px_90px_rgba(0,0,0,0.78)]"
        >
          <div className="relative h-[54vh] min-h-[360px] max-h-[650px] w-full sm:h-[62vh]">
            {webgl ? (
              <Suspense
                fallback={
                  <SceneFallback label={t.showroom.fallbackLoading} />
                }
              >
                <Bus3DScene
                  mode="interactive"
                  lightingMode={lightingMode}
                  liveryUrl={activeCoach.liveryUrl}
                  spinKey={spinKey}
                  cameraPos={activeView.pos}
                  cameraTarget={activeView.target}
                  presetActive={presetActive}
                  onUserInteract={() => setPresetActive(false)}
                  onBusTap={() => setTourOpen(true)}
                  isMobile={isMobile}
                  inView={inView}
                />
              </Suspense>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#07090C] p-6">
                <img
                  src={activeCoach.thumb}
                  alt={activeCoachCopy.label}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            )}

            {/* Overlay Label + Reset / Fullscreen */}
            <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-start justify-between gap-3">
              <div className="rounded-2xl border border-white/10 bg-[#07090C]/70 px-4 py-2.5 backdrop-blur-md">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
                  {t.showroom.interactiveMode}
                </p>
                <p className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#F5F3EE]">
                  {activeCoachCopy.label}
                </p>
                <p className="mt-0.5 hidden sm:block text-[11px] text-[#A5A5A5]">
                  {t.showroom.dragHint}
                </p>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectView('threeQuarter')}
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

            <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-white/[0.08] bg-[#07090C]/70 px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-[#A5A5A5] uppercase backdrop-blur-md">
                {t.showroom.tapHint}
              </span>
              <button
                type="button"
                onClick={() => setTourOpen(true)}
                className="pointer-events-auto inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[#D9A441] px-4 py-1.5 text-[11px] font-bold tracking-[0.1em] uppercase text-[#07090C] shadow-[0_8px_24px_rgba(217,164,65,0.4)] transition-colors hover:bg-[#FFE4A1]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{t.showroom.openTourBtn}</span>
              </button>
            </div>
          </div>

          {/* Controls Bar: 3-Bus Switcher + Views + Lighting */}
          <div className="border-t border-white/[0.08] bg-[#101318]/95 px-4 sm:px-6 py-4 space-y-4">
            {/* Switch Buses */}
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
                      onClick={() => switchToCoach(idx)}
                      aria-pressed={active}
                      className={`group flex flex-col sm:flex-row items-center gap-2 sm:gap-3.5 rounded-2xl border p-2 sm:p-3 text-center sm:text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] ${
                        active
                          ? 'border-[#D9A441] bg-[#D9A441]/12 shadow-[0_8px_28px_rgba(217,164,65,0.2)]'
                          : 'border-white/10 bg-[#07090C]/55 hover:border-white/25 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex h-12 sm:h-14 w-full sm:w-24 shrink-0 items-center justify-center rounded-xl bg-[#07090C]/70 p-1">
                        <img
                          src={coach.thumb}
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
                {CAMERA_VIEWS.map((v) => {
                  const active = viewId === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => selectView(v.id)}
                      className={`shrink-0 min-h-[38px] rounded-full px-3.5 text-xs font-medium transition-all ${
                        active
                          ? 'bg-[#D9A441] text-[#07090C] font-semibold'
                          : 'border border-white/12 bg-white/[0.03] text-[#F5F3EE]/85 hover:border-[#D9A441]/55'
                      }`}
                    >
                      {t.showroom.views[v.id] || v.label}
                    </button>
                  );
                })}
              </div>

              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
                <span className="shrink-0 text-[10px] font-semibold tracking-[0.18em] text-[#A5A5A5] uppercase mr-1">
                  {t.showroom.lightingLabel}
                </span>
                {Object.values(LIGHTING_MODES).map((lm) => {
                  const active = lightingMode === lm.id;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => setLightingMode(lm.id)}
                      className={`shrink-0 min-h-[38px] rounded-full px-3.5 text-xs font-medium transition-all ${
                        active
                          ? 'border border-[#D9A441] bg-[#D9A441]/18 text-[#FFE4A1]'
                          : 'border border-white/12 bg-white/[0.03] text-[#A5A5A5] hover:text-[#F5F3EE]'
                      }`}
                    >
                      {t.showroom.lighting[lm.id] || lm.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 3D Cabin Interior & Automatic Motion-Video Walkthrough */}
      <BusWalkthroughModal
        open={tourOpen}
        coaches={SHOWROOM_COACHES}
        coachIdx={coachIdx}
        onSelectCoach={switchToCoach}
        onClose={() => setTourOpen(false)}
      />
    </section>
  );
}
