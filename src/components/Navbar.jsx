import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons';

export default function Navbar({ onNavigate }) {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'showroom-3d', label: t.nav.showroom3d },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'success-stories', label: t.nav.stories },
    { id: 'sold-buses', label: t.nav.archive },
    { id: 'how-it-works', label: t.nav.journey },
    { id: 'faq', label: t.nav.faq },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = navItems.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate?.(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#07090C]/85 backdrop-blur-xl border-b border-white/[0.08] py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#07090C]/80 to-transparent py-4 sm:py-5 border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] rounded-md"
            aria-label={BUSINESS.name}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D9A441]/40 bg-[#11151B]/90 text-[#D9A441] transition-colors group-hover:border-[#D9A441] group-hover:bg-[#D9A441]/10">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <rect x="4" y="4" width="16" height="14" rx="3" />
                <path d="M4 12h16" />
                <circle cx="8" cy="15" r="1" fill="currentColor" />
                <circle cx="16" cy="15" r="1" fill="currentColor" />
                <path d="M7 18v2M17 18v2" />
              </svg>
            </div>
            <div className="leading-none">
              <span className="block font-display text-sm sm:text-base font-bold tracking-[0.18em] text-[#F5F3EE]">
                {BUSINESS.shortName}
              </span>
              <span className="mt-0.5 block text-[8.5px] sm:text-[9px] font-medium tracking-[0.2em] sm:tracking-[0.26em] text-[#D9A441] whitespace-nowrap">
                {BUSINESS.subtitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-4 2xl:gap-6"
            aria-label="Primary navigation"
          >
            {navItems.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`relative whitespace-nowrap py-1 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors duration-300 ${
                    isActive
                      ? 'text-[#F5F3EE]'
                      : 'text-[#9CA3AF] hover:text-[#F5F3EE]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-[#D9A441]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Compact EN | தமிழ் Language Switcher */}
            <div
              className="flex items-center rounded-full border border-white/15 bg-[#101318]/85 p-0.5 text-[10px] font-semibold"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === 'en'
                    ? 'bg-[#D9A441] text-[#07090C]'
                    : 'text-[#A5A5A5] hover:text-[#F5F3EE]'
                }`}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('ta')}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === 'ta'
                    ? 'bg-[#D9A441] text-[#07090C]'
                    : 'text-[#A5A5A5] hover:text-[#F5F3EE]'
                }`}
                aria-pressed={lang === 'ta'}
              >
                த
              </button>
            </div>

            <a
              href={BUSINESS.telHref}
              className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#D9A441]/50 hover:text-[#D9A441]"
              aria-label={`Call ${BUSINESS.mobileDisplay}`}
            >
              <Phone className="h-3.5 w-3.5 text-[#D9A441]" />
              <span className="hidden lg:inline tabular-nums">
                {BUSINESS.mobileDisplay}
              </span>
            </a>

            <a
              href={getWhatsAppUrl(BUSINESS.messages.sellBus)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#D9A441] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#07090C] transition-all duration-300 hover:bg-[#FFE4A1]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>{t.nav.sellCta}</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="xl:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#11151B]/80 text-[#F5F3EE] transition-colors hover:border-[#D9A441]/60 hover:text-[#D9A441]"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[#080A0D]/96 backdrop-blur-2xl xl:hidden flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between px-5 sm:px-8 py-5 border-b border-white/[0.08]">
              <div className="leading-none">
                <span className="block font-display text-base font-bold tracking-[0.18em] text-[#F5F3EE]">
                  {BUSINESS.shortName}
                </span>
                <span className="mt-0.5 block text-[9px] font-medium tracking-[0.3em] text-[#D9A441]">
                  {BUSINESS.subtitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F5F3EE] hover:border-[#D9A441] hover:text-[#D9A441]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 flex flex-col justify-between gap-8">
              <div className="flex flex-col divide-y divide-white/[0.06]">
                {navItems.map((link, idx) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35 }}
                    className={`flex items-center justify-between py-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight transition-colors ${
                      activeId === link.id ? 'text-[#D9A441]' : 'text-[#F5F3EE]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-5 w-5 opacity-60" />
                  </motion.a>
                ))}
              </div>

              <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                <a
                  href={getWhatsAppUrl(BUSINESS.messages.sellBus)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D9A441] px-6 py-4 text-sm font-bold tracking-[0.12em] uppercase text-[#080A0D]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Sell Your Bus on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS.telHref}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-[#F5F3EE] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#D9A441]" />
                  <span>{BUSINESS.mobileDisplay}</span>
                </a>
                <div className="flex items-center justify-center gap-4 pt-1">
                  <a
                    href={BUSINESS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#F5F3EE] hover:border-[#D9A441] hover:text-[#D9A441]"
                    aria-label="Visit Instagram"
                  >
                    <InstagramIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#F5F3EE] hover:border-[#D9A441] hover:text-[#D9A441]"
                    aria-label="Visit Facebook"
                  >
                    <FacebookIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
