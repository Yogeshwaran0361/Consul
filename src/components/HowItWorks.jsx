import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/buses';
import { getWhatsAppUrl, BUSINESS } from '../config/business';
import { WhatsAppIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);
  const desktopLineRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Desktop horizontal scrub line
      if (desktopLineRef.current) {
        gsap.fromTo(
          desktopLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-desktop',
              start: 'top 78%',
              end: 'bottom 52%',
              scrub: 0.6,
            },
          }
        );
      }

      // Mobile vertical scrub line
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-mobile',
              start: 'top 78%',
              end: 'bottom 55%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.step-card-anim', {
        y: 30,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080A0D] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9A441]/[0.035] blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              How It Works
            </p>
            <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.0] text-[clamp(2rem,4.3vw,3.7rem)] text-[#F5F3EE]">
              Selling Your Bus,{' '}
              <span className="text-gold-gradient">Simplified.</span>
            </h2>
          </div>
          <a
            href={getWhatsAppUrl(BUSINESS.messages.sellBus)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#D9A441]/40 bg-[#D9A441]/10 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5E2B3] transition-all duration-300 hover:bg-[#D9A441] hover:text-[#080A0D]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>Start Step 01 Now</span>
          </a>
        </div>

        {/* Desktop Scroll-Controlled Horizontal Timeline */}
        <div className="timeline-desktop hidden lg:block relative mt-20">
          {/* Base rail */}
          <div
            className="absolute top-[27px] left-6 right-6 h-[2px] bg-white/10"
            aria-hidden="true"
          />
          {/* Animated gold rail */}
          <div
            ref={desktopLineRef}
            className="absolute top-[27px] left-6 right-6 h-[2px] origin-left bg-gradient-to-r from-[#B88024] via-[#D9A441] to-[#F5E2B3] shadow-[0_0_12px_rgba(217,164,65,0.65)]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="step-card-anim relative pt-1">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#D9A441]/55 bg-[#0B0E13] font-display text-sm font-bold tracking-[0.08em] text-[#D9A441] shadow-[0_0_24px_rgba(217,164,65,0.16)]">
                  {step.number}
                </div>
                <div className="mt-7 rounded-2xl border border-white/[0.08] bg-[#11151B]/75 p-5 transition-all duration-300 hover:border-[#D9A441]/40 hover:bg-[#161B23]">
                  <h3 className="font-display text-lg font-semibold text-[#F5F3EE]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="timeline-mobile relative mt-14 lg:hidden pl-10">
          <div
            className="absolute top-2 bottom-2 left-[19px] w-[2px] bg-white/10"
            aria-hidden="true"
          />
          <div
            ref={progressLineRef}
            className="absolute top-2 bottom-2 left-[19px] w-[2px] origin-top bg-gradient-to-b from-[#D9A441] via-[#E8BC66] to-[#B88024]"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="step-card-anim relative">
                <div className="absolute -left-10 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-[#D9A441]/60 bg-[#080A0D] font-display text-xs font-bold text-[#D9A441]">
                  {step.number}
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-[#11151B]/85 p-5">
                  <h3 className="font-display text-lg font-semibold text-[#F5F3EE]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
