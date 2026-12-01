import { motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

interface WishLanternOverlayProps {
  wishText: string;
  onClose: () => void;
}

const COMPANION_LANTERNS = [
  { id: 1, left: '20%', delay: 0.4, duration: 9.5, scale: 0.58 },
  { id: 2, left: '78%', delay: 0.9, duration: 10.5, scale: 0.65 },
  { id: 3, left: '34%', delay: 1.5, duration: 11, scale: 0.45 },
  { id: 4, left: '66%', delay: 1.2, duration: 10, scale: 0.5 },
];

function SkyLanternSvg({ sizeClass = 'h-28 w-24' }: { sizeClass?: string }) {
  return (
    <svg viewBox="0 0 96 120" className={sizeClass} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="lanternGlow" cx="50%" cy="62%" r="55%">
          <stop offset="0%" stopColor="#FFF7DB" />
          <stop offset="52%" stopColor="#F7C78C" />
          <stop offset="100%" stopColor="#D48C94" />
        </radialGradient>
      </defs>
      {/* Outer warm aura */}
      <ellipse cx="48" cy="56" rx="44" ry="48" fill="#F7C78C" fillOpacity="0.22" />
      {/* Paper lantern dome */}
      <path
        d="M24 22 C24 8, 72 8, 72 22 L66 86 C66 92, 30 92, 30 86 Z"
        fill="url(#lanternGlow)"
        stroke="#FBE6C2"
        strokeWidth="1.2"
      />
      {/* Delicate vertical ribs */}
      <path d="M48 12 L48 90" stroke="#FFF4D8" strokeOpacity="0.45" strokeWidth="1" />
      <path d="M35 16 L38 88" stroke="#FFF4D8" strokeOpacity="0.35" strokeWidth="0.9" />
      <path d="M61 16 L58 88" stroke="#FFF4D8" strokeOpacity="0.35" strokeWidth="0.9" />
      {/* Rim & warm inner flame */}
      <ellipse cx="48" cy="88" rx="17" ry="4" fill="#B56A73" fillOpacity="0.55" />
      <ellipse cx="48" cy="84" rx="5" ry="7" fill="#FFFDF4" />
    </svg>
  );
}

export function WishLanternOverlay({ wishText, onClose }: WishLanternOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Thả đèn trời điều ước tuổi 26"
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden px-6 py-10 text-center"
      style={{
        background:
          'linear-gradient(180deg, #2D2330 0%, #5B3C4B 40%, #B77782 76%, #E8B89A 100%)',
      }}
    >
      {/* Twinkling quiet stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[
          [14, 15],
          [28, 24],
          [42, 12],
          [62, 18],
          [76, 26],
          [86, 14],
          [22, 36],
          [70, 38],
        ].map(([x, y], i) => (
          <motion.span
            key={i}
            animate={{ opacity: [0.25, 0.9, 0.25] }}
            transition={{ duration: 2.6 + i * 0.3, repeat: Infinity }}
            style={{ left: `${x}%`, top: `${y}%` }}
            className="absolute h-1 w-1 rounded-full bg-[#FFF7DF]"
          />
        ))}
      </div>

      {/* Top dismiss button */}
      <div className="relative z-20 flex w-full max-w-2xl justify-end">
        <button
          type="button"
          onClick={onClose}
          aria-label="Quay lại bức thư"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs text-[#FFF7ED] backdrop-blur-sm hover:bg-white/20"
        >
          <span>Quay lại lá thư</span>
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Companion soft background lanterns */}
      {COMPANION_LANTERNS.map((l) => (
        <motion.div
          key={l.id}
          initial={{ y: '42vh', opacity: 0 }}
          animate={{ y: '-55vh', opacity: [0, 0.8, 0.85, 0] }}
          transition={{ duration: l.duration, delay: l.delay, ease: 'easeOut' }}
          style={{ left: l.left, scale: l.scale }}
          className="pointer-events-none absolute bottom-10 z-10 -translate-x-1/2"
        >
          <SkyLanternSvg sizeClass="h-24 w-20" />
        </motion.div>
      ))}

      {/* Main Hero Sky Lantern carrying Hồng Vân's 26th wish */}
      <motion.div
        initial={{ y: 120, opacity: 0, scale: 0.9 }}
        animate={{ y: -42, opacity: 1, scale: 1 }}
        transition={{ duration: 3.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-20 flex max-w-lg flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <SkyLanternSvg sizeClass="h-36 w-32 drop-shadow-[0_0_28px_rgba(247,199,140,0.65)]" />
        </motion.div>

        <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.28em] text-[#FCE4BE] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Điều ước tuổi 26 đang bay lên bầu trời hoàng hôn</span>
        </p>

        <p className="mt-3 font-handwriting text-2xl leading-relaxed text-[#FFFDF8] sm:text-3xl">
          “{wishText}”
        </p>
      </motion.div>

      {/* Misty Highland Mountain Silhouette at bottom */}
      <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 left-0 z-10">
        <svg viewBox="0 0 1440 220" className="h-32 w-full sm:h-44" preserveAspectRatio="none">
          <path
            d="M0 155 C240 80, 420 120, 680 78 C940 36, 1180 110, 1440 70 L1440 220 L0 220 Z"
            fill="#3B2936"
            fillOpacity="0.65"
          />
          <path
            d="M0 185 C300 125, 540 160, 860 125 C1140 94, 1300 148, 1440 132 L1440 220 L0 220 Z"
            fill="#241922"
            fillOpacity="0.88"
          />
        </svg>
      </div>

      <p className="relative z-20 text-xs text-[#FFF7ED]/75">
        Chạm nhẹ bất kỳ đâu để quay lại bức thư của anh
      </p>
    </motion.div>
  );
}
