import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { GALLERY_FILTERS, SOLD_BUSES } from '../data/buses';
import { useLanguage } from '../context/LanguageContext';
import GoldenSparkleText from './motion/GoldenSparkleText';

const INITIAL_VISIBLE = 6;
const LOAD_STEP = 18;

export default function SoldBusGallery({ onOpenBus }) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const filtered = useMemo(() => {
    if (filter === 'all') return SOLD_BUSES;
    return SOLD_BUSES.filter((b) => b.filterGroup === filter);
  }, [filter]);

  const counts = useMemo(() => {
    const map = { all: SOLD_BUSES.length };
    for (const b of SOLD_BUSES) {
      map[b.filterGroup] = (map[b.filterGroup] || 0) + 1;
    }
    return map;
  }, []);

  const displayed = filtered.slice(0, visibleCount);
  const remaining = Math.max(0, filtered.length - visibleCount);

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    setVisibleCount(INITIAL_VISIBLE);
  };

  return (
    <section
      id="sold-buses"
      className="relative overflow-x-clip bg-[#101318] py-20 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              {t.archive.eyebrow} &middot; {SOLD_BUSES.length}
            </p>
            <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.08] text-[clamp(2rem,4.4vw,3.6rem)] text-[#F5F3EE]">
              {t.archive.heading}{' '}
              <GoldenSparkleText
                text={t.archive.headingGold}
                mode="entrance"
                className="block sm:inline"
              />
            </h2>
          </div>

          {/* Filter Chips: Wrap cleanly on desktop, scroll smoothly on narrow phones */}
          <div
            className="no-scrollbar flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto pb-1 pr-2"
            role="tablist"
            aria-label="Filter previously sold buses"
          >
            {GALLERY_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`relative shrink-0 min-h-[40px] rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'text-[#07090C]'
                      : 'border border-white/12 bg-white/[0.03] text-[#A5A5A5] hover:border-white/30 hover:text-[#F5F3EE]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="archiveFilterPill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#D9A441]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {t.archive.filters[tab.id] || tab.label}{' '}
                    <span className="opacity-70 tabular-nums">
                      ({counts[tab.id] || 0})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Photography-First Grid */}
        <motion.div
          layout
          className="mt-10 sm:mt-12 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {displayed.map((bus) => (
              <motion.article
                key={bus.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  onClick={() => onOpenBus?.(bus, filtered)}
                  data-cursor-label="VIEW"
                  className="sheen-sweep group relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] rounded-2xl"
                  aria-label={`View ${bus.title} (${bus.saleStatus})`}
                >
                  <div className="relative aspect-[4/4.25] w-full overflow-hidden rounded-2xl bg-[#07090C]">
                    <img
                      src={bus.images[0].thumb}
                      srcSet={`${bus.images[0].thumb} 540w, ${bus.images[0].src} 1080w`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      alt={bus.images[0].alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#07090C]/72 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#FFE4A1] uppercase backdrop-blur-md">
                      {t.common.previouslySold}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-lg font-semibold text-[#F5F3EE] group-hover:text-[#FFE4A1] transition-colors">
                        {bus.title}
                      </h3>
                      <p className="text-xs text-[#A5A5A5]">
                        {t.categories[bus.category] || bus.category}
                      </p>
                    </div>
                    {bus.registration && (
                      <span className="text-[11px] font-medium text-[#A5A5A5] tabular-nums shrink-0">
                        {bus.registration}
                      </span>
                    )}
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Smart Pagination Controls */}
        {filtered.length > INITIAL_VISIBLE && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {remaining > 0 && (
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((prev) =>
                    Math.min(filtered.length, prev + LOAD_STEP)
                  )
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#D9A441] px-7 py-3 text-xs font-bold tracking-[0.14em] uppercase text-[#07090C] transition-colors hover:bg-[#FFE4A1]"
              >
                <span>
                  {t.common.viewAll} (+{Math.min(remaining, LOAD_STEP)})
                </span>
                <ChevronDown className="h-4 w-4" />
              </button>
            )}

            {remaining > LOAD_STEP && (
              <button
                type="button"
                onClick={() => setVisibleCount(filtered.length)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#D9A441]/50 bg-[#D9A441]/8 px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#FFE4A1] transition-colors hover:bg-[#D9A441] hover:text-[#07090C]"
              >
                Show All ({filtered.length})
              </button>
            )}

            {visibleCount > INITIAL_VISIBLE && (
              <button
                type="button"
                onClick={() => setVisibleCount(INITIAL_VISIBLE)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#A5A5A5] transition-colors hover:border-white/35 hover:text-[#F5F3EE]"
              >
                <span>{t.common.showLess}</span>
                <ChevronUp className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
