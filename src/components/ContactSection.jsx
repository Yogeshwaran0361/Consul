import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { SOLD_BUSES } from '../data/buses';
import { useLanguage } from '../context/LanguageContext';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons';
import GoldenSparkleText from './motion/GoldenSparkleText';
import TypewriterText from './motion/TypewriterText';

export default function ContactSection() {
  const { t } = useLanguage();
  const bgBus = SOLD_BUSES.find((b) => b.id === 'nnl-blue') || SOLD_BUSES[0];

  const channels = [
    {
      label: t.contact.call,
      sub: BUSINESS.mobileDisplay,
      href: BUSINESS.telHref,
      external: false,
      icon: Phone,
      primary: false,
    },
    {
      label: t.contact.whatsapp,
      sub: t.contact.directChat,
      href: getWhatsAppUrl(BUSINESS.messages.default),
      external: true,
      icon: WhatsAppIcon,
      primary: true,
    },
    {
      label: t.contact.instagram,
      sub: BUSINESS.instagramHandle,
      href: BUSINESS.instagramUrl,
      external: true,
      icon: InstagramIcon,
      primary: false,
    },
    {
      label: t.contact.facebook,
      sub: t.contact.officialPage,
      href: BUSINESS.facebookUrl,
      external: true,
      icon: FacebookIcon,
      primary: false,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#07090C] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle Authentic Ambient Handover Backdrop + Golden Horizon */}
      <img
        src={bgBus.images[0].src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.14] blur-sm"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07090C] via-[#07090C]/82 to-[#07090C]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FFE4A1]/45 to-transparent"
      />
      <div
        className="pointer-events-none absolute left-1/2 bottom-[-140px] h-[460px] w-[680px] -translate-x-1/2 rounded-full bg-[#D9A441]/[0.14] blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 text-center">
        <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
          {t.contact.eyebrow}
        </p>

        <h2 className="mt-4 font-display font-bold uppercase tracking-[-0.03em] leading-[0.98] text-[clamp(2.1rem,5.4vw,4.8rem)] text-[#F5F3EE]">
          <span className="block">{t.contact.headingTop}</span>
          <GoldenSparkleText text={t.contact.headingGold} mode="entrance" />
        </h2>

        <p className="mt-5 text-[15px] sm:text-lg text-[#A5A5A5]">
          <TypewriterText
            mode="scrub"
            text={t.contact.typewriter}
          />
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <a
            href={BUSINESS.telHref}
            className="inline-block font-display text-[clamp(1.9rem,4.8vw,3.4rem)] font-bold tracking-[0.02em] text-[#F5F3EE] tabular-nums transition-colors hover:text-[#FFE4A1]"
          >
            {BUSINESS.mobileDisplay}
          </a>
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-[0.06em] text-[#FFE4A1]/90">
            <MapPin className="h-4 w-4 text-[#D9A441] shrink-0" />
            <span>{t.footer.region}</span>
          </p>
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
