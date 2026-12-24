import { Phone, ArrowUpRight } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons';
import GoldenSparkleText from './motion/GoldenSparkleText';
import TypewriterText from './motion/TypewriterText';

export default function ContactSection() {
  const channels = [
    {
      label: 'Call Now',
      sub: BUSINESS.mobileDisplay,
      href: BUSINESS.telHref,
      external: false,
      icon: Phone,
      primary: false,
    },
    {
      label: 'WhatsApp Us',
      sub: 'Direct Chat',
      href: getWhatsAppUrl(BUSINESS.messages.default),
      external: true,
      icon: WhatsAppIcon,
      primary: true,
    },
    {
      label: 'Instagram',
      sub: BUSINESS.instagramHandle,
      href: BUSINESS.instagramUrl,
      external: true,
      icon: InstagramIcon,
      primary: false,
    },
    {
      label: 'Facebook',
      sub: 'Official Page',
      href: BUSINESS.facebookUrl,
      external: true,
      icon: FacebookIcon,
      primary: false,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-x-clip bg-[#07090C] py-20 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 bottom-[-140px] h-[460px] w-[680px] -translate-x-1/2 rounded-full bg-[#D9A441]/[0.09] blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 text-center">
        <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
          Direct Contact
        </p>

        <h2 className="mt-4 font-display font-bold uppercase tracking-[-0.03em] leading-[0.98] text-[clamp(2.2rem,5.4vw,4.8rem)] text-[#F5F3EE]">
          <span className="block">Every Bus.</span>
          <GoldenSparkleText text="A New Journey." mode="entrance" />
        </h2>

        <p className="mt-5 text-[15px] sm:text-lg text-[#A5A5A5]">
          <TypewriterText
            text="Your next opportunity starts here."
            speed={38}
          />
        </p>

        <div className="mt-8">
          <a
            href={BUSINESS.telHref}
            className="inline-block font-display text-[clamp(1.9rem,4.8vw,3.4rem)] font-bold tracking-[0.02em] text-[#F5F3EE] tabular-nums transition-colors hover:text-[#FFE4A1]"
          >
            {BUSINESS.mobileDisplay}
          </a>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((ch) => {
            const Icon = ch.icon;
            return (
              <a
                key={ch.label}
                href={ch.href}
                target={ch.external ? '_blank' : undefined}
                rel={ch.external ? 'noopener noreferrer' : undefined}
                className={`group flex min-h-[68px] items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                  ch.primary
                    ? 'border-[#D9A441] bg-[#D9A441] text-[#07090C] hover:bg-[#FFE4A1]'
                    : 'border-white/12 bg-[#101318] text-[#F5F3EE] hover:border-[#D9A441]/55'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`h-5 w-5 shrink-0 ${
                      ch.primary ? 'text-[#07090C]' : 'text-[#D9A441]'
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold leading-tight">
                      {ch.label}
                    </p>
                    <p
                      className={`truncate text-[11px] tabular-nums ${
                        ch.primary ? 'text-[#07090C]/75' : 'text-[#A5A5A5]'
                      }`}
                    >
                      {ch.sub}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
