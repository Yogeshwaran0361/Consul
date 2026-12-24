import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SOLD_BUSES } from '../data/buses';
import { useLanguage } from '../context/LanguageContext';
import ImageReveal from './motion/ImageReveal';

gsap.registerPlugin(ScrollTrigger);

/**
 * Signature oversized outlined typography campaign scene.
 * Authentic Sri Rengha night handover sits cleanly within the composition
 * without obscuring any customers or bus details.
 */
export default function DestinationBanner({ onOpenBus }) {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const topWordRef = useRef(null);
  const bottomWordRef = useRef(null);
  const bus = SOLD_BUSES.find((b) => b.id === 'sri-rengha') || SOLD_BUSES[1];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        topWordRef.current,
        { xPercent: -6 },
        {
          xPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        bottomWordRef.current,
        { xPercent: 6 },
        {
          xPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="The Next Destination campaign showcase"
      className="relative overflow-hidden bg-[#07090C] py-20 sm:py-28 lg:py-36"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Outlined Word */}
        <p
          ref={topWordRef}
          aria-hidden="true"
          className="pointer-events-none select-none font-display font-bold uppercase tracking-[-0.03em] leading-[0.88] text-[clamp(3.2rem,14vw,12rem)] text-outline-gold whitespace-nowrap text-left"
        >
          {t.destination.topWord}
        </p>

        {/* Centered Authentic Handover Print */}
        <div className="relative z-10 my-[-0.6rem] sm:my-[-1.8rem] lg:my-[-2.6rem] flex justify-center">
          <button
            type="button"
            onClick={() => onOpenBus?.(bus)}
            data-cursor-label="VIEW"
            className="group relative w-full max-w-[440px] lg:max-w-[470px] overflow-hidden rounded-3xl bg-[#101318] shadow-[0_38px_100px_rgba(0,0,0,0.82)] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
            aria-label={`View ${bus.title} handover photograph`}
          >
            <ImageReveal direction="up">
              <div className="relative aspect-[4/4.6] overflow-hidden">
                <img
                  src={bus.images[0].src}
                  alt={bus.images[0].alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07090C]/90 to-transparent" />
                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-[#FFE4A1] uppercase">
                      {t.storyLabels[bus.storyLabel] || bus.storyLabel}
                    </p>
                    <p className="font-display text-lg font-bold text-[#F5F3EE]">
                      {bus.title}
                    </p>
                  </div>
                  <span className="text-[11px] font-medium text-[#F5F3EE]/80">
                    {t.categories[bus.category] || bus.category}
                  </span>
                </div>
              </div>
            </ImageReveal>
          </button>
        </div>

        {/* Bottom Solid + Gold Outlined Word */}
        <p
          ref={bottomWordRef}
          aria-hidden="true"
          className="pointer-events-none select-none font-display font-bold uppercase tracking-[-0.03em] leading-[0.88] text-[clamp(2.8rem,12.2vw,10.8rem)] text-outline-ivory whitespace-nowrap text-right mt-2 sm:mt-0"
        >
          {t.destination.bottomWord}
        </p>
      </div>
    </section>
  );
}
