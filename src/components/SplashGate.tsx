import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { HONG_VAN_CONFIG } from '../config/hongVanContent';
import { BloomingFlower } from './FloralDecorations';

interface SplashGateProps {
  onStart: () => void;
}

export function SplashGate({ onStart }: SplashGateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(6px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: 'blur(10px)',
        transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
      }}
      onClick={onStart}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onStart();
      }}
      aria-label="Mở thước phim sinh nhật dành cho Hồng Vân"
      className="fixed inset-0 z-40 flex cursor-pointer items-center justify-center px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="paper-card relative w-full max-w-md rounded-3xl px-8 py-12 text-center"
      >
        <div className="mx-auto mb-5 flex justify-center animate-gentle-float">
          <BloomingFlower className="h-20 w-20" />
        </div>

        <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
          {HONG_VAN_CONFIG.splash.eyebrow}
        </p>

        <h1 className="mt-4 font-serif text-3xl font-medium leading-snug text-[#3A3132] sm:text-4xl">
          {HONG_VAN_CONFIG.splash.title}
        </h1>

        <p className="mt-3 text-sm font-light leading-relaxed text-[#7C6E70]">
          {HONG_VAN_CONFIG.splash.subtitle}
        </p>

        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#D48C94]/45 bg-[#FAF7F2] px-6 py-3 text-sm font-medium text-[#3A3132] shadow-sm transition-colors hover:border-[#D48C94] hover:bg-[#FBF4F5]"
        >
          <Play className="h-3.5 w-3.5 fill-[#B56A73] text-[#B56A73]" />
          <span>Bắt đầu thước phim nhỏ</span>
        </motion.div>

        <p className="mt-6 font-script text-xl text-[#D48C94]">
          a quiet little film for you
        </p>
      </motion.div>
    </motion.div>
  );
}
