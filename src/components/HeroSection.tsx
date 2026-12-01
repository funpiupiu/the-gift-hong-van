import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cloud, Sparkles } from 'lucide-react';
import { HONG_VAN_CONFIG } from '../config/hongVanContent';
import { audioEngine } from '../lib/audioEngine';

interface HeroSectionProps {
  onGentleBurst: () => void;
}

export function HeroSection({ onGentleBurst }: HeroSectionProps) {
  const [tapCount, setTapCount] = useState(0);
  const [secretOpen, setSecretOpen] = useState(false);

  const handleCloudTap = () => {
    const next = tapCount + 1;
    audioEngine.playStarChime(next - 1);

    if (next >= 5) {
      setSecretOpen(true);
      setTapCount(0);
      onGentleBurst();
      audioEngine.playCelebrationChord();
    } else {
      setTapCount(next);
    }
  };

  return (
    <header className="relative flex min-h-[82vh] flex-col items-center justify-center px-6 pt-24 pb-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="mx-auto max-w-2xl"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D48C94]/30 bg-[#FDFBF7]/85 px-4 py-1.5 text-xs font-medium tracking-wide text-[#B56A73] shadow-xs">
          <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
          <span>{HONG_VAN_CONFIG.hero.badge}</span>
        </div>

        {/* Interactive Rose Cloud Easter Egg */}
        <div className="mt-8 flex flex-col items-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleCloudTap}
            aria-label="Đám mây hồng bí mật"
            className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border border-[#E8CDD1] bg-[#FDFBF7] text-[#D48C94] shadow-sm transition-colors hover:bg-[#FBF4F5]"
          >
            <Cloud className="h-7 w-7 fill-[#F4E4E6] stroke-[1.6]" />
          </motion.button>
          <span className="mt-2.5 text-[11px] text-[#7C6E70]/75">
            {tapCount > 0 && tapCount < 5
              ? `Còn ${5 - tapCount} lần chạm nhẹ nữa...`
              : HONG_VAN_CONFIG.hero.easterEggHint}
          </span>
        </div>

        <p className="mt-8 text-xs font-medium tracking-[0.34em] text-[#C5A059] uppercase sm:text-sm">
          {HONG_VAN_CONFIG.hero.titleTop}
        </p>

        <h1 className="mt-3 font-serif text-6xl font-medium tracking-tight text-[#3A3132] sm:text-7xl md:text-8xl">
          {HONG_VAN_CONFIG.hero.nameDisplay}
        </h1>

        <p className="mt-2 font-script text-2xl text-[#D48C94] sm:text-3xl">
          {HONG_VAN_CONFIG.englishSubtitle}
        </p>

        <p className="mx-auto mt-7 max-w-lg text-base font-light leading-relaxed text-[#7C6E70] sm:text-lg">
          {HONG_VAN_CONFIG.hero.poeticLine}
        </p>

        {/* Secret message revealed after 5 gentle taps */}
        <AnimatePresence>
          {secretOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              className="paper-card mx-auto mt-8 max-w-md rounded-2xl px-6 py-5 text-center"
            >
              <p className="text-[11px] font-medium tracking-[0.24em] text-[#C5A059] uppercase">
                Lời nhắn nhỏ em vừa tìm thấy
              </p>
              <p className="mt-2 font-serif text-lg italic leading-relaxed text-[#3A3132]">
                “{HONG_VAN_CONFIG.hero.easterEggSecret}”
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal highland mountains & tiny blossom line-art divider */}
        <div className="mx-auto mt-14 flex flex-col items-center">
          <svg
            viewBox="0 0 320 54"
            className="h-12 w-64 text-[#D48C94]/55 sm:w-80"
            fill="none"
            aria-hidden="true"
          >
            {/* Distant highland ridge */}
            <path
              d="M10 44 C48 36, 72 20, 112 26 C146 31, 174 12, 212 18 C248 24, 276 34, 310 44"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Closer soft hill */}
            <path
              d="M36 46 C78 36, 118 32, 160 39 C202 45, 240 28, 286 46"
              stroke="#C5A059"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            {/* Tiny minimalist blossom accent */}
            <circle cx="160" cy="18" r="2.2" fill="#D48C94" fillOpacity="0.65" />
            <circle cx="155.5" cy="16" r="1.4" fill="#E8CDD1" />
            <circle cx="164.5" cy="16" r="1.4" fill="#E8CDD1" />
            <circle cx="160" cy="12.5" r="1.4" fill="#E8CDD1" />
          </svg>
          <span className="mt-1 font-serif text-xs tracking-[0.26em] text-[#C5A059]/75 uppercase">
            26 · Rose Cloud & Highlands
          </span>
        </div>
      </motion.div>
    </header>
  );
}
