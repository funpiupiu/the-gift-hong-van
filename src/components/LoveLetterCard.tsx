import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { HONG_VAN_CONFIG } from '../config/hongVanContent';
import { audioEngine } from '../lib/audioEngine';

export function LoveLetterCard() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    audioEngine.playPaperFlip();
    setIsOpen(true);
  };

  return (
    <section
      aria-label="Bức thư tay gửi Hồng Vân"
      className="mx-auto max-w-3xl px-6 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="envelope"
              type="button"
              onClick={handleOpen}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              whileHover={{ y: -3 }}
              className="paper-card group relative mx-auto flex w-full max-w-xl cursor-pointer flex-col items-center overflow-hidden rounded-3xl px-8 py-14 text-center"
            >
              {/* Subtle envelope flap lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-28 w-full border-b border-[#E8CDD1]/50 bg-gradient-to-b from-[#F4E4E6]/35 to-transparent"
              />

              <p className="relative z-10 text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
                {HONG_VAN_CONFIG.loveLetter.eyebrow}
              </p>

              {/* Wax Seal */}
              <div className="relative z-10 my-7 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#E5D4B3] bg-[#C97B84] font-serif text-xl font-semibold tracking-widest text-[#FDFBF7] shadow-[0_8px_22px_-6px_rgba(181,106,115,0.55)] transition-transform duration-300 group-hover:scale-105">
                {HONG_VAN_CONFIG.loveLetter.sealText}
              </div>

              <h2 className="relative z-10 font-serif text-2xl font-medium text-[#3A3132] sm:text-3xl">
                {HONG_VAN_CONFIG.loveLetter.envelopeTitle}
              </h2>

              <span className="relative z-10 mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#B56A73]">
                <MailOpen className="h-3.5 w-3.5" />
                <span>{HONG_VAN_CONFIG.loveLetter.envelopeHint}</span>
              </span>
            </motion.button>
          ) : (
            <motion.article
              key="letter"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="paper-card mx-auto max-w-2xl rounded-3xl px-7 py-10 sm:px-12 sm:py-14"
            >
              <div className="flex items-center justify-between border-b border-[#E8CDD1]/60 pb-5">
                <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
                  {HONG_VAN_CONFIG.loveLetter.eyebrow}
                </p>
                <span className="font-serif text-sm italic text-[#7C6E70]">
                  Tuổi 26 · Bình yên
                </span>
              </div>

              <h3 className="mt-8 font-serif text-2xl font-medium text-[#3A3132] sm:text-3xl">
                {HONG_VAN_CONFIG.loveLetter.salutation}
              </h3>

              <div className="mt-6 space-y-5 text-[15px] font-light leading-8 text-[#3A3132]/90 sm:text-base">
                {HONG_VAN_CONFIG.loveLetter.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 border-t border-[#E8CDD1]/50 pt-6 text-right">
                <p className="text-sm text-[#7C6E70]">
                  {HONG_VAN_CONFIG.loveLetter.closing}
                </p>
                <p className="mt-1 font-script text-3xl text-[#B56A73]">
                  {HONG_VAN_CONFIG.loveLetter.signature}
                </p>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
