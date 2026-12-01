import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { HONG_VAN_CONFIG } from '../config/hongVanContent';
import { audioEngine } from '../lib/audioEngine';

export function MemoriesGallery() {
  const photos = HONG_VAN_CONFIG.memories.photos;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = photos[activeIndex];

  const handlePrev = () => {
    audioEngine.playPaperFlip();
    setActiveIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    audioEngine.playPaperFlip();
    setActiveIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      aria-label="Những khoảnh khắc bình yên"
      className="mx-auto max-w-3xl px-6 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
          {HONG_VAN_CONFIG.memories.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-medium text-[#3A3132] sm:text-4xl">
          {HONG_VAN_CONFIG.memories.title}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm font-light leading-relaxed text-[#7C6E70]">
          {HONG_VAN_CONFIG.memories.subtitle}
        </p>
      </motion.div>

      {/* Fine-art Polaroid Frame */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="paper-card mt-10 rounded-3xl p-4 sm:p-6"
      >
        <div className="relative overflow-hidden rounded-2xl bg-[#F4E4E6]/40">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55 }}
              className="relative aspect-[16/10] w-full overflow-hidden"
            >
              <img
                src={current.url}
                alt={current.caption}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3A3132]/40 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Ảnh trước"
            className="absolute top-1/2 left-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FDFBF7]/85 text-[#3A3132] shadow-sm backdrop-blur transition-colors hover:bg-[#FDFBF7]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Ảnh tiếp theo"
            className="absolute top-1/2 right-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FDFBF7]/85 text-[#3A3132] shadow-sm backdrop-blur transition-colors hover:bg-[#FDFBF7]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Xem ảnh kích thước lớn"
            className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#FDFBF7]/90 px-3.5 py-1.5 text-xs font-medium text-[#3A3132] shadow-sm backdrop-blur transition-colors hover:bg-white"
          >
            <Expand className="h-3.5 w-3.5 text-[#B56A73]" />
            <span>Xem lớn</span>
          </button>

          <div className="absolute bottom-3 left-3 rounded-full bg-[#3A3132]/55 px-3 py-1 text-[11px] text-[#FDFBF7] backdrop-blur-sm">
            {activeIndex + 1} / {photos.length}
          </div>
        </div>

        {/* Caption area */}
        <div className="mt-5 px-2 text-center">
          <p className="text-[11px] tracking-[0.22em] text-[#C5A059] uppercase">
            {current.dateLabel}
          </p>
          <p className="mt-1.5 font-serif text-xl font-medium text-[#3A3132] sm:text-2xl">
            {current.caption}
          </p>
          <p className="mt-1 font-serif text-sm italic text-[#7C6E70]">
            {current.subcaption}
          </p>
        </div>

        {/* Thumbnails */}
        <div className="mt-6 grid grid-cols-6 gap-2 sm:gap-3">
          {photos.map((photo, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => {
                  audioEngine.playPaperFlip();
                  setActiveIndex(idx);
                }}
                aria-label={`Chọn ${photo.dateLabel}`}
                className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-all ${
                  isSelected
                    ? 'border-[#D48C94] ring-2 ring-[#D48C94]/25'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Xem ảnh lớn"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A3132]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-[#FDFBF7] p-3 shadow-2xl sm:p-4"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Đóng xem ảnh lớn"
                className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FDFBF7]/90 text-[#3A3132] shadow-md hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={current.url}
                alt={current.caption}
                className="max-h-[75vh] w-full rounded-2xl object-cover"
              />
              <div className="px-3 pt-4 pb-2 text-center">
                <p className="font-serif text-xl text-[#3A3132]">{current.caption}</p>
                <p className="mt-1 font-serif text-sm italic text-[#7C6E70]">{current.subcaption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
