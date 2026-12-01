import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles, X } from 'lucide-react';
import { toast } from 'sonner';
import { audioEngine } from '../lib/audioEngine';

interface BouquetFinaleOverlayProps {
  onGentleBurst: () => void;
  onClose: () => void;
  onReplayFromSplash: () => void;
}

interface RoseSpec {
  id: number;
  cx: number;
  cy: number;
  r: number;
  outer: string;
  mid: string;
  inner: string;
  delay: number;
}

const BOUQUET_ROSES: RoseSpec[] = [
  // Back / upper halo roses
  { id: 1, cx: 148, cy: 138, r: 28, outer: '#F7D7DD', mid: '#E8A8B3', inner: '#D47B8B', delay: 0.35 },
  { id: 2, cx: 210, cy: 118, r: 32, outer: '#F2C0C9', mid: '#DF8B99', inner: '#C46273', delay: 0.42 },
  { id: 3, cx: 272, cy: 138, r: 28, outer: '#FCE8EC', mid: '#EBB3BD', inner: '#D68291', delay: 0.48 },
  // Mid lush roses
  { id: 4, cx: 120, cy: 184, r: 29, outer: '#F4C6CE', mid: '#DF8F9D', inner: '#C7697A', delay: 0.54 },
  { id: 5, cx: 176, cy: 174, r: 33, outer: '#EBA6B2', mid: '#D47686', inner: '#B65263', delay: 0.6 },
  { id: 6, cx: 244, cy: 174, r: 33, outer: '#F8DCE1', mid: '#E89FA9', inner: '#CE7080', delay: 0.66 },
  { id: 7, cx: 298, cy: 186, r: 28, outer: '#F2C1CA', mid: '#DD8A98', inner: '#C26474', delay: 0.72 },
  // Center front hero roses
  { id: 8, cx: 210, cy: 204, r: 36, outer: '#EFA8B4', mid: '#D57283', inner: '#B44F60', delay: 0.78 },
  { id: 9, cx: 158, cy: 220, r: 27, outer: '#FFF3F5', mid: '#F0BCC6', inner: '#DA8897', delay: 0.84 },
  { id: 10, cx: 262, cy: 220, r: 27, outer: '#F9E0E5', mid: '#E79FAC', inner: '#CD7080', delay: 0.9 },
];

const BABYS_BREATH = [
  [104, 152],
  [118, 128],
  [172, 102],
  [248, 102],
  [298, 126],
  [318, 154],
  [98, 206],
  [322, 208],
  [136, 158],
  [284, 158],
  [210, 154],
];

const FLOATING_PETALS = [
  { id: 1, left: '12%', delay: 0.2, duration: 5.5, size: 12, color: '#E8BFC6' },
  { id: 2, left: '26%', delay: 0.8, duration: 6.2, size: 14, color: '#F4D4DA' },
  { id: 3, left: '44%', delay: 0.4, duration: 5.8, size: 11, color: '#D48C94' },
  { id: 4, left: '65%', delay: 1.1, duration: 6.4, size: 15, color: '#F2DCE0' },
  { id: 5, left: '82%', delay: 0.5, duration: 5.6, size: 12, color: '#E5D4B3' },
  { id: 6, left: '90%', delay: 1.4, duration: 6.1, size: 13, color: '#E8BFC6' },
];

function IllustratedRose({ rose }: { rose: RoseSpec }) {
  const { cx, cy, r, outer, mid, inner, delay } = rose;
  return (
    <motion.g
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    >
      {/* Soft drop shadow */}
      <circle cx={cx} cy={cy + 3} r={r * 0.96} fill="#3A3132" fillOpacity="0.08" />

      {/* Outer ruffled rose petals */}
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={`o-${deg}`}
          cx={cx + Math.cos((deg * Math.PI) / 180) * (r * 0.36)}
          cy={cy + Math.sin((deg * Math.PI) / 180) * (r * 0.36)}
          rx={r * 0.58}
          ry={r * 0.44}
          transform={`rotate(${deg + 25} ${cx + Math.cos((deg * Math.PI) / 180) * (r * 0.36)} ${cy + Math.sin((deg * Math.PI) / 180) * (r * 0.36)})`}
          fill={outer}
          stroke="#C97B84"
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />
      ))}

      {/* Middle spiral petals */}
      {[20, 92, 164, 236, 308].map((deg) => (
        <ellipse
          key={`m-${deg}`}
          cx={cx + Math.cos((deg * Math.PI) / 180) * (r * 0.2)}
          cy={cy + Math.sin((deg * Math.PI) / 180) * (r * 0.2)}
          rx={r * 0.42}
          ry={r * 0.3}
          transform={`rotate(${deg + 35} ${cx + Math.cos((deg * Math.PI) / 180) * (r * 0.2)} ${cy + Math.sin((deg * Math.PI) / 180) * (r * 0.2)})`}
          fill={mid}
          stroke="#B56A73"
          strokeOpacity="0.25"
          strokeWidth="0.8"
        />
      ))}

      {/* Inner tight bud */}
      <circle cx={cx} cy={cy} r={r * 0.28} fill={inner} />
      <path
        d={`M ${cx - r * 0.14} ${cy - r * 0.04} C ${cx - r * 0.04} ${cy - r * 0.18}, ${cx + r * 0.14} ${cy - r * 0.1}, ${cx + r * 0.12} ${cy + r * 0.06} C ${cx + r * 0.08} ${cy + r * 0.16}, ${cx - r * 0.08} ${cy + r * 0.14}, ${cx - r * 0.06} ${cy + r * 0.02}`}
        stroke="#FFF6F7"
        strokeOpacity="0.6"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
    </motion.g>
  );
}

export function BouquetFinaleOverlay({
  onGentleBurst,
  onClose,
  onReplayFromSplash,
}: BouquetFinaleOverlayProps) {
  const handleHugBouquet = () => {
    audioEngine.playCelebrationChord();
    onGentleBurst();
    toast.success('Đã gửi ngàn cái ôm ấm áp đến vợ yêu 🤍');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85 }}
      role="dialog"
      aria-modal="true"
      aria-label="Bó hoa hồng tặng vợ yêu"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto px-5 py-8 text-center"
      style={{
        background:
          'radial-gradient(circle at 50% 35%, rgba(255,252,248,0.97) 0%, rgba(250,239,241,0.96) 58%, rgba(242,222,226,0.96) 100%)',
      }}
    >
      {/* Gentle falling rose petals */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {FLOATING_PETALS.map((p) => (
          <motion.span
            key={p.id}
            initial={{ y: '-8vh', opacity: 0, rotate: 0 }}
            animate={{
              y: '108vh',
              opacity: [0, 0.78, 0.7, 0],
              rotate: 220,
              x: [0, 18, -14, 10],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              left: p.left,
              width: p.size,
              height: p.size * 0.62,
              backgroundColor: p.color,
            }}
            className="absolute top-0 rounded-full"
          />
        ))}
      </div>

      {/* Top close button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Quay lại lá thư"
        className="fixed top-5 right-5 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D48C94]/40 bg-[#FDFBF7]/90 text-[#7C6E70] shadow-xs hover:text-[#3A3132]"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Main Couture Bouquet Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full max-w-lg flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-full max-w-[360px]"
        >
          <svg
            viewBox="0 0 420 460"
            className="h-auto w-full drop-shadow-[0_24px_38px_rgba(181,106,115,0.22)]"
            aria-label="Bó hoa hồng phấn tặng vợ"
          >
            <defs>
              <linearGradient id="wrapBack" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5ECE4" />
                <stop offset="100%" stopColor="#E6D5C7" />
              </linearGradient>
              <linearGradient id="wrapFrontLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFDF9" />
                <stop offset="100%" stopColor="#F3E5DA" />
              </linearGradient>
              <linearGradient id="wrapFrontRight" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FDF8F4" />
                <stop offset="100%" stopColor="#EAD8C9" />
              </linearGradient>
              <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DF95A2" />
                <stop offset="100%" stopColor="#B86472" />
              </linearGradient>
            </defs>

            {/* Soft blush glow behind bouquet */}
            <circle cx="210" cy="185" r="145" fill="#F4DCE0" fillOpacity="0.42" />

            {/* Back Luxury Wrapping Paper */}
            <motion.path
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              d="M90 125 L210 68 L330 125 L248 418 C242 432, 178 432, 172 418 Z"
              fill="url(#wrapBack)"
              stroke="#D9C5B4"
              strokeWidth="1.5"
            />

            {/* Soft Eucalyptus & Sage Greenery Fanning Out */}
            <motion.g
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.18 }}
              style={{ transformOrigin: '210px 230px' }}
            >
              {[
                { x1: 210, y1: 245, x2: 96, y2: 118 },
                { x1: 210, y1: 245, x2: 148, y2: 86 },
                { x1: 210, y1: 245, x2: 272, y2: 86 },
                { x1: 210, y1: 245, x2: 324, y2: 118 },
                { x1: 210, y1: 255, x2: 84, y2: 182 },
                { x1: 210, y1: 255, x2: 336, y2: 182 },
              ].map((s, idx) => (
                <g key={idx}>
                  <line
                    x1={s.x1}
                    y1={s.y1}
                    x2={s.x2}
                    y2={s.y2}
                    stroke="#8EA684"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <ellipse
                    cx={(s.x1 + s.x2) / 2 - 12}
                    cy={(s.y1 + s.y2) / 2 - 6}
                    rx="14"
                    ry="7"
                    transform={`rotate(${idx < 3 ? -35 : 35} ${(s.x1 + s.x2) / 2 - 12} ${(s.y1 + s.y2) / 2 - 6})`}
                    fill="#A6BC9C"
                    fillOpacity="0.88"
                  />
                  <ellipse
                    cx={s.x2}
                    cy={s.y2}
                    rx="13"
                    ry="6.5"
                    transform={`rotate(${idx % 2 === 0 ? -25 : 25} ${s.x2} ${s.y2})`}
                    fill="#95AF8A"
                    fillOpacity="0.9"
                  />
                </g>
              ))}
            </motion.g>

            {/* 10 Handcrafted Layered Blooming Roses */}
            {BOUQUET_ROSES.map((rose) => (
              <IllustratedRose key={rose.id} rose={rose} />
            ))}

            {/* Tiny White Baby's Breath Sprinkles */}
            {BABYS_BREATH.map(([bx, by], i) => (
              <motion.g
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.9 + i * 0.04, duration: 0.4 }}
              >
                <circle cx={bx} cy={by} r="3.6" fill="#FFFFFF" />
                <circle cx={bx + 5} cy={by - 4} r="2.2" fill="#FFF8EC" />
                <circle cx={bx - 4} cy={by + 4} r="2" fill="#FFFFFF" />
              </motion.g>
            ))}

            {/* Front Folded Luxury Wrapping Paper */}
            <motion.g
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25 }}
            >
              {/* Left crisp fold */}
              <path
                d="M84 218 L210 296 L202 426 L168 418 Z"
                fill="url(#wrapFrontLeft)"
                stroke="#DFCBB9"
                strokeWidth="1.2"
              />
              {/* Right crisp fold */}
              <path
                d="M336 218 L210 296 L218 426 L252 418 Z"
                fill="url(#wrapFrontRight)"
                stroke="#DFCBB9"
                strokeWidth="1.2"
              />
              {/* Gold inner trim along folds */}
              <path
                d="M90 222 L210 294 L330 222"
                fill="none"
                stroke="#C5A059"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
            </motion.g>

            {/* Satin Rose Ribbon Bow & Flowing Tails */}
            <motion.g
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.95 }}
              style={{ transformOrigin: '210px 338px' }}
            >
              {/* Waist band */}
              <rect x="176" y="328" width="68" height="16" rx="7" fill="url(#ribbonGrad)" />
              {/* Left & Right bow loops */}
              <path
                d="M210 336 C178 310, 146 322, 154 344 C160 358, 186 354, 210 340 Z"
                fill="url(#ribbonGrad)"
              />
              <path
                d="M210 336 C242 310, 274 322, 266 344 C260 358, 234 354, 210 340 Z"
                fill="url(#ribbonGrad)"
              />
              {/* Flowing ribbon tails */}
              <path
                d="M204 342 C192 375, 174 398, 162 424 L178 420 C190 398, 202 374, 210 345 Z"
                fill="#CE7A88"
              />
              <path
                d="M216 342 C228 375, 246 398, 258 424 L242 420 C230 398, 218 374, 210 345 Z"
                fill="#C46B7A"
              />
              {/* Center satin knot */}
              <circle cx="210" cy="336" r="9.5" fill="#B55B6A" />

              {/* Little Hanging Tag: "Tặng Vợ · 26" */}
              <g transform="translate(232 350) rotate(12)">
                <line x1="0" y1="-10" x2="14" y2="8" stroke="#C5A059" strokeWidth="1.2" />
                <rect
                  x="6"
                  y="6"
                  width="74"
                  height="30"
                  rx="6"
                  fill="#FFFDF9"
                  stroke="#C5A059"
                  strokeWidth="1.1"
                />
                <text
                  x="43"
                  y="24"
                  textAnchor="middle"
                  fill="#B56A73"
                  fontSize="11"
                  fontFamily="Dancing Script, cursive"
                  fontWeight="700"
                >
                  Tặng Vợ · 26
                </text>
              </g>
            </motion.g>
          </svg>
        </motion.div>

        {/* Romantic Message Below Bouquet */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.85 }}
          className="mt-2 px-4"
        >
          <p className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.26em] text-[#C5A059] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Dành Riêng Cho Vợ Yêu</span>
          </p>
          <h2 className="mt-2 font-script text-4xl text-[#B56A73] sm:text-5xl">
            Tặng vợ bó hoa thật đẹp 🤍
          </h2>
          <p className="mx-auto mt-2.5 max-w-md font-serif text-base italic leading-relaxed text-[#7C6E70] sm:text-lg">
            Chúc Hồng Vân tuổi 26 luôn rạng rỡ, dịu dàng và hạnh phúc trong mái nhà nhỏ của chúng mình nhé.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleHugBouquet}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D48C94] px-6 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-sm transition-colors hover:bg-[#B56A73]"
            >
              <Heart className="h-4 w-4 fill-white/40" />
              <span>Ôm lấy bó hoa</span>
            </motion.button>

            <button
              type="button"
              onClick={onReplayFromSplash}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D48C94]/45 bg-[#FDFBF7]/90 px-5 py-2.5 text-xs font-medium text-[#7C6E70] transition-colors hover:border-[#D48C94] hover:text-[#3A3132]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Xem lại từ đầu</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
