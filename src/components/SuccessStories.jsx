import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Expand } from 'lucide-react';
import { SOLD_BUSES } from '../data/buses';

gsap.registerPlugin(ScrollTrigger);

// Highlight a rich curated documentary sequence of real handover stories
const STORY_IDS = [
  'sri-rama-jayam',
  'kbl-kannappa',
  'sri-rengha',
  'thillainayaki',
  'nnl-blue',
  'ats-thangaratham',
  'sri-azhagarmalaiyan',
  'visalatshi-rms',
];

const STORIES = STORY_IDS.map((id) => SOLD_BUSES.find((b) => b.id === id)).filter(
  Boolean
);

export default function SuccessStories({ onOpenBus }) {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const mobileRailRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !wrapperRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          pin: true,
          scrub: 0.9,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const scrollMobileRail = (dir) => {
    if (!mobileRailRef.current) return;
    mobileRailRef.current.scrollBy({
      left: dir * Math.round(mobileRailRef.current.clientWidth * 0.8),
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="success-stories"
      ref={wrapperRef}
      className="relative overflow-hidden bg-[#080A0D] py-20 lg:py-0 lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-center"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/35 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[-120px] bottom-10 h-[420px] w-[420px] rounded-full bg-[#D9A441]/[0.05] blur-[120px]"
        aria-hidden="true"
      />

      {/* Section Header */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 lg:pt-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              Our Success Stories
            </p>
            <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.0] text-[clamp(2rem,4.4vw,3.75rem)] text-[#F5F3EE]">
              Real People. Real Buses.{' '}
              <span className="text-gold-gradient block sm:inline">
                Real Success Stories.
              </span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-sm sm:text-base text-[#9CA3AF]">
              Every successful transaction represents a new opportunity. Explore
              some of the buses and customers who have been part of our journey.
            </p>
            <div className="mt-3 hidden lg:inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
              <span>Scroll to explore filmstrip</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Filmstrip */}
      <div className="hidden lg:block mt-10 w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex items-stretch gap-7 pl-12 pr-24 pb-10 will-change-transform"
        >
          {STORIES.map((story, idx) => (
            <article
              key={story.id}
              className="group relative w-[400px] xl:w-[430px] shrink-0"
            >
              <button
                type="button"
                onClick={() => onOpenBus?.(story)}
                data-cursor-label="VIEW"
                className="relative flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-white/[0.1] bg-[#11151B] text-left shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-all duration-500 hover:border-[#D9A441]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                aria-label={`Open handover story for ${story.title}`}
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#080A0D]">
                  <img
                    src={story.images[0].src}
                    alt={story.images[0].alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#080A0D]/70 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#D9A441]/40 bg-[#080A0D]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#F5E2B3] uppercase backdrop-blur-md">
                      {story.storyLabel}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#080A0D]/65 text-[#F5F3EE] backdrop-blur-md transition-colors group-hover:border-[#D9A441] group-hover:text-[#D9A441]">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium tracking-[0.18em] text-[#D9A441] uppercase">
                      <span>{story.category}</span>
                      <span className="tabular-nums text-[#9CA3AF]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#F5F3EE]">
                      {story.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF] line-clamp-2">
                      {story.description}
                    </p>
                  </div>
                  {story.registration && (
                    <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px]">
                      <span className="text-[#9CA3AF]">Registration</span>
                      <span className="font-semibold tracking-[0.1em] text-[#F5F3EE] tabular-nums">
                        {story.registration}
                      </span>
                    </div>
                  )}
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Mobile & Tablet Swipeable Snap Rail */}
      <div className="mt-10 lg:hidden">
        <div
          ref={mobileRailRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:px-8 pb-4"
        >
          {STORIES.map((story, idx) => (
            <article
              key={story.id}
              className="w-[82vw] max-w-[360px] shrink-0 snap-start"
            >
              <button
                type="button"
                onClick={() => onOpenBus?.(story)}
                className="flex h-full w-full flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#11151B] text-left shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                aria-label={`View ${story.title} handover`}
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#080A0D]">
                  <img
                    src={story.images[0].src}
                    alt={story.images[0].alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-[#D9A441]/40 bg-[#080A0D]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#F5E2B3] uppercase backdrop-blur-md">
                    {story.storyLabel}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] text-[#D9A441] uppercase">
                    <span>{story.category}</span>
                    <span className="text-[#9CA3AF]">
                      {String(idx + 1).padStart(2, '0')} / {STORIES.length}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#F5F3EE]">
                    {story.title}
                  </h3>
                  {story.registration && (
                    <p className="mt-1 text-xs font-medium text-[#9CA3AF] tabular-nums">
                      {story.registration}
                    </p>
                  )}
                </div>
              </button>
            </article>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-center gap-3 px-5">
          <button
            type="button"
            onClick={() => scrollMobileRail(-1)}
            className="rounded-full border border-white/15 bg-[#11151B] px-4 py-2 text-[11px] font-medium text-[#F5F3EE]"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => scrollMobileRail(1)}
            className="rounded-full border border-[#D9A441]/40 bg-[#D9A441]/10 px-4 py-2 text-[11px] font-medium text-[#F5E2B3]"
          >
            Next Story
          </button>
        </div>
      </div>
    </section>
  );
}
