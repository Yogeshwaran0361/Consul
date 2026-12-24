import { Phone, ArrowUpRight } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons';
import MagneticButton from './MagneticButton';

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
      label: 'Visit Instagram',
      sub: BUSINESS.instagramHandle,
      href: BUSINESS.instagramUrl,
      external: true,
      icon: InstagramIcon,
      primary: false,
    },
    {
      label: 'Visit Facebook',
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
      className="relative overflow-hidden bg-[#080A0D] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/35 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 bottom-[-180px] h-[540px] w-[760px] -translate-x-1/2 rounded-full bg-[#D9A441]/[0.1] blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
            Get In Touch
          </p>
          <h2 className="mt-4 font-display font-bold uppercase tracking-[-0.03em] leading-[0.98] text-[clamp(2.25rem,5.4vw,4.7rem)] text-[#F5F3EE]">
            Let&apos;s Find The Right{' '}
            <span className="text-gold-gradient block sm:inline">
              Destination For Your Bus.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg text-[#9CA3AF]">
            Looking to sell your bus or find your next vehicle? Let&apos;s
            connect and take the next step together.
          </p>

          {/* Prominent Clickable Phone Display */}
          <div className="mt-10">
            <a
              href={BUSINESS.telHref}
              className="group inline-flex flex-col items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] rounded-2xl px-4 py-2"
            >
              <span className="text-[10px] font-semibold tracking-[0.3em] text-[#9CA3AF] uppercase">
                Direct Consultation Line
              </span>
              <span className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold tracking-[0.02em] text-[#F5F3EE] tabular-nums transition-colors group-hover:text-[#D9A441]">
                {BUSINESS.mobileDisplay}
              </span>
            </a>
          </div>
        </div>

        {/* 4 Direct Action Buttons */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((ch) => {
            const Icon = ch.icon;
            return (
              <MagneticButton
                key={ch.label}
                as="a"
                href={ch.href}
                target={ch.external ? '_blank' : undefined}
                rel={ch.external ? 'noopener noreferrer' : undefined}
                strength={0.14}
                className={`group flex flex-col justify-between gap-6 rounded-2xl border p-6 text-left transition-all duration-300 ${
                  ch.primary
                    ? 'border-[#D9A441] bg-[#D9A441] text-[#080A0D] hover:bg-[#E8BC66] hover:shadow-[0_18px_48px_rgba(217,164,65,0.34)]'
                    : 'border-white/12 bg-[#11151B]/85 text-[#F5F3EE] hover:border-[#D9A441]/55 hover:bg-[#161B23]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      ch.primary
                        ? 'bg-[#080A0D]/15 text-[#080A0D]'
                        : 'border border-[#D9A441]/30 bg-[#D9A441]/10 text-[#D9A441]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      ch.primary ? 'text-[#080A0D]' : 'text-[#9CA3AF] group-hover:text-[#D9A441]'
                    }`}
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold leading-tight">
                    {ch.label}
                  </p>
                  <p
                    className={`mt-1 truncate text-xs tabular-nums ${
                      ch.primary ? 'text-[#080A0D]/80 font-medium' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {ch.sub}
                  </p>
                </div>
              </MagneticButton>
            );
          })}
        </div>
      </div>
    </section>
  );
}
