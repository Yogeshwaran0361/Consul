import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { getWhatsAppUrl } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppIcon } from './Icons';

export default function ImageLightbox({
  items,
  currentIndex,
  onClose,
  onSelectIndex,
}) {
  const { t } = useLanguage();
  const touchStartX = useRef(null);
  const thumbRefs = useRef([]);
  const isOpen = currentIndex !== null && items && items[currentIndex];
  const bus = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    thumbRefs.current[currentIndex]?.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: 'smooth',
    });
  }, [isOpen, currentIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('lightbox-open');

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onSelectIndex((currentIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onSelectIndex((currentIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('lightbox-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, currentIndex, items, onClose, onSelectIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || !items) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 48) return;
    if (dx < 0) {
      onSelectIndex((currentIndex + 1) % items.length);
    } else {
      onSelectIndex((currentIndex - 1 + items.length) % items.length);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && bus && (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[85] flex flex-col bg-[#07090C]/96 backdrop-blur-2xl"
          role="dialog"
          aria-modal="true"
          aria-label={`${bus.title} full screen gallery`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-4 sm:px-8 py-4">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
                {t.common.previouslySold} &middot; {t.categories[bus.category] || bus.category}
              </p>
              <h3 className="truncate font-display text-lg sm:text-xl font-bold text-[#F5F3EE]">
                {bus.title}
                {bus.registration ? (
                  <span className="ml-2.5 text-sm font-medium text-[#9CA3AF] tabular-nums">
                    ({bus.registration})
                  </span>
                ) : null}
              </h3>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden sm:inline text-xs font-medium text-[#9CA3AF] tabular-nums">
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#D9A441]"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Main Image Viewport */}
          <div className="relative flex-1 flex items-center justify-center overflow-hidden px-4 py-4 sm:px-16">
            <button
              type="button"
              onClick={() =>
                onSelectIndex((currentIndex - 1 + items.length) % items.length)
              }
              className="absolute left-3 sm:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#080A0D]/75 text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D9A441] hover:text-[#D9A441]"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={bus.id}
                src={bus.images[0].src}
                alt={bus.images[0].alt}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-full max-w-full rounded-xl object-contain shadow-[0_28px_90px_rgba(0,0,0,0.85)]"
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onSelectIndex((currentIndex + 1) % items.length)}
              className="absolute right-3 sm:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#080A0D]/75 text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D9A441] hover:text-[#D9A441]"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Caption + Thumbnails + WhatsApp CTA */}
          <div className="border-t border-white/[0.08] bg-[#101318]/95 px-4 sm:px-8 py-4 safe-pb">
            <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-xl">
                {t.busDescriptions[bus.id] || bus.description}
              </p>
              <a
                href={getWhatsAppUrl(
                  `Hello Sri Sabari Bus Consulting, I saw the ${bus.title} (${bus.category}) in your completed handovers gallery and would like to enquire about similar buses.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#D9A441] px-5 py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#080A0D] transition-colors hover:bg-[#E8BC66]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>{t.common.enquireSimilar}</span>
              </a>
            </div>

            <div className="no-scrollbar mx-auto mt-4 flex max-w-5xl items-center gap-2 overflow-x-auto pb-1">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                    idx === currentIndex
                      ? 'border-[#D9A441] opacity-100 scale-105'
                      : 'border-transparent opacity-45 hover:opacity-80'
                  }`}
                  aria-label={`Jump to ${item.title}`}
                >
                  <img
                    src={item.images[0].thumb}
                    alt=""
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
