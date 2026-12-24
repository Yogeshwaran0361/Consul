import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye } from 'lucide-react';
import { GALLERY_FILTERS, SOLD_BUSES } from '../data/buses';

function GalleryCard({ bus, onOpen }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 7 });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '1000px' }}
      className="h-full"
    >
      <div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition:
            tilt.rx === 0 && tilt.ry === 0
              ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
              : 'transform 0.14s ease-out',
        }}
        className="sheen-sweep group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#11151B] shadow-[0_20px_55px_rgba(0,0,0,0.48)] hover:border-[#D9A441]/45"
      >
        <button
          type="button"
          onClick={() => onOpen(bus)}
          data-cursor-label="VIEW"
          className="relative block w-full overflow-hidden bg-[#080A0D] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
          aria-label={`View full image of ${bus.title}`}
        >
          <div className="aspect-[4/4.35] w-full overflow-hidden">
            <img
              src={bus.images[0].thumb}
              srcSet={`${bus.images[0].thumb} 640w, ${bus.images[0].src} 1200w`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              alt={bus.images[0].alt}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#080A0D]/70 to-transparent" />

          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9A441]/40 bg-[#080A0D]/78 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#F5E2B3] uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441]" />
              {bus.saleStatus}
            </span>
            {bus.registration && (
              <span className="rounded-md border border-white/15 bg-[#080A0D]/75 px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#F5F3EE] tabular-nums backdrop-blur-md">
                {bus.registration}
              </span>
            )}
          </div>
        </button>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
              {bus.category}
            </p>
            <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#F5F3EE]">
              {bus.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
              {bus.description}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
            <span className="text-[11px] font-medium text-[#9CA3AF]">
              {bus.storyLabel}
            </span>
            <button
              type="button"
              onClick={() => onOpen(bus)}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#D9A441] uppercase transition-colors hover:text-[#F5E2B3]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>View Images</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function SoldBusGallery({ onOpenBus }) {
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return SOLD_BUSES;
    return SOLD_BUSES.filter((b) => b.filterGroup === filter);
  }, [filter]);

  return (
    <section
      id="sold-buses"
      className="relative overflow-hidden bg-[#0B0E13] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-140px] top-1/3 h-[500px] w-[500px] rounded-full bg-[#D9A441]/[0.045] blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              Portfolio Archive &middot; All Real Handovers
            </p>
            <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.0] text-[clamp(2rem,4.3vw,3.7rem)] text-[#F5F3EE]">
              Buses That Found{' '}
              <span className="text-gold-gradient block sm:inline">
                Their Next Destination.
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter sold buses by category"
          >
            {GALLERY_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-300 ${
                    active
                      ? 'text-[#080A0D]'
                      : 'border border-white/12 bg-[#11151B]/70 text-[#9CA3AF] hover:border-white/30 hover:text-[#F5F3EE]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="galleryFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#D9A441]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((bus) => (
              <GalleryCard
                key={bus.id}
                bus={bus}
                onOpen={(selected) => onOpenBus?.(selected, filtered)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
