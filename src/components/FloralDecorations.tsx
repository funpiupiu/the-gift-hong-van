import { motion } from 'framer-motion';

interface FloralDividerProps {
  chapter: string;
}

/**
 * Minimalist pressed-flower botanical divider marking each emotional chapter
 */
export function FloralDivider({ chapter }: FloralDividerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8 }}
      className="mx-auto flex max-w-md flex-col items-center justify-center px-6 py-4 text-center"
      aria-hidden="true"
    >
      <div className="flex w-full items-center justify-center gap-3">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D48C94]/40 to-[#D48C94]/45" />
        <svg viewBox="0 0 84 32" className="h-7 w-20 text-[#D48C94]" fill="none">
          {/* Left botanical stem */}
          <path
            d="M4 18 C16 18, 26 14, 34 16"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M16 17 C14 11, 21 9, 23 15"
            stroke="#C5A059"
            strokeOpacity="0.55"
            strokeWidth="1"
            fill="#F4E4E6"
            fillOpacity="0.5"
          />
          {/* Right botanical stem */}
          <path
            d="M80 18 C68 18, 58 14, 50 16"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M68 17 C70 11, 63 9, 61 15"
            stroke="#C5A059"
            strokeOpacity="0.55"
            strokeWidth="1"
            fill="#F4E4E6"
            fillOpacity="0.5"
          />
          {/* Center 5-petal blossom */}
          <g transform="translate(42 16)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-5.2"
                rx="3.1"
                ry="5"
                transform={`rotate(${deg})`}
                fill="#F4E4E6"
                stroke="#D48C94"
                strokeWidth="0.9"
              />
            ))}
            <circle cx="0" cy="0" r="2.1" fill="#C5A059" />
          </g>
        </svg>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D48C94]/40 to-[#D48C94]/45" />
      </div>
      <span className="mt-1.5 text-[10px] font-medium tracking-[0.28em] text-[#C5A059]/80 uppercase">
        {chapter}
      </span>
    </motion.div>
  );
}

/**
 * Delicate animated blooming flower emblem for film scenes and cards
 */
export function BloomingFlower({ className = 'h-16 w-16' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 80 80"
      className={className}
      fill="none"
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
      aria-hidden="true"
    >
      {/* Soft watercolor halo */}
      <circle cx="40" cy="40" r="30" fill="#F4E4E6" fillOpacity="0.45" />
      {/* Outer petals */}
      <g transform="translate(40 40)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
          <motion.ellipse
            key={deg}
            cx="0"
            cy="-14"
            rx="6.2"
            ry="12.5"
            transform={`rotate(${deg})`}
            fill={idx % 2 === 0 ? '#FDFBF7' : '#F8E6E9'}
            stroke="#D48C94"
            strokeOpacity="0.65"
            strokeWidth="1"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 + idx * 0.06, duration: 0.7 }}
          />
        ))}
        {/* Inner petals */}
        {[22.5, 94.5, 166.5, 238.5, 310.5].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-7"
            rx="3.4"
            ry="6.5"
            transform={`rotate(${deg})`}
            fill="#E8CDD1"
            fillOpacity="0.55"
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#C5A059" fillOpacity="0.85" />
        <circle cx="0" cy="0" r="2" fill="#FFFDF8" />
      </g>
    </motion.svg>
  );
}

/**
 * Subtle pressed-flower corner sprigs framing the page edges
 */
export function CornerBotanical({
  position = 'top-left',
}: {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const posClass: Record<string, string> = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0 -scale-x-100',
    'bottom-left': 'bottom-0 left-0 -scale-y-100',
    'bottom-right': 'bottom-0 right-0 -scale-x-100 -scale-y-100',
  };

  return (
    <svg
      viewBox="0 0 180 180"
      aria-hidden="true"
      className={`pointer-events-none fixed z-[1] h-32 w-32 opacity-45 sm:h-44 sm:w-44 ${posClass[position]}`}
      fill="none"
    >
      {/* Graceful curved branch */}
      <path
        d="M-6 28 C34 32, 68 48, 108 86"
        stroke="#D48C94"
        strokeOpacity="0.5"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M24 34 C28 66, 46 96, 74 124"
        stroke="#C5A059"
        strokeOpacity="0.4"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path
        d="M44 46 C56 32, 72 34, 66 48 C58 54, 48 52, 44 46 Z"
        fill="#DCE4D5"
        fillOpacity="0.55"
        stroke="#A7B79B"
        strokeWidth="0.8"
      />
      <path
        d="M36 74 C22 80, 20 96, 34 94 C42 90, 42 80, 36 74 Z"
        fill="#DCE4D5"
        fillOpacity="0.5"
        stroke="#A7B79B"
        strokeWidth="0.8"
      />
      {/* Flower 1 */}
      <g transform="translate(86 68)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-7"
            rx="4.2"
            ry="6.8"
            transform={`rotate(${deg})`}
            fill="#F4E4E6"
            stroke="#D48C94"
            strokeWidth="0.9"
          />
        ))}
        <circle cx="0" cy="0" r="2.6" fill="#C5A059" />
      </g>
      {/* Small bud */}
      <g transform="translate(114 92)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-4.5"
            rx="2.6"
            ry="4.2"
            transform={`rotate(${deg})`}
            fill="#FDFBF7"
            stroke="#D48C94"
            strokeWidth="0.8"
          />
        ))}
        <circle cx="0" cy="0" r="1.6" fill="#C5A059" />
      </g>
      {/* Flower 2 */}
      <g transform="translate(56 108)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-5.5"
            rx="3.2"
            ry="5.2"
            transform={`rotate(${deg})`}
            fill="#FBF4F5"
            stroke="#D48C94"
            strokeOpacity="0.8"
            strokeWidth="0.85"
          />
        ))}
        <circle cx="0" cy="0" r="2" fill="#C5A059" />
      </g>
    </svg>
  );
}
