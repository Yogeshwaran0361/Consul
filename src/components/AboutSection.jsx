import { SOLD_BUSES } from '../data/buses';
import { useLanguage } from '../context/LanguageContext';
import TypewriterText from './motion/TypewriterText';
import ImageReveal from './motion/ImageReveal';
import ParallaxImage from './motion/ParallaxImage';

const PILLARS = [
  {
    title: 'Honest Valuation Guidance',
    text: 'Realistic pricing advice so owners and buyers move forward with clarity.',
  },
  {
    title: 'Direct Owner Connection',
    text: 'Genuine buyer-and-seller introductions without unnecessary intermediaries.',
  },
  {
    title: 'Support To Handover',
    text: 'Clear guidance through phone and WhatsApp from first message to completion.',
  },
];

/**
 * Premium Warm Ivory Editorial Introduction (#F5F1E8)
 * High-contrast respite between the dark 3D showroom and cinematic galleries.
 */
export default function AboutSection({ onOpenBus }) {
  const { t } = useLanguage();
  const featureBus =
    SOLD_BUSES.find((b) => b.id === 'kbl-kannappa') || SOLD_BUSES[0];

  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-[#F5F1E8] text-[#111418] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9A6E1C] uppercase">
            {t.about.eyebrow}
          </p>

          <h2 className="mt-4 font-display font-bold tracking-[-0.03em] leading-[1.02] text-[clamp(2.15rem,5vw,4.35rem)] text-[#111418]">
            <span className="block">{t.about.headingTop}</span>
            <span className="block text-[#9A6E1C]">
              {t.about.headingBottom}
            </span>
          </h2>

          <p className="mt-7 max-w-3xl text-lg sm:text-2xl leading-[1.48] font-normal text-[#2D3138]">
            <TypewriterText
              mode="scrub"
              tone="ivory"
              text={t.about.manifesto}
            />
          </p>

          <p className="mt-5 text-[15px] sm:text-base font-medium text-[#5A5F69]">
            <TypewriterText
              mode="auto"
              tone="ivory"
              text={t.about.typewriter}
              speed={44}
              startDelay={180}
              hideCursorOnDone
            />
          </p>
        </div>

        {/* Asymmetric Editorial Photo Spread */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => onOpenBus?.(featureBus)}
              data-cursor-label="VIEW"
              className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6E1C] rounded-2xl"
              aria-label={`Inspect ${featureBus.title} handover photograph`}
            >
              <ImageReveal direction="up" className="overflow-hidden rounded-2xl bg-[#E6DFD2] shadow-[0_24px_60px_rgba(17,20,24,0.16)]">
                <ParallaxImage
                  src={featureBus.images[0].src}
                  alt={featureBus.images[0].alt}
                  strength={4.5}
                  className="aspect-[4/4.2] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </ImageReveal>
              <div className="mt-3.5 flex items-center justify-between gap-4 text-xs">
                <span className="font-semibold text-[#111418]">
                  {featureBus.title}
                  {featureBus.registration ? ` · ${featureBus.registration}` : ''}
                </span>
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#9A6E1C] uppercase">
                  {t.storyLabels[featureBus.storyLabel] || featureBus.storyLabel}
                </span>
              </div>
            </button>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-8">
            {t.about.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="border-t border-[#111418]/18 pt-6 flex items-start gap-5"
              >
                <span className="font-display text-sm font-bold tracking-[0.14em] text-[#9A6E1C] tabular-nums pt-1">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111418]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 max-w-md text-[15px] sm:text-base leading-relaxed text-[#4E535E]">
                    <TypewriterText
                      mode="scrub"
                      tone="ivory"
                      text={pillar.text}
                      hideCursorOnDone
                    />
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
