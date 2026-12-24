import { SOLD_BUSES } from '../data/buses';
import GoldenSparkleText from './motion/GoldenSparkleText';
import ScrollFillText from './motion/ScrollFillText';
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

export default function AboutSection({ onOpenBus }) {
  const featureBus =
    SOLD_BUSES.find((b) => b.id === 'kbl-kannappa') || SOLD_BUSES[0];

  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-[#101318] py-20 sm:py-28 lg:py-32"
    >
      {/* Seamless top blend from hero */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#07090C] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Scene 2 & 3: Scroll-Illuminated Manifesto */}
        <div className="max-w-5xl">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
            Sri Sabari Bus Consulting
          </p>

          <h2 className="mt-4 font-display font-bold uppercase tracking-[-0.025em] leading-[1.02] text-[clamp(2rem,4.6vw,4rem)] text-[#F5F3EE]">
            More Than A Sale.{' '}
            <GoldenSparkleText
              text="A Better Way Forward."
              mode="scrub"
              className="block sm:inline"
            />
          </h2>

          <ScrollFillText
            text="Every bus carries years of work and deserves the right next owner. We help sellers present their vehicles properly, connect with serious buyers, and complete every transaction with confidence."
            highlightWords={['right', 'serious', 'confidence.']}
            className="mt-7 max-w-3xl text-lg sm:text-2xl leading-[1.45] font-normal text-[#F5F3EE]"
          />

          <p className="mt-5 text-[15px] sm:text-base text-[#A5A5A5]">
            <TypewriterText
              text="Connecting owners with the right buyers."
              speed={38}
              startDelay={150}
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
              className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] rounded-2xl"
              aria-label={`Inspect ${featureBus.title} handover photograph`}
            >
              <ImageReveal direction="up" className="overflow-hidden rounded-2xl bg-[#07090C]">
                <ParallaxImage
                  src={featureBus.images[0].src}
                  alt={featureBus.images[0].alt}
                  strength={5}
                  className="aspect-[4/4.2] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </ImageReveal>
              <div className="mt-3.5 flex items-center justify-between gap-4 text-xs">
                <span className="font-medium text-[#F5F3EE]">
                  {featureBus.title}
                  {featureBus.registration ? ` · ${featureBus.registration}` : ''}
                </span>
                <span className="text-[11px] font-medium tracking-[0.16em] text-[#D9A441] uppercase">
                  {featureBus.storyLabel}
                </span>
              </div>
            </button>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-8">
            {PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="border-t border-white/[0.12] pt-6 flex items-start gap-5"
              >
                <span className="font-display text-sm font-semibold tracking-[0.14em] text-[#D9A441] tabular-nums pt-1">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F3EE]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 max-w-md text-[15px] sm:text-base leading-relaxed text-[#A5A5A5]">
                    {pillar.text}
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
