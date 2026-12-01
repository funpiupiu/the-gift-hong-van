import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, RotateCw } from 'lucide-react';
import { HONG_VAN_CONFIG } from '../config/hongVanContent';
import { audioEngine } from '../lib/audioEngine';

export function EnglishFlashcards() {
  const cards = HONG_VAN_CONFIG.flashcards.cards;
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    audioEngine.playPaperFlip();
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      aria-label="Từ điển nhỏ về Hồng Vân"
      className="mx-auto max-w-4xl px-6 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
          {HONG_VAN_CONFIG.flashcards.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-medium text-[#3A3132] sm:text-4xl">
          {HONG_VAN_CONFIG.flashcards.title}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm font-light leading-relaxed text-[#7C6E70]">
          {HONG_VAN_CONFIG.flashcards.subtitle}
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {cards.map((card, idx) => {
          const isFlipped = !!flippedIds[card.id];
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="perspective-1000 h-[250px]"
            >
              <button
                type="button"
                onClick={() => toggleCard(card.id)}
                aria-pressed={isFlipped}
                className="relative h-full w-full cursor-pointer text-left"
              >
                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front: English Vocabulary Flashcard */}
                  <div className="paper-card backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl p-7">
                    <div className="flex items-center justify-between text-xs text-[#C5A059]">
                      <span className="inline-flex items-center gap-1.5 font-medium tracking-wider uppercase">
                        <BookOpen className="h-3.5 w-3.5" />
                        Flashcard 0{idx + 1}
                      </span>
                      <span className="italic text-[#7C6E70]">{card.partOfSpeech}</span>
                    </div>

                    <div className="text-center">
                      <h3 className="font-serif text-4xl font-medium text-[#3A3132]">
                        {card.word}
                      </h3>
                      <p className="mt-2 text-sm tracking-wide text-[#B56A73]">
                        {card.phonetic}
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-xs text-[#7C6E70]/80">
                      <RotateCw className="h-3.5 w-3.5" />
                      <span>Chạm để lật xem nghĩa riêng</span>
                    </div>
                  </div>

                  {/* Back: Husband's Definition for Hồng Vân */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#D48C94]/40 bg-[#FBF4F5] p-7 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-xl font-semibold text-[#B56A73]">
                        {card.word}
                      </span>
                      <span className="text-[11px] tracking-widest text-[#C5A059] uppercase">
                        For Hồng Vân
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#3A3132]">
                      {card.meaningForHer}
                    </p>

                    <p className="border-t border-[#E8CDD1]/70 pt-3 font-serif text-sm italic text-[#7C6E70]">
                      “{card.note}”
                    </p>
                  </div>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
