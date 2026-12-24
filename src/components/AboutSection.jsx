import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Handshake, MessageCircle, Scale, Route, Compass } from 'lucide-react';
import { SOLD_BUSES } from '../data/buses';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Professional Consultation',
    text: 'Clear, straightforward guidance focused on honest expectations and smart decisions.',
  },
  {
    icon: Scale,
    title: 'Better Market Value',
    text: 'Helping bus owners connect with serious buyers to achieve fair market outcomes.',
  },
  {
    icon: Handshake,
    title: 'Buyer & Seller Connection',
    text: 'Bringing both parties together directly for productive, transparent discussions.',
  },
  {
    icon: MessageCircle,
    title: 'Convenient Communication',
    text: 'Direct access via Phone, WhatsApp, Instagram and Facebook without delays.',
  },
  {
    icon: Route,
    title: 'Simple Selling Process',
    text: 'Share photos and details once — we help take the conversation forward smoothly.',
  },
  {
    icon: Compass,
    title: 'Transaction Support',
    text: 'Practical guidance from initial enquiry all the way to a completed handover.',
  },
];

export default function AboutSection({ onOpenBus }) {
  const sectionRef = useRef(null);
  const featureBus = SOLD_BUSES.find((b) => b.id === 'kbl-kannappa') || SOLD_BUSES[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        clipPath: 'inset(0 0 100% 0)',
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.to('.about-photo-parallax', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-photo-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.from('.about-pillar', {
        x: -18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.about-pillars-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B0E13] py-24 sm:py-32"
    >
      {/* Subtle Top Hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-160px] top-24 h-[460px] w-[460px] rounded-full bg-[#D9A441]/[0.04] blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Photo */}
          <div className="about-photo-wrap lg:col-span-5">
            <div className="relative">
              <div
                className="pointer-events-none absolute -top-4 -left-4 hidden sm:block h-24 w-24 border-l-2 border-t-2 border-[#D9A441]/45 rounded-tl-2xl"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => onOpenBus?.(featureBus)}
                data-cursor-label="VIEW"
                className="group relative block w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#11151B] shadow-[0_28px_80px_rgba(0,0,0,0.6)] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                aria-label={`View ${featureBus.title} handover photograph`}
              >
                <div className="aspect-[4/4.4] w-full overflow-hidden">
                  <img
                    src={featureBus.images[0].src}
                    alt={featureBus.images[0].alt}
                    loading="lazy"
                    className="about-photo-parallax h-[112%] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080A0D]/95 via-[#080A0D]/50 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-block text-[10px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
                      {featureBus.storyLabel}
                    </span>
                    <p className="mt-0.5 font-display text-lg font-semibold text-[#F5F3EE]">
                      {featureBus.title}
                    </p>
                  </div>
                  {featureBus.registration && (
                    <span className="rounded-md border border-[#D9A441]/35 bg-[#080A0D]/75 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#F5E2B3] backdrop-blur-sm">
                      {featureBus.registration}
                    </span>
                  )}
                </div>
              </button>
              <div
                className="pointer-events-none absolute -bottom-4 -right-4 hidden sm:block h-24 w-24 border-r-2 border-b-2 border-[#D9A441]/35 rounded-br-2xl"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Right Column: Narrative & Pillars */}
          <div className="lg:col-span-7 lg:pt-4">
            <p className="about-reveal text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              About The Consultancy
            </p>
            <h2 className="about-reveal mt-4 font-display font-bold uppercase tracking-[-0.025em] leading-[1.02] text-[clamp(2.1rem,4.4vw,3.9rem)] text-[#F5F3EE]">
              More Than A Sale.{' '}
              <span className="text-gold-gradient block sm:inline">
                A Better Way Forward.
              </span>
            </h2>
            <p className="about-reveal mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#9CA3AF]">
              Every bus deserves the right destination. We help owners connect
              with potential buyers and find the right value for their vehicles
              through personal attention, clear guidance and direct communication.
            </p>

            {/* 6 Pillars Grid */}
            <div className="about-pillars-grid mt-12 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="about-pillar group border-t border-white/[0.08] pt-5 transition-colors hover:border-[#D9A441]/45"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D9A441]/25 bg-[#161B23] text-[#D9A441] transition-all duration-300 group-hover:border-[#D9A441]/60 group-hover:bg-[#D9A441]/10">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#F5F3EE]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#9CA3AF]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
