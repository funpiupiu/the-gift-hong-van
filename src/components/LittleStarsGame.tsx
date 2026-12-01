import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Star } from 'lucide-react';
import { HONG_VAN_CONFIG } from '../config/hongVanContent';
import { audioEngine } from '../lib/audioEngine';

interface LittleStarsGameProps {
  onCompleteBurst: () => void;
}

export function LittleStarsGame({ onCompleteBurst }: LittleStarsGameProps) {
  const words = HONG_VAN_CONFIG.littleStars.words;
  const [litIndices, setLitIndices] = useState<number[]>([]);

  const allLit = litIndices.length === words.length;

  const handleTapStar = (index: number) => {
    if (litIndices.includes(index)) return;
    const next = [...litIndices, index];
    setLitIndices(next);
    audioEngine.playStarChime(next.length - 1);

    if (next.length === words.length) {
      window.setTimeout(() => {
        audioEngine.playCelebrationChord();
        onCompleteBurst();
      }, 240);
    }
  };

  const handleReset = () => {
    setLitIndices([]);
    audioEngine.playPaperFlip();
  };

  return (
    <section
      aria-label="Thắp 4 ngôi sao nhỏ cho cô giáo"
      className="mx-auto max-w-3xl px-6 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="paper-card rounded-3xl px-6 py-12 text-center sm:px-10"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
          {HONG_VAN_CONFIG.littleStars.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-medium text-[#3A3132] sm:text-4xl">
          {HONG_VAN_CONFIG.littleStars.title}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm font-light leading-relaxed text-[#7C6E70]">
          {HONG_VAN_CONFIG.littleStars.subtitle}
        </p>

        {/* 4 Interactive Gold Stars */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {words.map((word, idx) => {
            const isLit = litIndices.includes(idx);
            return (
              <motion.button
                key={word}
                type="button"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleTapStar(idx)}
                aria-pressed={isLit}
                className={`group relative flex min-h-[128px] flex-col items-center justify-center rounded-2xl border p-5 transition-all ${
                  isLit
                    ? 'border-[#C5A059]/60 bg-[#FBF4F5] shadow-[0_10px_28px_-12px_rgba(197,160,89,0.45)]'
                    : 'cursor-pointer border-[#E8CDD1]/70 bg-[#FAF7F2]/80 hover:border-[#D48C94]'
                }`}
              >
                <Star
                  className={`h-8 w-8 transition-all duration-500 ${
                    isLit
                      ? 'scale-110 fill-[#C5A059] text-[#C5A059]'
                      : 'text-[#D48C94]/70 group-hover:text-[#C5A059]'
                  }`}
                />
                <AnimatePresence mode="wait">
                  {isLit ? (
                    <motion.span
                      key="word"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 font-serif text-xl font-medium text-[#3A3132]"
                    >
                      {word}
                    </motion.span>
                  ) : (
                    <motion.span
                      key="hint"
                      exit={{ opacity: 0 }}
                      className="mt-3 text-xs text-[#7C6E70]/75"
                    >
                      Ngôi sao #{idx + 1}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {allLit && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 border-t border-[#E8CDD1]/60 pt-7"
            >
              <p className="mx-auto max-w-md font-serif text-lg italic leading-relaxed text-[#3A3132]">
                “{HONG_VAN_CONFIG.littleStars.completeMessage}”
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#D48C94]/40 bg-[#FAF7F2] px-4 py-2 text-xs font-medium text-[#7C6E70] transition-colors hover:border-[#D48C94] hover:text-[#3A3132]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{HONG_VAN_CONFIG.littleStars.replayLabel}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
