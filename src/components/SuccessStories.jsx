import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Expand } from 'lucide-react';
import { SOLD_BUSES } from '../data/buses';
import GoldenSparkleText from './motion/GoldenSparkleText';
import TypewriterText from './motion/TypewriterText';

gsap.registerPlugin(ScrollTrigger);

const STORY_IDS = [
  'thillainayaki',
  'ats-thangaratham',
  'sri-rengha',
  'nnl-blue',
  'sri-rama-jayam',
  'kbl-kannappa',
];

const STORIES = STORY_IDS.map((id) =>
  SOLD_BUSES.find((b) => b.id === id)
).filter(Boolean);

export default function SuccessStories({ onOpenBus }) {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const mobileRailRef = useRef(null);
  const [mobileActive, setMobileActive] = useState(0);

  // Desktop-only short pinned horizontal filmstrip (never hijacks mobile!)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !wrapperRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          pin: true,
          scrub: 0.75,
          start: 'top top',
          end: () => `+=${Math.round(getScrollAmount() * 0.85)}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => tween.kill();
    });

    return () => mm.revert();
  }, []);

  const handleMobileScroll = () => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const cardWidth = rail.clientWidth * 0.82;
    const idx = Math.round(rail.scrollLeft / Math.max(1, cardWidth));
    setMobileActive(Math.min(STORIES.length - 1, Math.max(0, idx)));
  };

  return (
    <section
      id="success-stories"
      ref={wrapperRef}
      className="relative overflow-x-clip bg-[#07090C] py-20 lg:py-0 lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-center"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/30 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 lg:pt-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              Authentic Handovers
            </p>
            <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.02] text-[clamp(1.8rem,4.4vw,3.6rem)] text-[#F5F3EE]">
              <span className="block">REAL PEOPLE. REAL BUSES.</span>
              <GoldenSparkleText
                text="REAL SUCCESS STORIES."
                mode="entrance"
                className="mt-1"
              />
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-[15px] text-[#A5A5A5]">
              <TypewriterText
                text="Real buses. Real people. Real journeys."
                speed={38}
              />
            </p>
            <p className="mt-2 hidden lg:inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
              <span>Scroll to glide through stories</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </p>
          </div>
        </div>
      </div>

      {/* Desktop Asymmetric Horizontal Filmstrip */}
      <div className="hidden lg:block mt-10 w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex items-end gap-8 pl-12 pr-20 pb-8 will-change-transform"
        >
          {STORIES.map((story, idx) => (
            <article
              key={story.id}
              className={`group shrink-0 ${
                idx % 2 === 0 ? 'w-[370px] xl:w-[400px]' : 'w-[320px] xl:w-[345px]'
              }`}
            >
              <button
                type="button"
                onClick={() => onOpenBus?.(story, STORIES)}
                data-cursor-label="VIEW"
                className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] rounded-2xl"
                aria-label={`Open handover photograph for ${story.title}`}
              >
                <div
                  className={`relative overflow-hidden rounded-2xl bg-[#101318] ${
                    idx % 2 === 0 ? 'aspect-[4/4.5]' : 'aspect-[4/4.1]'
                  }`}
                >
                  <img
                    src={story.images[0].src}
                    alt={story.images[0].alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#07090C]/65 text-[#F5F3EE] backdrop-blur-md transition-colors group-hover:text-[#FFE4A1]">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#D9A441] uppercase">
                      {story.storyLabel}
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-semibold text-[#F5F3EE]">
                      {story.title}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#A5A5A5] tabular-nums">
                    {story.registration || `0${idx + 1}`}
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Mobile Native Scroll-Snap Carousel with Peek of Next Card */}
      <div className="mt-9 lg:hidden">
        <div
          ref={mobileRailRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pl-5 pr-[18vw] pb-2"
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
                    {story.storyLabel}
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

        {/* Simple Progress Dots */}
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
    </section>
  );
}
