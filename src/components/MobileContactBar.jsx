import { Phone } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons';

/**
 * Compact permanent mobile bottom contact bar.
 * Ensures effortless one-thumb contact for WhatsApp, Instagram, and Facebook visitors.
 */
export default function MobileContactBar({ hidden = false }) {
  if (hidden) return null;
  return (
    <nav
      aria-label="Quick mobile contact bar"
      className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-white/12 bg-[#07090C]/92 backdrop-blur-xl safe-pb"
    >
      <div className="grid grid-cols-4 gap-1 px-2 py-2">
        <a
          href={BUSINESS.telHref}
          className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl text-[#F5F3EE] active:bg-white/10"
          aria-label="Call Sri Sabari Bus Consulting"
        >
          <Phone className="h-4 w-4 text-[#D9A441]" />
          <span className="text-[10px] font-medium tracking-wide">Call</span>
        </a>

        <a
          href={getWhatsAppUrl(BUSINESS.messages.default)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl bg-[#D9A441] text-[#07090C] shadow-[0_6px_18px_rgba(217,164,65,0.35)] active:bg-[#FFE4A1]"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span className="text-[10px] font-bold tracking-wide">WhatsApp</span>
        </a>

        <a
          href={BUSINESS.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl text-[#F5F3EE] active:bg-white/10"
          aria-label="Open Instagram profile"
        >
          <InstagramIcon className="h-4 w-4 text-[#D9A441]" />
          <span className="text-[10px] font-medium tracking-wide">Instagram</span>
        </a>

        <a
          href={BUSINESS.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl text-[#F5F3EE] active:bg-white/10"
          aria-label="Open Facebook page"
        >
          <FacebookIcon className="h-4 w-4 text-[#D9A441]" />
          <span className="text-[10px] font-medium tracking-wide">Facebook</span>
        </a>
      </div>
    </nav>
  );
}
