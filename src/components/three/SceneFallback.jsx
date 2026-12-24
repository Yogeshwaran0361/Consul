import { SOLD_BUSES } from '../../data/buses';

/**
 * Immediate static photographic fallback shown while 3D WebGL loads
 * or permanently when WebGL is unavailable.
 */
export default function SceneFallback({ label = 'Authentic Handover Showcase', className = '' }) {
  const heroPhoto = SOLD_BUSES[0];

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#07090C] ${className}`}
    >
      <img
        src={heroPhoto.images[0].src}
        alt={heroPhoto.images[0].alt}
        className="h-full w-full object-cover object-[50%_22%] opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090C] via-[#07090C]/35 to-[#07090C]/55"
      />
      <div className="absolute bottom-4 left-4 rounded-full bg-[#07090C]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#FFE4A1] uppercase backdrop-blur-md">
        {label}
      </div>
    </div>
  );
}
