import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Feather, Heart, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { HONG_VAN_CONFIG } from '../config/hongVanContent';
import { audioEngine } from '../lib/audioEngine';

const STORAGE_KEY = 'the-gift-hong-van-26-wish';

export function WishesDeck() {
  const wishes = HONG_VAN_CONFIG.wishes.items;
  const [index, setIndex] = useState(0);
  const [isWritingOwn, setIsWritingOwn] = useState(false);
  const [savedWish, setSavedWish] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [draft, setDraft] = useState(savedWish);

  const current = wishes[index];

  const handleNext = () => {
    audioEngine.playPaperFlip();
    setIndex((prev) => (prev + 1) % wishes.length);
  };

  const handleSaveWish = () => {
    const trimmed = draft.trim();
    if (!trimmed) {
      toast('Em hãy viết một điều ước nhỏ trước khi lưu nhé 🤍');
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage quota errors
    }
    setSavedWish(trimmed);
    setIsWritingOwn(false);
    audioEngine.playCelebrationChord();
    toast.success('Đã cất giữ điều ước tuổi 26 của Hồng Vân ✨');
  };

  return (
    <section
      aria-label="Những lời chúc nhỏ cho tuổi 26"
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
          {HONG_VAN_CONFIG.wishes.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-medium text-[#3A3132] sm:text-4xl">
          {HONG_VAN_CONFIG.wishes.title}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm font-light leading-relaxed text-[#7C6E70]">
          {HONG_VAN_CONFIG.wishes.subtitle}
        </p>
      </motion.div>

      <div className="paper-card mx-auto mt-10 max-w-xl rounded-3xl p-7 sm:p-10">
        <AnimatePresence mode="wait">
          {!isWritingOwn ? (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-[#F4E4E6] px-3 py-1 font-medium text-[#B56A73]">
                  {current.tag}
                </span>
                <span className="text-[#7C6E70]">
                  {index + 1} / {wishes.length}
                </span>
              </div>

              <p className="mt-7 font-serif text-sm italic text-[#C5A059]">
                {current.englishLine}
              </p>

              <p className="mt-3 min-h-[96px] font-serif text-2xl leading-relaxed text-[#3A3132]">
                “{current.text}”
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D48C94]/40 bg-[#FAF7F2] px-5 py-2.5 text-sm font-medium text-[#3A3132] transition-colors hover:border-[#D48C94] hover:bg-[#FBF4F5]"
                >
                  <span>Lời chúc tiếp theo</span>
                  <ArrowRight className="h-4 w-4 text-[#B56A73]" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playPaperFlip();
                    setIsWritingOwn(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D48C94] px-5 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-xs transition-colors hover:bg-[#B56A73]"
                >
                  <Feather className="h-4 w-4" />
                  <span>{savedWish ? 'Xem / sửa điều ước của em' : 'Viết điều ước tuổi 26'}</span>
                </button>
              </div>

              {savedWish && (
                <div className="mt-7 rounded-2xl border border-[#E5D4B3]/70 bg-[#FAF7F2]/90 px-5 py-4 text-left">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-widest text-[#C5A059] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    Điều ước tuổi 26 em đã cất giữ
                  </p>
                  <p className="mt-1.5 font-serif text-base italic text-[#3A3132]">
                    “{savedWish}”
                  </p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="write-own"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-left"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl font-medium text-[#3A3132]">
                  Điều ước tuổi 26 của Hồng Vân
                </h3>
                <span className="text-xs text-[#7C6E70]">{draft.length} / 300</span>
              </div>
              <p className="mt-1.5 text-xs text-[#7C6E70]">
                Em có thể viết một điều nhỏ em mong năm nay — nó sẽ được lưu riêng trên máy này.
              </p>

              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value.slice(0, 300))}
                rows={4}
                placeholder="Ví dụ: Tuổi 26 thật bình yên, ngủ đủ giấc và có nhiều chuyến đi nhẹ nhàng cùng nhau..."
                className="mt-4 w-full resize-none rounded-2xl border border-[#E8CDD1] bg-[#FAF7F2] p-4 text-sm leading-relaxed text-[#3A3132] outline-none transition-colors focus:border-[#D48C94]"
              />

              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsWritingOwn(false)}
                  className="rounded-full px-4 py-2 text-sm text-[#7C6E70] hover:text-[#3A3132]"
                >
                  Quay lại
                </button>
                <button
                  type="button"
                  onClick={handleSaveWish}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D48C94] px-5 py-2.5 text-sm font-medium text-[#FDFBF7] transition-colors hover:bg-[#B56A73]"
                >
                  <Heart className="h-4 w-4" />
                  <span>Cất giữ điều ước</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
