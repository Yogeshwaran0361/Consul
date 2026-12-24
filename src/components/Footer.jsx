import { Phone } from 'lucide-react';
import { BUSINESS, NAV_LINKS, getWhatsAppUrl } from '../config/business';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons';

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#050608] pt-14 pb-24 md:pb-8">
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="leading-none">
              <span className="block font-display text-2xl font-bold tracking-[0.18em] text-[#F5F3EE]">
                {BUSINESS.shortName}
              </span>
              <span className="mt-1 block text-[10px] font-semibold tracking-[0.34em] text-[#D9A441]">
                {BUSINESS.subtitle}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A5A5A5]">
              Every Bus. A New Journey. Authentic used bus buying, selling and
              consultancy with direct communication.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={getWhatsAppUrl(BUSINESS.messages.default)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-[#101318] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-[#101318] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-[#101318] text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
                aria-label="Facebook"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#D9A441] uppercase">
              Quick Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.(link.id);
                    }}
                    className="text-sm text-[#A5A5A5] transition-colors hover:text-[#F5F3EE]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#D9A441] uppercase">
              Direct Contact
            </p>
            <a
              href={BUSINESS.telHref}
              className="mt-4 inline-flex items-center gap-2.5 text-base font-semibold text-[#F5F3EE] tabular-nums transition-colors hover:text-[#FFE4A1]"
            >
              <Phone className="h-4 w-4 text-[#D9A441]" />
              <span>{BUSINESS.mobileDisplay}</span>
            </a>
            <p className="mt-2.5 text-xs text-[#A5A5A5] break-all">
              {BUSINESS.instagramHandle}
            </p>
            <p className="mt-1.5 text-xs text-[#A5A5A5]">
              {BUSINESS.regionLabel}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/[0.06] pt-5 text-xs text-[#A5A5A5] sm:flex-row">
          <p>&copy; {year} {BUSINESS.name}. All rights reserved.</p>
          <p className="text-[11px] tracking-[0.12em] uppercase text-[#A5A5A5]/75">
            Authentic Handover Portfolio
          </p>
        </div>
      </div>

      <div
        className="pointer-events-none select-none overflow-hidden pt-6 text-center"
        aria-hidden="true"
      >
        <p className="font-display font-bold uppercase tracking-[0.14em] leading-none text-[clamp(2.8rem,13vw,12rem)] text-white/[0.024] whitespace-nowrap">
          {BUSINESS.shortName}
        </p>
      </div>
    </footer>
  );
}
