import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { HERO_SHOWCASE } from '../data/buses';
import { useLanguage } from '../context/LanguageContext';
import MagneticButton from './MagneticButton';
import GoldenSparkleText from './motion/GoldenSparkleText';
import TypewriterText from './motion/TypewriterText';
import { WhatsAppIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onExploreStories, onOpenBus }) {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const mediaLayerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [decodedMap, setDecodedMap] = useState(() => ({ 0: true }));
  const [paused, setPaused] = useState(false);

  const activeBus = HERO_SHOWCASE[activeIndex];

  // Preload & decode remaining hero photos cleanly before allowing swap
  useEffect(() => {
    let cancelled = false;
    HERO_SHOWCASE.forEach((bus, idx) => {
      if (idx === 0) return;
      const img = new Image();
      img.src = bus.images[0].src;
      const markReady = () => {
        if (!cancelled) {
          setDecodedMap((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
        }
      };
      if (typeof img.decode === 'function') {
        img.decode().then(markReady).catch(markReady);
      } else {
        img.onload = markReady;
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Rotate every 2.5s only to decoded images
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || paused) return;

    const id = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % HERO_SHOWCASE.length;
        return decodedMap[next] ? next : prev;
      });
    }, 2500);

    return () => window.clearInterval(id);
  }, [paused, decodedMap]);

  // Subtle parallax depth on scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!sectionRef.current || !mediaLayerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(mediaLayerRef.current, {
        yPercent: 12,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const line2Words = t.hero.line2Words;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#07090C] flex flex-col justify-end lg:justify-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-Bleed Cinematic Photography Layer */}
      <div
        ref={mediaLayerRef}
        className="absolute inset-0 will-change-transform"
      >
        {HERO_SHOWCASE.map((bus, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <div
              key={bus.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isCurrent ? 'opacity-100 z-[2]' : 'opacity-0 z-[1]'
              }`}
            >
              {/* On desktop, position image cleanly so the full bus & people stay framed right-of-center */}
              <img
                src={bus.images[0].src}
                alt={bus.images[0].alt}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                decoding={idx === 0 ? 'sync' : 'async'}
                className={`h-full w-full object-cover object-[50%_20%] sm:object-[50%_22%] lg:object-contain lg:object-[86%_center] xl:object-[84%_center] ${
                  isCurrent ? 'hero-ken-burns' : ''
                }`}
              />
            </div>
          );
        })}

        {/* Ambient blurred edge fill on wide desktops so contain photo blends seamlessly into full-bleed dark studio */}
        <img
          src={activeBus.images[0].thumb}
          alt=""
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-0 z-0 h-full w-full object-cover blur-3xl opacity-30 saturate-125 scale-110 transition-opacity duration-700"
        />

        {/* Subtle Amber Studio Light Wash */}
        <div
          className="pointer-events-none absolute inset-0 z-[3]"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 75% 42%, rgba(217,164,65,0.16), transparent 68%)',
          }}
          aria-hidden="true"
        />

        {/* Directional Dark Gradient Scrims for Crisp Readability */}
        <div
          className="pointer-events-none absolute inset-0 z-[4] bg-gradient-to-t from-[#07090C] via-[#07090C]/72 to-[#07090C]/35 lg:bg-gradient-to-r lg:from-[#07090C] lg:via-[#07090C]/86 lg:to-[#07090C]/18"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-32 bg-gradient-to-t from-[#07090C] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-28 bg-gradient-to-b from-[#07090C]/80 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-28 pb-24 sm:pt-32 sm:pb-24 lg:py-24">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.26em] text-[#FFE4A1] uppercase"
          >
            <span className="h-[1px] w-7 bg-[#D9A441]" aria-hidden="true" />
            <span>{t.hero.eyebrow}</span>
          </motion.p>

          {/* 3-Line Choreographed Headline */}
          <h1 className="mt-5 font-display font-bold uppercase tracking-[-0.03em] leading-[0.96] text-[clamp(2.05rem,8.4vw,5.75rem)]">
            {/* Line 1: Elegant reveal */}
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[#F5F3EE]"
            >
              {t.hero.line1}
            </motion.span>

            {/* Line 2: Staggered word reveal */}
            <span className="block overflow-hidden py-[2px]">
              {line2Words.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    delay: 0.16 + idx * 0.08,
                    duration: 0.72,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block mr-[0.24em] text-[#F5F3EE]"
                >
                  {word}
                </motion.span>
              ))}
            </span>

            {/* Line 3: Metallic Gold Letter-by-Letter Sparkle Reveal */}
            <span className="block pt-1">
              <GoldenSparkleText
                text={t.hero.line3}
                mode="entrance"
                immediate
                delay={0.95}
                particles
              />
            </span>
          </h1>

          {/* Typewriter Supporting Accent (Zero Layout Shift) */}
          <div className="mt-5 text-[15px] sm:text-lg text-[#F5F3EE]/90 font-normal">
            <TypewriterText
              text={t.hero.typewriter}
              speed={48}
              startDelay={1150}
              immediate
              hideCursorOnDone
            />
          </div>

          <p className="mt-2.5 max-w-lg text-[15px] sm:text-base leading-relaxed text-[#A5A5A5]">
            <TypewriterText
              text={t.hero.subtitle}
              speed={32}
              startDelay={1480}
              immediate
            />
          </p>

          {/* Primary Actions — Immediately Accessible */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5"
          >
            <MagneticButton
              as="a"
              href={getWhatsAppUrl(BUSINESS.messages.sellBus)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#D9A441] px-7 py-3.5 text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase text-[#07090C] transition-all duration-300 hover:bg-[#FFE4A1] hover:shadow-[0_12px_36px_rgba(217,164,65,0.36)]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              as="button"
              type="button"
              onClick={onExploreStories}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-white/22 bg-[#07090C]/55 px-6 py-3.5 text-xs sm:text-[13px] font-semibold tracking-[0.11em] uppercase text-[#F5F3EE] backdrop-blur-md transition-all duration-300 hover:border-[#D9A441]/65 hover:bg-[#D9A441]/12"
            >
              <span>{t.hero.ctaSecondary}</span>
              <ArrowDown className="h-4 w-4 text-[#D9A441] transition-transform group-hover:translate-y-0.5" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Compact Handover Indicator & Caption */}
        <div className="mt-8 lg:mt-0 lg:absolute lg:right-12 lg:bottom-10 flex flex-wrap items-center justify-between lg:justify-end gap-4">
          <button
            type="button"
            onClick={() => onOpenBus?.(activeBus)}
            className="text-left transition-opacity hover:opacity-100 opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] rounded-md"
            aria-label={`View full image of ${activeBus.title}`}
          >
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
              {t.storyLabels[activeBus.storyLabel] || activeBus.storyLabel}
            </p>
            <p className="font-display text-sm font-semibold text-[#F5F3EE]">
              {activeBus.title}
              {activeBus.registration ? ` · ${activeBus.registration}` : ''}
            </p>
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Featured hero handovers">
            {HERO_SHOWCASE.map((bus, idx) => (
              <button
                key={bus.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show ${bus.title}`}
                onClick={() => {
                  if (decodedMap[idx]) setActiveIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-7 bg-[#D9A441]'
                    : 'w-2 bg-white/30 hover:bg-white/55'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Scroll Hint (Desktop only) */}
      <button
        type="button"
        onClick={() =>
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        }
        className="hidden lg:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-[10px] tracking-[0.28em] text-[#A5A5A5] uppercase hover:text-[#FFE4A1] transition-colors"
        aria-label="Scroll to introduction"
      >
        <span>{t.hero.scroll}</span>
        <span className="h-7 w-[1px] bg-gradient-to-b from-[#D9A441] to-transparent" />
      </button>
    </section>
  );
}
