import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import {
  CallBrandIcon,
  FacebookBrandIcon,
  InstagramBrandIcon,
  WhatsAppBrandIcon,
} from './Icons';

export default function FloatingContact({ hidden = false }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  if (hidden) return null;

  const actions = [
    {
      label: t.floating.callNow,
      href: BUSINESS.telHref,
      icon: CallBrandIcon,
      external: false,
      className: 'text-white border-white/25',
      style: {
        background: 'linear-gradient(135deg, #229BFF 0%, #0066E0 100%)',
      },
      iconSize: 'h-[26px] w-[26px]',
    },
    {
      label: t.floating.whatsappUs,
      href: getWhatsAppUrl(BUSINESS.messages.default),
      icon: WhatsAppBrandIcon,
      external: true,
      className: 'text-white border-white/25',
      style: {
        background: '#25D366',
      },
      iconSize: 'h-[27px] w-[27px]',
    },
    {
      label: t.floating.instagram,
      href: BUSINESS.instagramUrl,
      icon: InstagramBrandIcon,
      external: true,
      className: 'text-white border-white/25',
      style: {
        background:
          'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
      },
      iconSize: 'h-[26px] w-[26px]',
    },
    {
      label: t.floating.facebook,
      href: BUSINESS.facebookUrl,
      icon: FacebookBrandIcon,
      external: true,
      className: 'text-white border-white/25',
      style: {
        background: '#1877F2',
      },
      iconSize: 'h-[27px] w-[27px]',
    },
  ];

  return (
    <div className="flex fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex-col items-end gap-3 mb-[env(safe-area-inset-bottom,0px)]">
      <AnimatePresence>
        {open && (
          <div className="flex flex-col items-end gap-3 mb-1">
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
                  className="group flex items-center gap-3 focus:outline-none"
                  aria-label={action.label}
                >
                  <span className="rounded-full border border-white/15 bg-[#07090C]/92 px-3.5 py-2 text-[12px] font-medium text-[#F5F3EE] shadow-lg backdrop-blur-md">
                    {action.label}
                  </span>
                  <span
                    style={action.style}
                    className={`flex h-[52px] w-[52px] items-center justify-center rounded-full border shadow-[0_10px_28px_rgba(0,0,0,0.55)] transition-transform duration-200 group-hover:scale-110 ${action.className}`}
                  >
                    <Icon className={action.iconSize} />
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
        className={`flex h-[60px] w-[60px] items-center justify-center rounded-full border border-[#FFE4A1]/45 bg-[#D9A441] text-[#07090C] shadow-[0_14px_38px_rgba(217,164,65,0.45)] transition-all duration-300 hover:bg-[#FFE4A1] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE4A1] ${
          !open ? 'fab-pulse' : ''
        }`}
        aria-label={open ? t.floating.closeLabel : t.floating.openLabel}
        aria-expanded={open}
      >
        {open ? (
          <X className="h-6 w-6 stroke-[2.2]" />
        ) : (
          <WhatsAppBrandIcon className="h-[30px] w-[30px]" />
        )}
      </button>
    </div>
  );
}
