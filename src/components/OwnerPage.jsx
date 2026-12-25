import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Award, MapPin, Phone, Play, Video } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import GoldenSparkleText from './motion/GoldenSparkleText';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons';

/**
 * Dedicated small standalone Owner Profile Page (/owner).
 * Clean, dignified, direct-contact showcase for K. SABARI, DME.
 */
export default function OwnerPage({ onBack }) {
  const { t, lang, setLang } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlay = () => {
    setPlaying(true);
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => {});
    });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const prevTitle = document.title;
    document.title = `${BUSINESS.owner.displayName} — Owner | Sri Sabari Consulting Karaikudi`;
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const links = [
    {
      label: t.contact.call,
      sub: BUSINESS.mobileDisplay,
      href: BUSINESS.telHref,
      external: false,
      icon: Phone,
      primary: false,
    },
    {
      label: t.owner.chatBtn,
      sub: 'WhatsApp',
      href: getWhatsAppUrl(
        `Hello K. Sabari (${BUSINESS.name}), I viewed your owner profile and would like to connect regarding used bus consultancy.`
      ),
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
    <div className="min-h-screen bg-[#07090C] text-[#F5F3EE] flex flex-col">
      {/* Compact Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#07090C]/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8 py-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase text-[#F5F3EE] transition-colors hover:border-[#D9A441] hover:text-[#FFE4A1]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.owner.backHome}</span>
          </button>

          <div className="flex items-center rounded-full border border-white/15 bg-[#101318] p-0.5 text-[10px] font-semibold">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'en' ? 'bg-[#D9A441] text-[#07090C]' : 'text-[#A5A5A5]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ta')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'ta' ? 'bg-[#D9A441] text-[#07090C]' : 'text-[#A5A5A5]'
              }`}
            >
              த
            </button>
          </div>
        </div>
      </header>

      {/* Main Profile Card */}
      <main className="relative flex-1 overflow-x-clip py-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 h-[440px] w-[620px] rounded-full bg-[#D9A441]/[0.09] blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-[1040px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 rounded-[28px] border border-white/12 bg-[#101318]/85 p-6 sm:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.72)] backdrop-blur-md"
          >
            {/* Large Crisp Owner Portrait */}
            <div className="md:col-span-5 mx-auto w-full max-w-[240px] sm:max-w-[300px] md:max-w-none">
              <div className="overflow-hidden rounded-2xl border border-[#D9A441]/30 bg-[#07090C] shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
                <img
                  src={BUSINESS.owner.photo}
                  alt={`${BUSINESS.owner.displayName} — ${BUSINESS.name}`}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Owner Information */}
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D9A441]/35 bg-[#D9A441]/10 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#FFE4A1] uppercase">
                <img
                  src="/icon-192x192.png"
                  alt=""
                  className="h-4 w-4 rounded-sm object-cover"
                />
                <span>{t.owner.badge}</span>
              </div>

              <h1 className="mt-5 font-display font-bold uppercase tracking-[-0.025em] leading-[1.06] text-[clamp(2rem,4.6vw,3.5rem)] text-[#F5F3EE]">
                <GoldenSparkleText
                  text="K. SABARI, DME"
                  mode="entrance"
                  immediate
                  delay={0.12}
                />
              </h1>

              <p className="mt-2 inline-flex items-center gap-2 text-base sm:text-lg font-semibold tracking-[0.06em] text-[#FFE4A1]">
                <Award className="h-4 w-4 text-[#D9A441]" />
                <span>{t.owner.role}</span>
              </p>

              <p className="mt-1 text-sm font-medium text-[#A5A5A5]">
                {BUSINESS.name}
              </p>

              <p className="mt-6 text-[15px] sm:text-base leading-relaxed text-[#F5F3EE]/85">
                {t.owner.pageIntro}
              </p>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#F5F3EE]/88">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A441]" />
                  <span>{t.footer.region}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#D9A441]" />
                  <a
                    href={BUSINESS.telHref}
                    className="font-semibold tabular-nums hover:text-[#FFE4A1]"
                  >
                    {BUSINESS.mobileDisplay}
                  </a>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {links.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className={`group flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                        item.primary
                          ? 'border-[#D9A441] bg-[#D9A441] text-[#07090C] hover:bg-[#FFE4A1]'
                          : 'border-white/12 bg-[#07090C]/70 text-[#F5F3EE] hover:border-[#D9A441]/55'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            item.primary ? 'text-[#07090C]' : 'text-[#D9A441]'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold leading-tight">
                            {item.label}
                          </p>
                          <p
                            className={`truncate text-[11px] tabular-nums ${
                              item.primary ? 'text-[#07090C]/75' : 'text-[#A5A5A5]'
                            }`}
                          >
                            {item.sub}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Direct Speaking Video Showcase */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 rounded-[28px] border border-white/12 bg-[#101318]/85 p-6 sm:p-10 shadow-[0_28px_80px_rgba(0,0,0,0.65)] backdrop-blur-md"
          >
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-5 mx-auto w-full max-w-[250px] sm:max-w-[280px] md:max-w-[300px]">
                <div className="relative overflow-hidden rounded-2xl border border-[#D9A441]/35 bg-[#07090C] shadow-[0_20px_60px_rgba(0,0,0,0.65)] aspect-[9/16]">
                  <video
                    ref={videoRef}
                    src={BUSINESS.owner.video}
                    poster={BUSINESS.owner.videoPoster}
                    controls={playing}
                    playsInline
                    preload="metadata"
                    onEnded={() => setPlaying(false)}
                    onPlay={() => setPlaying(true)}
                    className="h-full w-full object-cover"
                    aria-label={t.owner.videoTitle}
                  />
                  {!playing && (
                    <button
                      type="button"
                      onClick={handlePlay}
                      className="group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#07090C]/85 via-[#07090C]/20 to-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                      aria-label={t.owner.watchVideo}
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FFE4A1]/60 bg-[#D9A441] text-[#07090C] shadow-[0_12px_34px_rgba(217,164,65,0.5)] transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-1 h-7 w-7 fill-current" />
                      </span>
                      <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#D9A441]/45 bg-[#07090C]/80 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-[#FFE4A1] uppercase backdrop-blur-md">
                        <Video className="h-3.5 w-3.5 text-[#D9A441]" />
                        <span>
                          {t.owner.videoTab} · {BUSINESS.owner.videoDuration}
                        </span>
                      </span>
                    </button>
                  )}
                </div>
              </div>

              <div className="md:col-span-7 text-center md:text-left">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.26em] text-[#D9A441] uppercase">
                  <Video className="h-3.5 w-3.5" />
                  <span>{t.owner.videoTab}</span>
                </p>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#F5F3EE]">
                  {t.owner.videoTitle}
                </h2>
                <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#A5A5A5]">
                  {t.owner.videoCaption}
                </p>
                <button
                  type="button"
                  onClick={handlePlay}
                  className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#D9A441] px-6 py-3 text-xs font-bold tracking-[0.12em] uppercase text-[#07090C] transition-colors hover:bg-[#FFE4A1]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{t.owner.watchVideo}</span>
                </button>
              </div>
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
}
