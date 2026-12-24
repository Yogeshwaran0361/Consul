import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/buses';
import { useLanguage } from '../context/LanguageContext';
import AnimatedHeading from './motion/AnimatedHeading';
import TypewriterText from './motion/TypewriterText';

gsap.registerPlugin(ScrollTrigger);

/**
 * Signature curved golden journey road with a minimal bus silhouette
 * riding smoothly along the path as the visitor scrolls.
 */
export default function JourneyTimeline() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const busMarkerRef = useRef(null);
  const mobileRoadRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) {
      setActiveStep(PROCESS_STEPS.length - 1);
      return;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop curved golden SVG path + travelling minimal bus silhouette
      mm.add('(min-width: 1024px)', () => {
        const path = pathRef.current;
        const marker = busMarkerRef.current;
        if (!path || !marker) return;

        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

        const placeBus = (progress) => {
          const pt = path.getPointAtLength(progress * len);
          const nextPt = path.getPointAtLength(Math.min(len, progress * len + 4));
          const angle = Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * (180 / Math.PI);
          marker.setAttribute(
            'transform',
            `translate(${pt.x}, ${pt.y}) rotate(${angle})`
          );
        };
        placeBus(0);

        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.journey-desktop',
            start: 'top 78%',
            end: 'bottom 46%',
            scrub: 0.45,
            onUpdate: (self) => {
              placeBus(self.progress);
              setActiveStep(
                Math.min(
                  PROCESS_STEPS.length - 1,
                  Math.floor(self.progress * PROCESS_STEPS.length)
                )
              );
            },
          },
        });
      });

      // Mobile vertical illuminated road
      mm.add('(max-width: 1023px)', () => {
        if (!mobileRoadRef.current) return;
        gsap.fromTo(
          mobileRoadRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.journey-mobile',
              start: 'top 78%',
              end: 'bottom 60%',
              scrub: 0.45,
              onUpdate: (self) => {
                setActiveStep(
                  Math.min(
                    PROCESS_STEPS.length - 1,
                    Math.floor(self.progress * PROCESS_STEPS.length)
                  )
                );
              },
            },
          }
        );
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const curveD =
    'M 30 90 C 210 20, 320 155, 500 90 C 680 25, 790 155, 970 90 C 1070 55, 1130 85, 1170 90';

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#07090C] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/30 to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
            {t.journey.eyebrow}
          </p>
          <AnimatedHeading className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.0] text-[clamp(2rem,4.4vw,3.6rem)] text-[#F5F3EE]">
            {t.journey.heading}{' '}
            <span className="text-gold-gradient">{t.journey.headingGold}</span>
          </AnimatedHeading>
        </div>

        {/* Desktop Curved Golden Road + Moving Minimal Bus Silhouette */}
        <div className="journey-desktop hidden lg:block mt-14">
          <svg
            viewBox="0 0 1200 180"
            className="w-full h-auto overflow-visible"
            aria-hidden="true"
          >
            {/* Dashed base road */}
            <path
              d={curveD}
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="3"
              strokeDasharray="10 10"
              strokeLinecap="round"
            />
            {/* Illuminated golden road */}
            <path
              ref={pathRef}
              d={curveD}
              fill="none"
              stroke="url(#journeyGold)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="journeyGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#B88024" />
                <stop offset="55%" stopColor="#D9A441" />
                <stop offset="100%" stopColor="#FFE4A1" />
              </linearGradient>
            </defs>

            {/* Minimal Moving Bus Silhouette */}
            <g ref={busMarkerRef} transform="translate(30,90)">
              <circle r="18" fill="rgba(217,164,65,0.16)" />
              <rect
                x="-15"
                y="-9"
                width="30"
                height="15"
                rx="4"
                fill="#07090C"
                stroke="#FFE4A1"
                strokeWidth="2"
              />
              <line x1="-10" y1="-2" x2="10" y2="-2" stroke="#D9A441" strokeWidth="1.5" />
              <circle cx="-8" cy="7" r="3" fill="#FFE4A1" />
              <circle cx="8" cy="7" r="3" fill="#FFE4A1" />
            </g>
          </svg>

          <div className="mt-8 grid grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step, idx) => {
              const lit = idx <= activeStep;
              return (
                <div key={step.number} className="relative">
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border font-display text-xs font-bold transition-all duration-300 ${
                      lit
                        ? 'border-[#FFE4A1] bg-[#D9A441] text-[#07090C] shadow-[0_0_20px_rgba(217,164,65,0.4)]'
                        : 'border-white/20 bg-[#101318] text-[#A5A5A5]'
                    }`}
                  >
                    {step.number}
                  </div>
                  <h3
                    className={`mt-4 font-display text-lg font-semibold transition-colors ${
                      lit ? 'text-[#F5F3EE]' : 'text-[#F5F3EE]/60'
                    }`}
                  >
                    {t.journey.steps[idx]?.title || step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A5A5A5]">
                    <TypewriterText
                      mode="scrub"
                      text={t.journey.steps[idx]?.description || step.description}
                      hideCursorOnDone
                    />
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Natural Vertical Illuminated Road */}
        <div className="journey-mobile relative mt-12 lg:hidden pl-12">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[17px] w-[2px] border-l-2 border-dashed border-white/15"
          />
          <div
            ref={mobileRoadRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[17px] w-[2px] origin-top bg-gradient-to-b from-[#B88024] via-[#D9A441] to-[#FFE4A1]"
          />

          <div className="space-y-8">
            {PROCESS_STEPS.map((step, idx) => {
              const lit = idx <= activeStep;
              return (
                <div key={step.number} className="relative">
                  <span
                    className={`absolute -left-12 top-0.5 flex h-9 w-9 items-center justify-center rounded-full border font-display text-[11px] font-bold transition-all duration-300 ${
                      lit
                        ? 'border-[#FFE4A1] bg-[#D9A441] text-[#07090C]'
                        : 'border-white/20 bg-[#101318] text-[#A5A5A5]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <h3
                    className={`font-display text-lg font-semibold transition-colors ${
                      lit ? 'text-[#F5F3EE]' : 'text-[#F5F3EE]/70'
                    }`}
                  >
                    {t.journey.steps[idx]?.title || step.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#A5A5A5]">
                    <TypewriterText
                      mode="scrub"
                      text={t.journey.steps[idx]?.description || step.description}
                      hideCursorOnDone
                    />
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
