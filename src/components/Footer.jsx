import { Phone } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons';

export default function Footer({ onNavigate, onOpenOwner }) {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'showroom-3d', label: t.nav.showroom3d },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'success-stories', label: t.nav.stories },
    { id: 'sold-buses', label: t.nav.archive },
    { id: 'how-it-works', label: t.nav.journey },
    { id: 'faq', label: t.nav.faq },
    { id: 'owner-page', label: t.nav.owner, isRoute: true },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#050608] pt-14 pb-8">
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
              {t.footer.description}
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
              {t.footer.quickNav}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6">
              {navItems.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.isRoute ? '/owner' : `#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.isRoute) onOpenOwner?.();
                      else onNavigate?.(link.id);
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
              {t.footer.directContact}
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
              {t.footer.region}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/[0.06] pt-5 text-xs text-[#A5A5A5] sm:flex-row">
          <p>&copy; {year} {BUSINESS.name}. {t.footer.rights}</p>
          <p className="text-[11px] tracking-[0.12em] uppercase text-[#A5A5A5]/75">
            {t.footer.tag}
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
