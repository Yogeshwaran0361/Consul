import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { HERO_SHOWCASE } from '../data/buses';
import MagneticButton from './MagneticButton';
import { WhatsAppIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onExploreStories, onOpenBus }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [paused, setPaused] = useState(false);

  const activeBus = HERO_SHOWCASE[activeIndex];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || paused) return;

    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SHOWCASE.length);
    }, 2500);

    return () => window.clearInterval(id);
  }, [paused]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 18,
        scale: 1.08,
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

  const handleStageMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  const handleStageLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setPaused(false);
  };

  const goNext = () => {
    setPaused(true);
    setActiveIndex((prev) => (prev + 1) % HERO_SHOWCASE.length);
  };

  const goPrev = () => {
    setPaused(true);
    setActiveIndex((prev) => (prev - 1 + HERO_SHOWCASE.length) % HERO_SHOWCASE.length);
  };

  const headlineLines = ['YOUR BUS.', 'THE RIGHT BUYER.', 'THE BEST PRICE.'];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#080A0D] pt-28 pb-16 sm:pt-32 lg:flex lg:items-center lg:pt-24 lg:pb-12"
    >
      {/* Atmospheric Real-Bus Backdrop with Parallax */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 -top-10 -bottom-10"
        aria-hidden="true"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeBus.id}
            src={activeBus.images[0].src}
            alt=""
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.24, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="h-full w-full object-cover object-center blur-2xl saturate-125"
          />
        </AnimatePresence>
        {/* Cinematic Dark Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A0D] via-[#080A0D]/88 to-[#080A0D]/62" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A0D] via-transparent to-[#080A0D]/75" />
      </div>

      {/* Subtle Road Light Beams & Volumetric Gold Glow */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-32 right-[10%] h-[520px] w-[520px] rounded-full bg-[#D9A441]/[0.09] blur-[120px]" />
        <div className="absolute bottom-[-180px] left-[-100px] h-[460px] w-[460px] rounded-full bg-[#D9A441]/[0.06] blur-[130px]" />
        <div
          className="road-beam absolute bottom-0 left-1/2 h-[42vh] w-[140vw] -translate-x-1/2 opacity-30"
          style={{
            background:
              'repeating-linear-gradient(90deg, transparent 0, transparent 49.6%, rgba(217,164,65,0.22) 49.8%, rgba(217,164,65,0.22) 50.2%, transparent 50.4%, transparent 100%)',
            transform: 'perspective(520px) rotateX(68deg)',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
          }}
        />
        <div className="bg-noise absolute inset-0 opacity-45" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Typography & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D9A441]/30 bg-[#11151B]/70 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441] shadow-[0_0_8px_#D9A441]" />
              <span className="text-[11px] font-medium tracking-[0.22em] text-[#F5E2B3] uppercase">
                {BUSINESS.name} &middot; {BUSINESS.regionLabel}
              </span>
            </motion.div>

            <h1 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.96] text-[clamp(2.65rem,6.3vw,5.6rem)]">
              {headlineLines.map((line, i) => (
                <span key={line} className="block overflow-hidden py-[2px]">
                  <motion.span
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      delay: 0.14 + i * 0.1,
                      duration: 0.85,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`block ${
                      i === 2 ? 'text-gold-gradient' : 'text-[#F5F3EE]'
                    }`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#9CA3AF]"
            >
              Professional used bus buying, selling and consultation. Connecting
              the right buses with the right people.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <MagneticButton
                as="a"
                href={getWhatsAppUrl(BUSINESS.messages.sellBus)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#D9A441] px-7 py-4 text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#080A0D] transition-all duration-300 hover:bg-[#E8BC66] hover:shadow-[0_14px_40px_rgba(217,164,65,0.35)]"
              >
                <WhatsAppIcon className="h-4 w-4 transition-transform group-hover:scale-110" />
                <span>Sell Your Bus</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                as="button"
                type="button"
                onClick={onExploreStories}
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[0.04] px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#F5F3EE] backdrop-blur-md transition-all duration-300 hover:border-[#D9A441]/60 hover:bg-[#D9A441]/10"
              >
                <span>Explore Our Success Stories</span>
                <ArrowDown className="h-4 w-4 text-[#D9A441] transition-transform group-hover:translate-y-1" />
              </MagneticButton>
            </motion.div>

            {/* Grounded Trust Line (no invented stats) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-xs text-[#9CA3AF]"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#D9A441]" />
                Direct Owner &amp; Buyer Connection
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#D9A441]" />
                Authentic Completed Handovers
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#D9A441]" />
                Call &amp; WhatsApp Consultation
              </span>
            </motion.div>
          </div>

          {/* Right: Pseudo-3D Real Handover Showcase Frame */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto max-w-[440px] lg:max-w-none"
              onMouseMove={handleStageMove}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={handleStageLeave}
              style={{ perspective: '1200px' }}
            >
              {/* Layered Offset Backplate for 3D Depth */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-[28px] border border-[#D9A441]/20 bg-gradient-to-br from-[#D9A441]/10 via-transparent to-transparent transition-transform duration-500"
                style={{
                  transform: `rotateX(${tilt.rx * 0.5}deg) rotateY(${tilt.ry * 0.5}deg) translateZ(-28px)`,
                }}
                aria-hidden="true"
              />

              <div
                className="sheen-sweep relative overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#11151B] shadow-[0_32px_90px_rgba(0,0,0,0.72)] transition-transform duration-300 ease-out"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Full Uncropped Real Photograph Stage */}
                <button
                  type="button"
                  onClick={() => onOpenBus?.(activeBus)}
                  data-cursor-label="VIEW"
                  className="group relative block w-full aspect-[4/4.6] overflow-hidden bg-[#0B0E13] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                  aria-label={`Open full image of ${activeBus.title}`}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeBus.id}
                      src={activeBus.images[0].src}
                      alt={activeBus.images[0].alt}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </AnimatePresence>

                  {/* Soft Top/Bottom Vignette ONLY at extreme edges to keep faces & bus clear */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#080A0D]/70 to-transparent" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080A0D]/95 via-[#080A0D]/45 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#D9A441]/40 bg-[#080A0D]/70 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#F5E2B3] uppercase backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441]" />
                      {activeBus.storyLabel}
                    </span>
                    <span className="rounded-full border border-white/15 bg-[#080A0D]/65 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-[#F5F3EE]/85 backdrop-blur-md tabular-nums">
                      0{activeIndex + 1} / 0{HERO_SHOWCASE.length}
                    </span>
                  </div>

                  {/* Bottom Info Bar */}
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-medium tracking-[0.22em] text-[#D9A441] uppercase">
                        {activeBus.category}
                        {activeBus.registration ? ` · ${activeBus.registration}` : ''}
                      </p>
                      <h2 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-[#F5F3EE] leading-tight">
                        {activeBus.title}
                      </h2>
                    </div>
                  </div>
                </button>

                {/* Carousel Controls Bar */}
                <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] bg-[#0B0E13]/95 px-4 py-3">
                  <div className="flex items-center gap-2">
                    {HERO_SHOWCASE.map((bus, i) => (
                      <button
                        key={bus.id}
                        type="button"
                        onClick={() => {
                          setPaused(true);
                          setActiveIndex(i);
                        }}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === activeIndex
                            ? 'w-8 bg-[#D9A441]'
                            : 'w-2 bg-white/25 hover:bg-white/45'
                        }`}
                        aria-label={`Show ${bus.title}`}
                        aria-current={i === activeIndex}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#D9A441]"
                      aria-label="Previous showcase bus"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#D9A441]"
                      aria-label="Next showcase bus"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => {
          const el = document.getElementById('about');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.7 }}
        className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-[10px] tracking-[0.28em] text-[#9CA3AF] uppercase hover:text-[#D9A441] transition-colors"
        aria-label="Scroll to About section"
      >
        <span>Scroll</span>
        <span className="h-8 w-[1px] bg-gradient-to-b from-[#D9A441] to-transparent" />
      </motion.button>
    </section>
  );
}
