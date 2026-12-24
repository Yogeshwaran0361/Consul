import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { SOLD_BUSES } from '../data/buses';
import { useLanguage } from '../context/LanguageContext';
import GoldenSparkleText from './motion/GoldenSparkleText';
import TypewriterText from './motion/TypewriterText';

const STORY_IDS = [
  'thillainayaki',
  'ats-thangaratham',
  'sri-rengha',
  'nnl-blue',
  'sri-rama-jayam',
  'kbl-kannappa',
  'siyaraa',
];

const STORIES = STORY_IDS.map((id) =>
  SOLD_BUSES.find((b) => b.id === id)
).filter(Boolean);

/**
 * 3D Cinematic Success Gallery (CSS 3D perspective exhibition on desktop — zero WebGL overhead!
 * Native swipeable scroll-snap cards with next-card peek on mobile).
 */
export default function SuccessStories({ onOpenBus }) {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const mobileRailRef = useRef(null);
  const [mobileActive, setMobileActive] = useState(0);

  const count = STORIES.length;
  const activeStory = STORIES[activeIdx];

  const goPrev = () => setActiveIdx((p) => (p - 1 + count) % count);
  const goNext = () => setActiveIdx((p) => (p + 1) % count);

  const handleMobileScroll = () => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const cardW = rail.clientWidth * 0.8;
    const idx = Math.round(rail.scrollLeft / Math.max(1, cardW));
    setMobileActive(Math.min(count - 1, Math.max(0, idx)));
  };

  return (
    <section
      id="success-stories"
      className="relative overflow-x-clip bg-[#07090C] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/30 to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              {t.stories.eyebrow}
            </p>
            <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.08] text-[clamp(1.85rem,4.4vw,3.6rem)] text-[#F5F3EE]">
              <span className="block">{t.stories.line1}</span>
              <GoldenSparkleText
                text={t.stories.line2Gold}
                mode="entrance"
                className="mt-1"
              />
            </h2>
          </div>

          <p className="max-w-sm text-[15px] text-[#A5A5A5]">
            <TypewriterText
              mode="scrub"
              text={t.stories.typewriter}
            />
          </p>
        </div>

        {/* Desktop CSS 3D Perspective Floating Exhibition */}
        <div className="hidden lg:block mt-14">
          <div
            className="relative flex h-[500px] items-center justify-center"
            style={{ perspective: '1600px' }}
          >
            {STORIES.map((story, idx) => {
              let offset = idx - activeIdx;
              if (offset > count / 2) offset -= count;
              if (offset < -count / 2) offset += count;
              const abs = Math.abs(offset);
              if (abs > 2) return null;

              const isCenter = offset === 0;
              const translateX = offset * 305;
              const translateZ = -abs * 150;
              const rotateY = offset * -18;
              const opacity = isCenter ? 1 : abs === 1 ? 0.62 : 0.3;
              const scale = isCenter ? 1 : abs === 1 ? 0.88 : 0.74;

              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() =>
                    isCenter ? onOpenBus?.(story, STORIES) : setActiveIdx(idx)
                  }
                  data-cursor-label={isCenter ? 'VIEW' : 'FOCUS'}
                  style={{
                    transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex: 20 - abs * 5,
                    transition:
                      'transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease',
                  }}
                  className="group absolute w-[390px] overflow-hidden rounded-3xl bg-[#101318] shadow-[0_32px_90px_rgba(0,0,0,0.82)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                  aria-label={
                    isCenter
                      ? `Open full image of ${story.title}`
                      : `Focus ${story.title}`
                  }
                >
                  <div className="relative aspect-[4/4.5] overflow-hidden">
                    <img
                      src={story.images[0].src}
                      alt={story.images[0].alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090C]/92 via-[#07090C]/35 to-transparent" />
                    {isCenter && (
                      <span className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#07090C]/70 text-[#FFE4A1] backdrop-blur-md">
                        <Expand className="h-4 w-4" />
                      </span>
                    )}
                    <div className="absolute inset-x-5 bottom-5 text-left">
                      <p className="text-[10px] font-semibold tracking-[0.2em] text-[#D9A441] uppercase">
                        {t.storyLabels[story.storyLabel] || story.storyLabel}
                      </p>
                      <p className="mt-0.5 font-display text-xl font-bold text-[#F5F3EE]">
                        {story.title}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Caption & Exhibition Controls */}
          <div className="mt-6 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
                aria-label={t.stories.prev}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
                aria-label={t.stories.next}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <span className="ml-2 text-xs text-[#A5A5A5] tabular-nums">
                {String(activeIdx + 1).padStart(2, '0')} /{' '}
                {String(count).padStart(2, '0')}
              </span>
            </div>

            <p className="max-w-lg text-right text-sm text-[#A5A5A5]">
              <strong className="text-[#F5F3EE] font-semibold">
                {activeStory.title}
              </strong>
              {activeStory.registration ? ` (${activeStory.registration})` : ''} —{' '}
              {t.categories[activeStory.category] || activeStory.category} &middot;{' '}
              {t.storyLabels[activeStory.storyLabel] || activeStory.storyLabel}
            </p>
          </div>
        </div>

        {/* Mobile Native Swipeable Cards with Peek */}
        <div className="mt-9 lg:hidden">
          <div
            ref={mobileRailRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pl-0 pr-[16vw] pb-2"
          >
            {STORIES.map((story) => (
              <article
                key={story.id}
                className="w-[78vw] max-w-[340px] shrink-0 snap-start"
              >
                <button
                  type="button"
                  onClick={() => onOpenBus?.(story, STORIES)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] rounded-2xl"
                  aria-label={`View ${story.title} handover`}
                >
                  <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl bg-[#101318]">
                    <img
                      src={story.images[0].src}
                      alt={story.images[0].alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#07090C]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#FFE4A1] uppercase backdrop-blur-md">
                      {t.storyLabels[story.storyLabel] || story.storyLabel}
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#F5F3EE]">
                      {story.title}
                    </h3>
                    {story.registration && (
                      <span className="text-[11px] text-[#A5A5A5] tabular-nums">
                        {story.registration}
                      </span>
                    )}
                  </div>
                </button>
              </article>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
            {STORIES.map((s, idx) => (
              <span
                key={s.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === mobileActive ? 'w-6 bg-[#D9A441]' : 'w-1.5 bg-white/25'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
