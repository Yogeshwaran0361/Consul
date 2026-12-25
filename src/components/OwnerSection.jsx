import { useRef, useState } from 'react';
import { ArrowUpRight, Image as ImageIcon, MapPin, Phone, Play, Video } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import GoldenSparkleText from './motion/GoldenSparkleText';
import TypewriterText from './motion/TypewriterText';
import { WhatsAppIcon } from './Icons';

/**
 * Beautiful Owner / Proprietor spotlight section near the end of the homepage.
 * Features the owner's direct speaking video (IV.mp4 optimized) by default
 * with a crisp Photo toggle and link to the standalone /owner page.
 */
export default function OwnerSection({ onOpenOwnerPage }) {
  const { t } = useLanguage();
  const [mode, setMode] = useState('video');
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlayVideo = () => {
    setMode('video');
    setPlaying(true);
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => {});
    });
  };

  return (
    <section
      id="owner"
      className="relative overflow-x-clip bg-[#101318] py-14 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-120px] top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#D9A441]/[0.08] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-16">
          {/* Owner Video Reel / Portrait Switcher */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="w-full max-w-[250px] sm:max-w-[295px] lg:max-w-[330px]">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[30px] border border-[#D9A441]/25 bg-gradient-to-br from-[#D9A441]/12 via-transparent to-transparent"
                />

                <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-[#07090C] shadow-[0_28px_80px_rgba(0,0,0,0.7)]">
                  {mode === 'video' ? (
                    <div className="relative aspect-[9/16] w-full bg-[#07090C]">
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
                          onClick={handlePlayVideo}
                          className="group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#07090C]/85 via-[#07090C]/20 to-[#07090C]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                          aria-label={t.owner.watchVideo}
                        >
                          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FFE4A1]/60 bg-[#D9A441] text-[#07090C] shadow-[0_12px_36px_rgba(217,164,65,0.5)] transition-transform duration-300 group-hover:scale-110">
                            <Play className="ml-1 h-7 w-7 fill-current" />
                          </span>
                          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D9A441]/45 bg-[#07090C]/80 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-[#FFE4A1] uppercase backdrop-blur-md">
                            <Video className="h-3.5 w-3.5 text-[#D9A441]" />
                            <span>
                              {t.owner.videoTab} · {BUSINESS.owner.videoDuration}
                            </span>
                          </span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenOwnerPage}
                      data-cursor-label="VIEW"
                      className="group relative block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                      aria-label={t.owner.viewProfile}
                    >
                      <div className="relative aspect-[3/3.9] overflow-hidden">
                        <img
                          src={BUSINESS.owner.photo}
                          alt={`${BUSINESS.owner.displayName} — ${BUSINESS.name}`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090C]/92 via-[#07090C]/35 to-transparent" />
                        <div className="absolute inset-x-4 bottom-4 text-left">
                          <span className="inline-block rounded-full border border-[#D9A441]/45 bg-[#07090C]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#FFE4A1] uppercase backdrop-blur-md">
                            {t.owner.badge}
                          </span>
                        </div>
                      </div>
                    </button>
                  )}
                </div>
              </div>

              {/* Compact Video / Photo Toggle */}
              <div className="relative z-10 mt-6 flex items-center justify-center gap-1.5 rounded-full border border-white/12 bg-[#07090C]/85 p-1 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setMode('video')}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                    mode === 'video'
                      ? 'bg-[#D9A441] text-[#07090C]'
                      : 'text-[#A5A5A5] hover:text-[#F5F3EE]'
                  }`}
                >
                  <Video className="h-3.5 w-3.5" />
                  <span>{t.owner.videoTab}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setMode('photo');
                  }}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                    mode === 'photo'
                      ? 'bg-[#D9A441] text-[#07090C]'
                      : 'text-[#A5A5A5] hover:text-[#F5F3EE]'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>{t.owner.photoTab}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Details & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
              {t.owner.eyebrow}
            </p>

            <h2 className="mt-4 font-display font-bold uppercase tracking-[-0.025em] leading-[1.06] text-[clamp(2.1rem,4.8vw,3.9rem)] text-[#F5F3EE]">
              <GoldenSparkleText
                text="K. SABARI, DME"
                mode="entrance"
                className="inline-block"
              />
            </h2>

            <p className="mt-2 text-sm sm:text-base font-medium tracking-[0.08em] text-[#D9A441] uppercase">
              {t.owner.role}
            </p>

            <p className="mt-5 mx-auto lg:mx-0 max-w-xl text-[15px] sm:text-lg leading-relaxed text-[#A5A5A5]">
              <TypewriterText
                mode="scrub"
                text={t.owner.bio}
                hideCursorOnDone
              />
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-[#F5F3EE]/85">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#D9A441] shrink-0" />
                <span>{t.footer.region}</span>
              </span>
              <a
                href={BUSINESS.telHref}
                className="inline-flex items-center gap-2 tabular-nums hover:text-[#FFE4A1] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#D9A441] shrink-0" />
                <span>{BUSINESS.mobileDisplay}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <a
                href={getWhatsAppUrl(
                  `Hello K. Sabari (${BUSINESS.name}), I visited your website and would like to speak regarding bus buying or selling.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#D9A441] px-7 py-3.5 text-xs font-bold tracking-[0.14em] uppercase text-[#07090C] transition-colors hover:bg-[#FFE4A1]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t.owner.chatBtn}</span>
              </a>

              <button
                type="button"
                onClick={onOpenOwnerPage}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#D9A441]/45 bg-[#07090C]/55 px-6 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#FFE4A1] transition-all hover:bg-[#D9A441]/12 hover:border-[#D9A441]"
              >
                <span>{t.owner.viewProfile}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
