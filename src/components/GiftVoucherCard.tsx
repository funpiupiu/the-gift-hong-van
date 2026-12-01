import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Heart, Sparkles } from 'lucide-react';
import { HONG_VAN_CONFIG } from '../config/hongVanContent';
import { audioEngine } from '../lib/audioEngine';

interface GiftVoucherCardProps {
  onUnlockBurst: () => void;
}

export function GiftVoucherCard({ onUnlockBurst }: GiftVoucherCardProps) {
  const [unlocked, setUnlocked] = useState(false);

  const handleUnlock = () => {
    setUnlocked(true);
    audioEngine.playCelebrationChord();
    onUnlockBurst();
  };

  return (
    <section
      aria-label="Phiếu quà tặng riêng tư"
      className="mx-auto max-w-3xl px-6 pt-16 pb-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-xl text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
          {HONG_VAN_CONFIG.giftVoucher.eyebrow}
        </p>

        <AnimatePresence mode="wait">
          {!unlocked ? (
            <motion.button
              key="locked"
              type="button"
              onClick={handleUnlock}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="paper-card mt-5 flex w-full cursor-pointer flex-col items-center rounded-3xl px-8 py-12 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4E4E6] text-[#B56A73]">
                <Gift className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-medium text-[#3A3132] sm:text-3xl">
                {HONG_VAN_CONFIG.giftVoucher.teaserTitle}
              </h2>
              <p className="mt-2 text-sm font-light text-[#7C6E70]">
                {HONG_VAN_CONFIG.giftVoucher.teaserSubtitle}
              </p>
              <span className="mt-6 rounded-full border border-[#C5A059]/45 bg-[#FAF7F2] px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-[#C5A059]">
                {HONG_VAN_CONFIG.giftVoucher.voucherCode}
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="unlocked"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="paper-card relative mt-5 overflow-hidden rounded-3xl border-[#C5A059]/45 px-8 py-11 text-center"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF4F5] px-3.5 py-1 text-[11px] font-medium tracking-[0.22em] text-[#B56A73] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
                <span>Dành riêng cho Hồng Vân</span>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-medium text-[#3A3132]">
                {HONG_VAN_CONFIG.giftVoucher.voucherTitle}
              </h3>

              <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#3A3132]/90">
                {HONG_VAN_CONFIG.giftVoucher.voucherDescription}
              </p>

              <div className="mx-auto my-6 h-[1px] w-24 bg-[#E8CDD1]" />

              <p className="text-xs italic text-[#7C6E70]">
                {HONG_VAN_CONFIG.giftVoucher.voucherFootnote}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet Private Footer (No public social share buttons) */}
        <footer className="mt-20 border-t border-[#E8CDD1]/60 pt-12 text-center">
          <Heart className="mx-auto h-5 w-5 fill-[#E8CDD1] text-[#D48C94]" />
          <p className="mt-4 font-serif text-2xl font-medium text-[#3A3132]">
            {HONG_VAN_CONFIG.footer.closingLine}
          </p>
          <p className="mt-1.5 font-serif text-sm italic text-[#7C6E70]">
            {HONG_VAN_CONFIG.footer.englishLine}
          </p>
          <p className="mt-6 text-xs tracking-[0.18em] text-[#C5A059] uppercase">
            {HONG_VAN_CONFIG.footer.signature}
          </p>
        </footer>
      </motion.div>
    </section>
  );
}
