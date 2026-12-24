import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/buses';
import AnimatedHeading from './motion/AnimatedHeading';

gsap.registerPlugin(ScrollTrigger);

export default function JourneyTimeline() {
  const sectionRef = useRef(null);
  const desktopRoadRef = useRef(null);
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

      mm.add('(min-width: 1024px)', () => {
        if (!desktopRoadRef.current) return;
        gsap.fromTo(
          desktopRoadRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.journey-desktop',
              start: 'top 76%',
              end: 'bottom 52%',
              scrub: 0.55,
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
              scrub: 0.5,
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

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#07090C] py-20 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/30 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
            The Journey Road
          </p>
          <AnimatedHeading className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.0] text-[clamp(2rem,4.4vw,3.6rem)] text-[#F5F3EE]">
            Selling Your Bus,{' '}
            <span className="text-gold-gradient">Simplified.</span>
          </AnimatedHeading>
        </div>

        {/* Desktop Illuminated Horizontal Road */}
        <div className="journey-desktop hidden lg:block relative mt-16">
          {/* Dashed Asphalt Road Base */}
          <div
            aria-hidden="true"
            className="absolute top-[23px] left-6 right-6 h-[2px] border-t-2 border-dashed border-white/15"
          />
          {/* Illuminated Golden Road Progress */}
          <div
            ref={desktopRoadRef}
            aria-hidden="true"
            className="absolute top-[23px] left-6 right-6 h-[2px] origin-left bg-gradient-to-r from-[#B88024] via-[#D9A441] to-[#FFE4A1] shadow-[0_0_16px_rgba(255,228,161,0.75)]"
          />

          <div className="grid grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step, idx) => {
              const lit = idx <= activeStep;
              return (
                <div key={step.number} className="relative">
                  <div
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border font-display text-xs font-bold tracking-[0.08em] transition-all duration-300 ${
                      lit
                        ? 'border-[#FFE4A1] bg-[#D9A441] text-[#07090C] shadow-[0_0_24px_rgba(217,164,65,0.45)]'
                        : 'border-white/20 bg-[#101318] text-[#A5A5A5]'
                    }`}
                  >
                    {step.number}
                  </div>
                  <h3
                    className={`mt-6 font-display text-lg font-semibold transition-colors duration-300 ${
                      lit ? 'text-[#F5F3EE]' : 'text-[#F5F3EE]/65'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                    {step.description}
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
            className="absolute top-2 bottom-2 left-[17px] w-[2px] origin-top bg-gradient-to-b from-[#B88024] via-[#D9A441] to-[#FFE4A1] shadow-[0_0_12px_rgba(255,228,161,0.65)]"
          />

          <div className="space-y-8">
            {PROCESS_STEPS.map((step, idx) => {
              const lit = idx <= activeStep;
              return (
                <div key={step.number} className="relative">
                  <span
                    className={`absolute -left-12 top-0.5 flex h-9 w-9 items-center justify-center rounded-full border font-display text-[11px] font-bold transition-all duration-300 ${
                      lit
                        ? 'border-[#FFE4A1] bg-[#D9A441] text-[#07090C] shadow-[0_0_18px_rgba(217,164,65,0.45)]'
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
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#A5A5A5]">
                    {step.description}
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
