import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Expand, Rotate3d, Sparkles } from 'lucide-react';
import { SHOWROOM_BUSES } from '../data/buses';

const LIGHTING_PRESETS = [
  {
    id: 'amber',
    label: 'Amber Dusk',
    glow: 'radial-gradient(circle at 50% 42%, rgba(217,164,65,0.28), rgba(217,164,65,0.06) 44%, transparent 72%)',
    floor: 'rgba(217,164,65,0.22)',
  },
  {
    id: 'studio',
    label: 'Showroom White',
    glow: 'radial-gradient(circle at 50% 35%, rgba(245,243,238,0.22), rgba(245,243,238,0.05) 45%, transparent 72%)',
    floor: 'rgba(245,243,238,0.16)',
  },
  {
    id: 'midnight',
    label: 'Midnight Blue',
    glow: 'radial-gradient(circle at 50% 42%, rgba(59,130,246,0.26), rgba(59,130,246,0.05) 46%, transparent 72%)',
    floor: 'rgba(59,130,246,0.2)',
  },
];

export default function InteractiveShowroom({ onOpenBus }) {
  const stageRef = useRef(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightingId, setLightingId] = useState('amber');
  const [rotation, setRotation] = useState({ rx: 0, ry: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || paused) return;

    const id = window.setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % SHOWROOM_BUSES.length);
    }, 2500);

    return () => window.clearInterval(id);
  }, [paused]);

  const bus = SHOWROOM_BUSES[selectedIdx];
  const lighting = LIGHTING_PRESETS.find((l) => l.id === lightingId) || LIGHTING_PRESETS[0];

  const handlePointerMove = (e) => {
    if (!stageRef.current) return;
    if (e.pointerType === 'touch' && !isDragging) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setRotation({
      rx: Math.max(-10, Math.min(10, -ny * 16)),
      ry: Math.max(-14, Math.min(14, nx * 22)),
    });
  };

  const resetRotation = () => {
    setIsDragging(false);
    setRotation({ rx: 0, ry: 0 });
  };

  return (
    <section
      aria-label="Interactive virtual handover showroom"
      className="relative overflow-hidden bg-[#080A0D] py-24 sm:py-28"
    >
      {/* Dynamic Lighting Wash */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{ background: lighting.glow }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              <Rotate3d className="h-3.5 w-3.5" />
              <span>Interactive Perspective Stage</span>
            </p>
            <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.02] text-[clamp(2rem,4vw,3.4rem)] text-[#F5F3EE]">
              Step Inside The{' '}
              <span className="text-gold-gradient">Digital Showroom.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#9CA3AF]">
              Move your pointer or drag across the frame to explore real completed
              handovers with layered depth, studio lighting and perspective shift.
            </p>
          </div>

          {/* Lighting Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#9CA3AF] uppercase">
              <Sparkles className="h-3 w-3 text-[#D9A441]" />
              Lighting
            </span>
            {LIGHTING_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setLightingId(preset.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${
                  lightingId === preset.id
                    ? 'bg-[#D9A441] text-[#080A0D] shadow-[0_0_20px_rgba(217,164,65,0.3)]'
                    : 'border border-white/12 bg-[#11151B]/70 text-[#9CA3AF] hover:border-white/30 hover:text-[#F5F3EE]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stage Grid */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Interactive 3D Stage */}
          <div className="lg:col-span-8">
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerEnter={() => setPaused(true)}
              onPointerDown={(e) => {
                if (e.pointerType === 'touch') setIsDragging(true);
              }}
              onPointerUp={resetRotation}
              onPointerLeave={() => {
                resetRotation();
                setPaused(false);
              }}
              className="relative flex items-center justify-center rounded-[28px] border border-white/[0.08] bg-gradient-to-b from-[#11151B]/75 via-[#0B0E13]/90 to-[#080A0D] p-6 sm:p-10 lg:p-12 overflow-hidden touch-pan-y"
              style={{ perspective: '1300px' }}
            >
              {/* Showroom Floor Concentric Rings */}
              <div
                className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[92%] -translate-x-1/2 rounded-[100%] border border-white/[0.06] transition-colors duration-700"
                style={{
                  background: `radial-gradient(ellipse at center, ${lighting.floor}, transparent 70%)`,
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-16 left-1/2 h-36 w-[68%] -translate-x-1/2 rounded-[100%] border border-[#D9A441]/20"
                aria-hidden="true"
              />

              {/* Pseudo-3D Framed Real Bus Photograph */}
              <div
                className="relative w-full max-w-[500px] transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${rotation.rx}deg) rotateY(${rotation.ry}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Floating Background Depth Card */}
                <div
                  className="pointer-events-none absolute inset-4 rounded-[22px] border border-[#D9A441]/25 bg-[#080A0D]/50"
                  style={{ transform: 'translateZ(-42px) scale(1.06)' }}
                  aria-hidden="true"
                />

                <div
                  className="relative overflow-hidden rounded-[22px] border border-white/15 bg-[#080A0D] shadow-[0_38px_100px_rgba(0,0,0,0.85)]"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  <button
                    type="button"
                    onClick={() => onOpenBus?.(bus)}
                    data-cursor-label="VIEW"
                    className="group relative block w-full aspect-[4/4.3] overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                    aria-label={`Inspect ${bus.title} in full screen`}
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={bus.id}
                        src={bus.images[0].src}
                        alt={bus.images[0].alt}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full w-full object-cover object-top"
                      />
                    </AnimatePresence>

                    {/* Specular reflection layer following tilt */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-300"
                      style={{
                        background: `linear-gradient(${115 + rotation.ry * 3}deg, rgba(255,255,255,0.22) 0%, transparent 45%)`,
                      }}
                      aria-hidden="true"
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080A0D]/95 via-[#080A0D]/40 to-transparent" />

                    <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#080A0D]/65 text-[#F5F3EE] backdrop-blur-md transition-colors group-hover:border-[#D9A441] group-hover:text-[#D9A441]">
                      <Expand className="h-4 w-4" />
                    </div>

                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
                          {bus.category}
                        </p>
                        <h3 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-[#F5F3EE]">
                          {bus.title}
                        </h3>
                      </div>
                      <span className="rounded-full border border-[#D9A441]/40 bg-[#080A0D]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#F5E2B3] uppercase backdrop-blur-md">
                        {bus.saleStatus}
                      </span>
                    </div>
                  </button>
                </div>

                {/* Floating Foreground Label Plate */}
                <div
                  className="pointer-events-none absolute -bottom-5 left-1/2 hidden sm:flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-[#11151B]/95 px-4 py-2 text-[10px] font-medium tracking-[0.2em] text-[#F5F3EE]/85 uppercase shadow-[0_12px_30px_rgba(0,0,0,0.65)] backdrop-blur-md whitespace-nowrap"
                  style={{ transform: 'translateZ(50px)' }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441]" />
                  <span>
                    {bus.registration
                      ? `Reg. ${bus.registration}`
                      : bus.storyLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Selector Rail */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9CA3AF] uppercase mb-1">
              Select Spotlight Handover
            </p>
            {SHOWROOM_BUSES.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`group flex items-center gap-4 rounded-2xl border p-3 text-left transition-all duration-300 ${
                    active
                      ? 'border-[#D9A441]/55 bg-[#161B23] shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
                      : 'border-white/[0.07] bg-[#11151B]/55 hover:border-white/20 hover:bg-[#161B23]/75'
                  }`}
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#080A0D]">
                    <img
                      src={item.images[0].thumb}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-[10px] font-semibold tracking-[0.18em] uppercase ${
                        active ? 'text-[#D9A441]' : 'text-[#9CA3AF]'
                      }`}
                    >
                      {item.category}
                    </p>
                    <p className="truncate font-display text-base font-semibold text-[#F5F3EE]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#9CA3AF] truncate">
                      {item.registration || item.storyLabel}
                    </p>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full transition-all ${
                      active
                        ? 'bg-[#D9A441] shadow-[0_0_10px_#D9A441]'
                        : 'bg-white/15 group-hover:bg-white/35'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
