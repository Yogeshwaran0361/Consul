import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import {
  CAMERA_CHAPTERS,
  CAMERA_VIEWS,
  LIGHTING_MODES,
  PAINT_FINISHES,
} from './three/sceneConfig';
import { useAdaptive3D } from './three/PerformanceAdaptiveScene';
import SceneFallback from './three/SceneFallback';
import GoldenSparkleText from './motion/GoldenSparkleText';
import TypewriterText from './motion/TypewriterText';
import { useLanguage } from '../context/LanguageContext';

const Bus3DScene = lazy(() => import('./three/Bus3DScene'));

gsap.registerPlugin(ScrollTrigger);

/**
 * THE 3D BUS EXPERIENCE
 * - Desktop: 6-chapter scroll-controlled camera path + toggleable interactive 360° orbit showroom.
 * - Mobile: Clean touch-drag interactive 3D showroom without long forced pinned scroll.
 * - Includes 4 studio lighting presets, 4 camera views, conceptual paint customization & fullscreen.
 */
export default function BusShowroom() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const scrollProgressRef = useRef(0);

  const { webgl, isMobile, reducedMotion, inView } = useAdaptive3D(sectionRef);

  const [interactionMode, setInteractionMode] = useState('scroll'); // 'scroll' | 'interactive'
  const [chapterIdx, setChapterIdx] = useState(0);
  const [viewId, setViewId] = useState('threeQuarter');
  const [presetActive, setPresetActive] = useState(true);
  const [lightingMode, setLightingMode] = useState('signature');
  const [paintTint, setPaintTint] = useState(PAINT_FINISHES[0].tint);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeChapter = CAMERA_CHAPTERS[chapterIdx];
  const activeView =
    CAMERA_VIEWS.find((v) => v.id === viewId) || CAMERA_VIEWS[0];

  // Desktop-only scroll chapter selector driving pure ref (zero per-frame React lag)
  useEffect(() => {
    if (isMobile || reducedMotion || interactionMode !== 'scroll') return;
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 65%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const nextIdx = Math.min(
            CAMERA_CHAPTERS.length - 1,
            Math.floor(self.progress * CAMERA_CHAPTERS.length)
          );
          setChapterIdx((prev) => (prev === nextIdx ? prev : nextIdx));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile, reducedMotion, interactionMode]);

  // Listen to native fullscreen exit
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!stageRef.current) return;
    if (!document.fullscreenElement) {
      stageRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const selectChapter = (idx) => {
    setChapterIdx(idx);
    scrollProgressRef.current = idx / (CAMERA_CHAPTERS.length - 1);
    setLightingMode(CAMERA_CHAPTERS[idx].lighting);
    setInteractionMode('scroll');
  };

  const selectView = (id) => {
    setInteractionMode('interactive');
    setViewId(id);
    setPresetActive(true);
  };

  const effectiveSceneMode =
    isMobile || reducedMotion ? 'interactive' : interactionMode;

  const effectiveLighting =
    effectiveSceneMode === 'scroll'
      ? activeChapter.lighting
      : lightingMode;

  const effectiveRoadSpeed =
    effectiveSceneMode === 'scroll' ? activeChapter.roadSpeed : 0;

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

          {/* Mode Toggle (Desktop) */}
          {!isMobile && !reducedMotion && (
            <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101318] p-1">
              {[
                { id: 'scroll', label: t.showroom.scrollDirector },
                { id: 'interactive', label: t.showroom.explore360 },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setInteractionMode(m.id);
                    if (m.id === 'interactive') {
                      setPresetActive(true);
                      setViewId('threeQuarter');
                    }
                  }}
                  className={`min-h-[38px] rounded-full px-4 text-xs font-semibold tracking-[0.06em] transition-all ${
                    interactionMode === m.id
                      ? 'bg-[#D9A441] text-[#07090C]'
                      : 'text-[#A5A5A5] hover:text-[#F5F3EE]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 3D Canvas Stage */}
        <div
          ref={stageRef}
          className="relative mt-8 sm:mt-10 overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#07090C] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
        >
          <div className="relative h-[56vh] min-h-[360px] max-h-[680px] w-full sm:h-[64vh]">
            {webgl ? (
              <Suspense
                fallback={
                  <SceneFallback label={t.showroom.fallbackLoading} />
                }
              >
                <Bus3DScene
                  mode={effectiveSceneMode}
                  lightingMode={effectiveLighting}
                  paintTint={paintTint}
                  cameraPos={activeView.pos}
                  cameraTarget={activeView.target}
                  presetActive={presetActive}
                  onUserInteract={() => setPresetActive(false)}
                  scrollProgressRef={scrollProgressRef}
                  roadSpeed={effectiveRoadSpeed}
                  sweepActive={effectiveSceneMode === 'scroll' && chapterIdx === 1}
                  isMobile={isMobile}
                  inView={inView}
                />
              </Suspense>
            ) : (
              <SceneFallback label={t.showroom.fallbackNoWebGL} />
            )}

            {/* Subtle Top Left Chapter/Label Overlay */}
            <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-start justify-between gap-3">
              <div className="rounded-2xl bg-[#07090C]/68 px-4 py-2.5 backdrop-blur-md border border-white/10 max-w-xs">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase tabular-nums">
                  {effectiveSceneMode === 'scroll'
                    ? `${t.showroom.chapterPrefix} ${activeChapter.index} · ${t.showroom.chapters[chapterIdx].label}`
                    : t.showroom.interactiveMode}
                </p>
                <p className="mt-0.5 font-display text-sm sm:text-base font-semibold text-[#F5F3EE]">
                  {effectiveSceneMode === 'scroll'
                    ? t.showroom.chapters[chapterIdx].title
                    : t.showroom.dragHint}
                </p>
                {effectiveSceneMode === 'scroll' && (
                  <p className="mt-0.5 hidden sm:block text-xs text-[#A5A5A5]">
                    {t.showroom.chapters[chapterIdx].caption}
                  </p>
                )}
              </div>

              {/* Reset & Fullscreen */}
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
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Open fullscreen'}
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Conceptual Disclaimer Pill */}
            <div className="pointer-events-none absolute bottom-3.5 left-4 rounded-full bg-[#07090C]/70 px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-[#A5A5A5] uppercase backdrop-blur-md border border-white/[0.08]">
              {t.hero.conceptualNote} &middot; CC0
            </div>
          </div>

          {/* Compact Controls Bar */}
          <div className="border-t border-white/[0.08] bg-[#101318]/95 px-4 sm:px-6 py-4 space-y-4">
            {/* Chapter Pills (Desktop Scroll Director) */}
            {!isMobile && effectiveSceneMode === 'scroll' && (
              <div className="flex flex-wrap items-center gap-2">
                {CAMERA_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => selectChapter(idx)}
                    className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-all ${
                      idx === chapterIdx
                        ? 'bg-[#D9A441] text-[#07090C] font-semibold'
                        : 'border border-white/10 bg-white/[0.03] text-[#A5A5A5] hover:border-white/25 hover:text-[#F5F3EE]'
                    }`}
                  >
                    <span className="tabular-nums mr-1.5 opacity-75">
                      {ch.index}
                    </span>
                    {t.showroom.chapters[idx].label}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Camera Preset Views */}
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
                <span className="shrink-0 text-[10px] font-semibold tracking-[0.18em] text-[#A5A5A5] uppercase mr-1">
                  {t.showroom.viewLabel}
                </span>
                {CAMERA_VIEWS.map((v) => {
                  const active =
                    effectiveSceneMode === 'interactive' && viewId === v.id;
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

              {/* Lighting Presets */}
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
                <span className="shrink-0 text-[10px] font-semibold tracking-[0.18em] text-[#A5A5A5] uppercase mr-1">
                  {t.showroom.lightingLabel}
                </span>
                {Object.values(LIGHTING_MODES).map((lm) => {
                  const active = effectiveLighting === lm.id;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => {
                        setInteractionMode('interactive');
                        setLightingMode(lm.id);
                      }}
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

              {/* Conceptual Paint Tint Swatches */}
              <div className="flex items-center gap-2">
                <span className="shrink-0 text-[10px] font-semibold tracking-[0.16em] text-[#A5A5A5] uppercase">
                  {t.showroom.finishLabel}
                </span>
                {PAINT_FINISHES.map((pf) => (
                  <button
                    key={pf.id}
                    type="button"
                    onClick={() => setPaintTint(pf.tint)}
                    title={`${t.showroom.paints[pf.id] || pf.label} (${t.common.conceptualLabel})`}
                    aria-label={t.showroom.paints[pf.id] || pf.label}
                    className={`h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 ${
                      paintTint === pf.tint
                        ? 'border-[#D9A441] scale-110'
                        : 'border-white/25'
                    }`}
                    style={{ backgroundColor: pf.tint }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
