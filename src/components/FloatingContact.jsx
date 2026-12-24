import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Phone, X } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons';

export default function FloatingContact({ hidden = false }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  if (hidden) return null;

  const actions = [
    {
      label: t.floating.callNow,
      href: BUSINESS.telHref,
      icon: Phone,
      external: false,
      bg: 'bg-[#151921] text-[#F5F3EE] border-white/15 hover:border-[#D9A441] hover:text-[#FFE4A1]',
    },
    {
      label: t.floating.whatsappUs,
      href: getWhatsAppUrl(BUSINESS.messages.default),
      icon: WhatsAppIcon,
      external: true,
      bg: 'bg-[#1F8A50] text-white border-[#2AB369]/50 hover:bg-[#249E5B]',
    },
    {
      label: t.floating.instagram,
      href: BUSINESS.instagramUrl,
      icon: InstagramIcon,
      external: true,
      bg: 'bg-[#151921] text-[#F5F3EE] border-white/15 hover:border-[#D9A441] hover:text-[#FFE4A1]',
    },
    {
      label: t.floating.facebook,
      href: BUSINESS.facebookUrl,
      icon: FacebookIcon,
      external: true,
      bg: 'bg-[#151921] text-[#F5F3EE] border-white/15 hover:border-[#D9A441] hover:text-[#FFE4A1]',
    },
  ];

  return (
    <div className="flex fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex-col items-end gap-3 mb-[env(safe-area-inset-bottom,0px)]">
      <AnimatePresence>
        {open && (
          <div className="flex flex-col items-end gap-2.5 mb-1">
            {actions.map((action, idx) => {
              const Icon = action.icon;
              return (
                <motion.a
                  key={action.label}
                  href={action.href}
                  target={action.external ? '_blank' : undefined}
                  rel={action.external ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 12, scale: 0.88 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.88 }}
                  transition={{
                    delay: (actions.length - 1 - idx) * 0.04,
                    duration: 0.22,
                  }}
                  className="group flex items-center gap-2.5 focus:outline-none"
                  aria-label={action.label}
                >
                  <span className="rounded-full border border-white/10 bg-[#07090C]/92 px-3 py-1.5 text-[11px] font-medium text-[#F5F3EE] shadow-lg backdrop-blur-md">
                    {action.label}
                  </span>
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border shadow-[0_10px_28px_rgba(0,0,0,0.55)] transition-transform duration-200 group-hover:scale-105 ${action.bg}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </motion.a>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex h-14 w-14 items-center justify-center rounded-full border border-[#FFE4A1]/40 bg-[#D9A441] text-[#07090C] shadow-[0_14px_38px_rgba(217,164,65,0.42)] transition-all duration-300 hover:bg-[#FFE4A1] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE4A1] ${
          !open ? 'fab-pulse' : ''
        }`}
        aria-label={open ? t.floating.closeLabel : t.floating.openLabel}
        aria-expanded={open}
      >
        {open ? <X className="h-5 w-5" /> : <WhatsAppIcon className="h-6 w-6" />}
      </button>
    </div>
  );
}
