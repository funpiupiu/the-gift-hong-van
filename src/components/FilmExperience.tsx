import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Feather,
  Flame,
  Gift,
  Heart,
  RotateCcw,
  RotateCw,
  Sparkles,
  Star,
} from 'lucide-react';
import { toast } from 'sonner';
import { CakeFlavor, HONG_VAN_CONFIG } from '../config/hongVanContent';
import { CustomMediaState } from '../lib/mediaStore';
import { downloadKeepsakePostcard } from '../lib/postcardExporter';
import { audioEngine } from '../lib/audioEngine';
import { BloomingFlower } from './FloralDecorations';
import { Envelope3DReveal } from './Envelope3DReveal';
import { WishLanternOverlay } from './WishLanternOverlay';

interface FilmExperienceProps {
  media: CustomMediaState;
  onGentleBurst: () => void;
  onSelectCake: (flavor: CakeFlavor) => void;
  cakeJustFinished: boolean;
  onConsumeCakeFinished: () => void;
  onReplayFromSplash: () => void;
}

type FlowStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

const WISH_STORAGE_KEY = 'the-gift-hong-van-26-wish';

const SILK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SCENE_MOTION = {
  initial: { opacity: 0, y: 14, scale: 0.985, filter: 'blur(7px)' },
  animate: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -10, scale: 1.015, filter: 'blur(7px)' },
  transition: { duration: 0.95, ease: SILK_EASE },
};

const BREEZE_PETALS = [
  { id: 1, top: '18%', delay: 0.0, size: 12, color: '#E8BFC6', driftY: 36 },
  { id: 2, top: '34%', delay: 0.07, size: 15, color: '#F2DCE0', driftY: -24 },
  { id: 3, top: '52%', delay: 0.12, size: 11, color: '#D48C94', driftY: 28 },
  { id: 4, top: '68%', delay: 0.05, size: 14, color: '#E5D4B3', driftY: -30 },
  { id: 5, top: '80%', delay: 0.15, size: 12, color: '#F5DCE0', driftY: 20 },
];

export function FilmExperience({
  media,
  onGentleBurst,
  onSelectCake,
  cakeJustFinished,
  onConsumeCakeFinished,
  onReplayFromSplash,
}: FilmExperienceProps) {
  const [step, setStep] = useState<FlowStep>(1);

  const stepBackdrops: Record<FlowStep, string> = {
    1: media.scene1Backdrop,
    2: media.scene2Backdrop,
    3: media.scene3Backdrop,
    4: media.memories[0]?.url || media.globalRoseBackdrop,
    5: media.memories[4]?.url || media.globalRoseBackdrop,
    6: media.memories[3]?.url || media.scene3Backdrop,
    7: media.memories[5]?.url || media.globalRoseBackdrop,
    8: media.globalRoseBackdrop,
  };

  // Step 4: Photo memories
  const [photoIdx, setPhotoIdx] = useState(0);

  // Step 5: 4 Little Gold Stars
  const [litStars, setLitStars] = useState<number[]>([]);

  // Step 6: 4 English Flashcards
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  // Step 8: Final Surprise Reveal (Authentic Paper Letter + Handwriting Typewriter + P.S. Keepsakes)
  const [surpriseOpened, setSurpriseOpened] = useState(false);
  const [psPanel, setPsPanel] = useState<'none' | 'voucher' | 'wish'>('none');
  const [letterCharIndex, setLetterCharIndex] = useState(0);
  const [lanternWish, setLanternWish] = useState<string | null>(null);

  const fullLetterScript = `${media.letterSalutation}\n\n${media.letterBody}`;
  const isLetterFinished = letterCharIndex >= fullLetterScript.length;
  const [savedWish, setSavedWish] = useState<string>(() => {
    try {
      return window.localStorage.getItem(WISH_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [wishDraft, setWishDraft] = useState(savedWish);

  const photos = media.memories;

  // Seamless automatic emotional flow for the opening 3 poetic beats (1 → 2 → 3 → 4)
  useEffect(() => {
    if (step > 3) return;
    const durations: Record<1 | 2 | 3, number> = {
      1: 6800,
      2: 7400,
      3: 8000,
    };
    audioEngine.playStarChime(step - 1);
    const timer = window.setTimeout(() => {
      setStep((prev) => (prev + 1) as FlowStep);
    }, durations[step as 1 | 2 | 3]);

    return () => window.clearTimeout(timer);
  }, [step]);

  // Gentle auto-play slideshow during Step 4
  useEffect(() => {
    if (step !== 4) return;
    const timer = window.setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % photos.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [step, photos.length]);

  // Automatically glide into Step 8 (Final Surprise) right after cutting the 3D cake!
  useEffect(() => {
    if (cakeJustFinished && step === 7) {
      onConsumeCakeFinished();
      const t = window.setTimeout(() => {
        setStep(8);
        audioEngine.playStarChime(4);
      }, 350);
      return () => window.clearTimeout(t);
    }
  }, [cakeJustFinished, step, onConsumeCakeFinished]);

  // Organic handwriting typewriter effect for the opened letter
  useEffect(() => {
    if (step !== 8 || !surpriseOpened || letterCharIndex >= fullLetterScript.length) {
      return;
    }

    const currentChar = fullLetterScript[letterCharIndex];
    let delay = 28;
    if (currentChar === '\n') delay = 190;
    else if (currentChar === '.' || currentChar === '…') delay = 210;
    else if (currentChar === ',' || currentChar === '—') delay = 105;

    const timer = window.setTimeout(() => {
      setLetterCharIndex((prev) => prev + 1);
      if (letterCharIndex % 4 === 0 && currentChar !== ' ' && currentChar !== '\n') {
        audioEngine.playTypeTick();
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [step, surpriseOpened, letterCharIndex, fullLetterScript]);

  const advanceTo = (next: FlowStep) => {
    audioEngine.playPaperFlip();
    setStep(next);
  };

  const handleTapStar = (idx: number) => {
    if (litStars.includes(idx)) return;
    const next = [...litStars, idx];
    setLitStars(next);
    audioEngine.playStarChime(next.length - 1);
    if (next.length === HONG_VAN_CONFIG.littleStars.words.length) {
      window.setTimeout(() => {
        audioEngine.playCelebrationChord();
        onGentleBurst();
      }, 240);
    }
  };

  const handleOpenFinalSurprise = () => {
    setLetterCharIndex(0);
    setSurpriseOpened(true);
    audioEngine.playCelebrationChord();
    onGentleBurst();
  };

  const handleSaveWish = () => {
    const trimmed = wishDraft.trim();
    if (!trimmed) {
      toast('Em hãy viết một điều ước nhỏ trước khi lưu nhé 🤍');
      return;
    }
    try {
      window.localStorage.setItem(WISH_STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage error
    }
    setSavedWish(trimmed);
    setLanternWish(trimmed);
    audioEngine.playCelebrationChord();
    onGentleBurst();
    toast.success('Đã thả đèn trời mang theo điều ước tuổi 26 của Hồng Vân ✨');
  };

  const handleDownloadPostcard = () => {
    audioEngine.playStarChime(4);
    downloadKeepsakePostcard({
      recipientName: HONG_VAN_CONFIG.recipientName,
      age: HONG_VAN_CONFIG.age,
      wishText: savedWish || wishDraft,
      closing: media.letterClosing,
      signature: media.letterSignature,
    });
    toast.success('Đã lưu tấm bưu thiếp kỷ niệm tuổi 26 về máy 💌');
  };

  const allStarsLit = litStars.length === HONG_VAN_CONFIG.littleStars.words.length;
  const flippedCount = Object.values(flippedCards).filter(Boolean).length;

  // Dynamic Sky Atmosphere Lighting: Morning Mist → School Sunlight → Highland Afternoon → Rose Cloud Sunset
  const skyAtmosphere: Record<FlowStep, string> = {
    1: 'linear-gradient(180deg, rgba(232,238,244,0.68) 0%, rgba(250,247,242,0.74) 55%, rgba(248,233,237,0.82) 100%)',
    2: 'linear-gradient(180deg, rgba(238,242,245,0.64) 0%, rgba(252,246,236,0.72) 55%, rgba(249,235,236,0.82) 100%)',
    3: 'linear-gradient(180deg, rgba(252,242,222,0.62) 0%, rgba(250,245,238,0.72) 55%, rgba(246,231,234,0.84) 100%)',
    4: 'linear-gradient(180deg, rgba(253,241,218,0.58) 0%, rgba(250,246,240,0.72) 55%, rgba(247,232,235,0.84) 100%)',
    5: 'linear-gradient(180deg, rgba(248,224,206,0.56) 0%, rgba(250,241,236,0.72) 55%, rgba(245,224,229,0.84) 100%)',
    6: 'linear-gradient(180deg, rgba(244,212,202,0.56) 0%, rgba(249,237,235,0.72) 55%, rgba(242,216,223,0.84) 100%)',
    7: 'linear-gradient(180deg, rgba(232,182,192,0.52) 0%, rgba(247,226,224,0.7) 55%, rgba(245,218,194,0.82) 100%)',
    8: 'linear-gradient(180deg, rgba(224,166,178,0.52) 0%, rgba(246,220,222,0.68) 52%, rgba(244,214,182,0.82) 100%)',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="relative z-10 flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-12 sm:px-8"
    >
      {/* Dreamy Soft Rose / Highland / Classroom Photographic Backdrop + Dawn-to-Rose-Sunset Sky Light */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`backdrop-${step}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="pointer-events-none fixed inset-0 z-0"
        >
          <motion.img
            src={stepBackdrops[step]}
            alt=""
            aria-hidden="true"
            initial={{ scale: 1.03 }}
            animate={{ scale: 1.11 }}
            transition={{ duration: 16, ease: 'linear' }}
            className="h-full w-full object-cover opacity-[0.21] saturate-[0.84]"
          />
          <div
            className="absolute inset-0 transition-all duration-[2000ms]"
            style={{ background: skyAtmosphere[step] }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Soft Silk-Mist & Petal-Breeze Transition Overlay on Every Scene Change */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`breeze-${step}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
        >
          {/* Whisper-soft warm light veil breathing in & out */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.28, 0] }}
            transition={{ duration: 1.15, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,253,248,0.85),rgba(244,228,230,0.45))]"
          />
          {/* Silky rose petals gliding gently across the frame */}
          {BREEZE_PETALS.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: '-8vw', y: 0, opacity: 0, rotate: -25 }}
              animate={{
                x: '108vw',
                y: p.driftY,
                opacity: [0, 0.72, 0.65, 0],
                rotate: 95,
              }}
              transition={{
                duration: 1.45,
                delay: p.delay,
                ease: [0.25, 0.8, 0.35, 1],
              }}
              style={{
                top: p.top,
                width: p.size,
                height: p.size * 0.6,
                backgroundColor: p.color,
              }}
              className="absolute left-0 rounded-full blur-[0.3px]"
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Pure, Uncluttered Center Stage */}
      <main className="relative z-10 mx-auto w-full max-w-3xl">
        <AnimatePresence mode="wait">
          {/* STEP 1: Opening Rose Cloud & Blossoms */}
          {step === 1 && (
            <motion.div
              key="step-1"
              {...SCENE_MOTION}
              className="text-center"
            >
              <div className="mb-6 flex justify-center">
                <BloomingFlower className="h-22 w-22" />
              </div>
              <p className="text-[11px] font-medium tracking-[0.3em] text-[#C5A059] uppercase">
                FOR HỒNG VÂN · TUỔI 26
              </p>
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 1.1 }}
                className="mt-5 font-serif text-3xl leading-relaxed text-[#3A3132] sm:text-5xl"
              >
                “Hồng Vân — cái tên dịu như một{' '}
                <span className="soft-gold-text font-semibold">áng mây hồng</span>{' '}
                trôi qua bầu trời buổi sớm bình yên.”
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 1 }}
                className="mx-auto mt-6 max-w-lg text-sm font-light leading-relaxed text-[#7C6E70] sm:text-base"
              >
                Như một đóa hoa hồng phấn nở thật lặng lẽ — không cần ồn ào, vẫn khiến cả thế giới của anh trở nên dịu dàng.
              </motion.p>
            </motion.div>
          )}

          {/* STEP 2: School & Students */}
          {step === 2 && (
            <motion.div
              key="step-2"
              {...SCENE_MOTION}
              className="paper-card rounded-3xl px-8 py-12 text-center sm:px-12"
            >
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
                LITTLE CLASSROOMS · EVERY DAY
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 1 }}
                className="mt-5 font-serif text-2xl leading-relaxed text-[#3A3132] sm:text-4xl"
              >
                Anh luôn thương cách em dành trọn sự kiên nhẫn cho mái trường và những bạn nhỏ lớp tiểu học…
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 1 }}
                className="mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-[#7C6E70] sm:text-base"
              >
                Từng từ tiếng Anh em dạy, từng ngôi sao vàng em khen thưởng — có những hôm về nhà giọng hơi khản, mắt hơi mỏi, nhưng ánh mắt em vẫn sáng lên khi kể chuyện về học trò.
              </motion.p>
            </motion.div>
          )}

          {/* STEP 3: Sensitive Heart & Highland Peace */}
          {step === 3 && (
            <motion.div
              key="step-3"
              {...SCENE_MOTION}
              className="text-center"
            >
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
                GỬI TRÁI TIM NHẠY CẢM CỦA ANH
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 1.1 }}
                className="mt-5 font-serif text-2xl leading-relaxed text-[#3A3132] sm:text-4xl"
              >
                Anh biết em hay suy nghĩ nhiều, hay giữ nỗi mệt trong lòng để không làm ai phải lo lắng…
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 1.1 }}
                className="mx-auto mt-6 max-w-xl font-serif text-xl italic leading-relaxed text-[#B56A73] sm:text-2xl"
              >
                “Sang tuổi 26 rồi, em không cần phải gồng mình nữa đâu. Mệt thì tựa vào anh, cắm một bình hoa em thích, rồi mình cùng nhau tận hưởng những ngày thật bình yên nhé.”
              </motion.p>
            </motion.div>
          )}

          {/* STEP 4: Photo Memories — Flowers, Highlands, Classroom */}
          {step === 4 && (
            <motion.div
              key="step-4"
              {...SCENE_MOTION}
              className="mx-auto w-full max-w-2xl text-center"
            >
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
                {HONG_VAN_CONFIG.memories.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#3A3132]">
                {HONG_VAN_CONFIG.memories.title}
              </h2>

              <div className="paper-card mt-6 rounded-3xl p-4 sm:p-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F4E4E6]/40">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={photos[photoIdx].id}
                      src={photos[photoIdx].url}
                      alt={photos[photoIdx].caption}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.85 }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() => setPhotoIdx((p) => (p === 0 ? photos.length - 1 : p - 1))}
                    aria-label="Ảnh trước"
                    className="absolute top-1/2 left-3 -translate-y-1/2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FDFBF7]/80 text-[#3A3132] shadow-sm backdrop-blur"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoIdx((p) => (p + 1) % photos.length)}
                    aria-label="Ảnh tiếp theo"
                    className="absolute top-1/2 right-3 -translate-y-1/2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FDFBF7]/80 text-[#3A3132] shadow-sm backdrop-blur"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4">
                  <p className="font-serif text-xl font-medium text-[#3A3132] sm:text-2xl">
                    {photos[photoIdx].caption}
                  </p>
                  <p className="mt-1 font-serif text-sm italic text-[#7C6E70]">
                    {photos[photoIdx].subcaption}
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => advanceTo(5)}
                className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D48C94]/45 bg-[#FDFBF7]/90 px-6 py-2.5 text-sm font-medium text-[#B56A73] shadow-xs transition-colors hover:bg-[#FBF4F5]"
              >
                <span>Đi tiếp cùng anh nhé</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </motion.div>
          )}

          {/* STEP 5: 4 Little Gold Stars for Teacher */}
          {step === 5 && (
            <motion.div
              key="step-5"
              {...SCENE_MOTION}
              className="paper-card mx-auto w-full max-w-2xl rounded-3xl px-6 py-11 text-center sm:px-10"
            >
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
                {HONG_VAN_CONFIG.littleStars.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#3A3132]">
                {HONG_VAN_CONFIG.littleStars.title}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm font-light text-[#7C6E70]">
                {HONG_VAN_CONFIG.littleStars.subtitle}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                {HONG_VAN_CONFIG.littleStars.words.map((word, idx) => {
                  const isLit = litStars.includes(idx);
                  return (
                    <motion.button
                      key={word}
                      type="button"
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleTapStar(idx)}
                      className={`flex min-h-[118px] cursor-pointer flex-col items-center justify-center rounded-2xl border p-4 transition-all ${
                        isLit
                          ? 'border-[#C5A059]/60 bg-[#FBF4F5]'
                          : 'border-[#E8CDD1]/70 bg-[#FAF7F2]/85 hover:border-[#D48C94]'
                      }`}
                    >
                      <Star
                        className={`h-7 w-7 transition-all duration-500 ${
                          isLit
                            ? 'scale-110 fill-[#C5A059] text-[#C5A059]'
                            : 'text-[#D48C94]/70'
                        }`}
                      />
                      <span className="mt-2.5 font-serif text-lg text-[#3A3132]">
                        {isLit ? word : `Ngôi sao #${idx + 1}`}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {allStarsLit && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="mt-7 border-t border-[#E8CDD1]/55 pt-6"
                  >
                    <p className="font-serif text-base italic text-[#3A3132]">
                      “{HONG_VAN_CONFIG.littleStars.completeMessage}”
                    </p>
                    <button
                      type="button"
                      onClick={() => advanceTo(6)}
                      className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D48C94] px-6 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-xs transition-colors hover:bg-[#B56A73]"
                    >
                      <span>Mở từ điển nhỏ về em</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* STEP 6: 4 Bilingual English Flashcards */}
          {step === 6 && (
            <motion.div
              key="step-6"
              {...SCENE_MOTION}
              className="w-full text-center"
            >
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
                {HONG_VAN_CONFIG.flashcards.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#3A3132]">
                {HONG_VAN_CONFIG.flashcards.title}
              </h2>
              <p className="mt-1.5 text-xs text-[#7C6E70]">
                Chạm nhẹ vào từng tấm thẻ từ vựng để lật xem định nghĩa anh viết cho em
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
                {HONG_VAN_CONFIG.flashcards.cards.map((card, idx) => {
                  const isFlipped = !!flippedCards[card.id];
                  return (
                    <div key={card.id} className="perspective-1000 h-[205px]">
                      <button
                        type="button"
                        onClick={() => {
                          audioEngine.playPaperFlip();
                          setFlippedCards((prev) => ({ ...prev, [card.id]: !prev[card.id] }));
                        }}
                        className="relative h-full w-full cursor-pointer text-left"
                      >
                        <div
                          className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                            isFlipped ? 'rotate-y-180' : ''
                          }`}
                        >
                          <div className="paper-card backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl p-5">
                            <div className="flex items-center justify-between text-[11px] text-[#C5A059]">
                              <span className="inline-flex items-center gap-1 uppercase">
                                <BookOpen className="h-3.5 w-3.5" /> 0{idx + 1}
                              </span>
                              <span className="italic text-[#7C6E70]">{card.partOfSpeech}</span>
                            </div>
                            <div className="text-center">
                              <h3 className="font-serif text-3xl font-medium text-[#3A3132]">
                                {card.word}
                              </h3>
                              <p className="mt-1 text-xs text-[#B56A73]">{card.phonetic}</p>
                            </div>
                            <p className="flex items-center justify-center gap-1 text-[11px] text-[#7C6E70]/80">
                              <RotateCw className="h-3 w-3" /> Chạm để lật thẻ
                            </p>
                          </div>

                          <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#D48C94]/45 bg-[#FBF4F5] p-5">
                            <span className="font-serif text-lg font-semibold text-[#B56A73]">
                              {card.word}
                            </span>
                            <p className="text-xs leading-relaxed text-[#3A3132] sm:text-sm">
                              {card.meaningForHer}
                            </p>
                            <p className="font-serif text-xs italic text-[#7C6E70]">
                              “{card.note}”
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => advanceTo(7)}
                className={`mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                  flippedCount > 0
                    ? 'bg-[#D48C94] text-[#FDFBF7] shadow-xs hover:bg-[#B56A73]'
                    : 'border border-[#D48C94]/40 bg-[#FDFBF7]/85 text-[#7C6E70] hover:text-[#3A3132]'
                }`}
              >
                <span>Cùng thổi nến tuổi 26 nhé</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </motion.div>
          )}

          {/* STEP 7: 3D Birthday Cake Cutting → Auto-glides to Final Surprise after cutting */}
          {step === 7 && (
            <motion.div
              key="step-7"
              {...SCENE_MOTION}
              className="w-full text-center"
            >
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
                {HONG_VAN_CONFIG.cakes.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#3A3132] sm:text-4xl">
                {HONG_VAN_CONFIG.cakes.title}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm font-light text-[#7C6E70]">
                Chọn một vị bánh em thích để thổi nến và cắt bánh 3D — xong rồi sẽ có một bất ngờ cuối cùng chờ em nhé.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {HONG_VAN_CONFIG.cakes.flavors.map((flavor, idx) => (
                  <button
                    key={flavor.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playStarChime(idx);
                      onSelectCake(flavor);
                    }}
                    className="paper-card group flex cursor-pointer flex-col items-center justify-between rounded-2xl p-4 text-center transition-transform hover:-translate-y-1"
                  >
                    <div
                      className="flex h-20 w-full items-center justify-center rounded-xl border border-[#E8CDD1]/50"
                      style={{ background: flavor.previewGradient }}
                    >
                      <Flame className="h-6 w-6 text-[#C5A059] transition-transform group-hover:scale-110" />
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-medium text-[#3A3132]">
                      {flavor.name}
                    </h3>
                    <span className="mt-1 text-[11px] text-[#B56A73]">Thổi nến 3D →</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => advanceTo(8)}
                className="mt-7 inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#7C6E70]/85 transition-colors hover:text-[#B56A73]"
              >
                <span>Hoặc mở ngay bất ngờ cuối cùng</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}

          {/* STEP 8: THE GRAND FINALE SURPRISE REVEAL */}
          {step === 8 && (
            <motion.div
              key="step-8"
              {...SCENE_MOTION}
              className="mx-auto w-full max-w-2xl"
            >
              <AnimatePresence mode="wait">
                {!surpriseOpened ? (
                  <Envelope3DReveal
                    key="sealed-envelope-3d"
                    onOpenedComplete={handleOpenFinalSurprise}
                  />
                ) : (
                  /* Authentic Handwritten Stationery Paper Letter + P.S. Keepsake */
                  <motion.article
                    key="opened-surprise"
                    initial={{ opacity: 0, y: 24, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.95, ease: 'easeOut' }}
                    className="relative overflow-hidden rounded-3xl border border-[#D48C94]/35 bg-[#FDFBF7] px-7 py-10 shadow-[0_24px_60px_-22px_rgba(58,49,50,0.16)] sm:px-12 sm:py-14"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, rgba(212, 140, 148, 0.12) 36px)',
                      backgroundPositionY: '26px',
                    }}
                  >
                    {/* Subtle wax-seal & flower stationery letterhead */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8CDD1]/70 pb-5">
                      <div className="flex items-center gap-3">
                        <BloomingFlower className="h-11 w-11" />
                        <div className="text-left">
                          <p className="text-[10px] font-medium tracking-[0.26em] text-[#C5A059] uppercase">
                            THƯ GỬI HỒNG VÂN
                          </p>
                          <p className="font-serif text-sm italic text-[#7C6E70]">
                            Ngày em tròn 26 tuổi
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!isLetterFinished && (
                          <button
                            type="button"
                            onClick={() => setLetterCharIndex(fullLetterScript.length)}
                            className="cursor-pointer rounded-full border border-[#E8CDD1] bg-[#FAF7F2] px-3 py-1 text-[11px] text-[#7C6E70] transition-colors hover:border-[#D48C94] hover:text-[#3A3132]"
                          >
                            Hiện trọn lá thư
                          </button>
                        )}
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D4B3] bg-[#FAF7F2] px-3 py-1 text-[11px] font-medium text-[#B56A73]">
                          <Heart className="h-3 w-3 fill-[#D48C94]/40" />
                          <span>Riêng cho em</span>
                        </span>
                      </div>
                    </div>

                    {/* Handwritten Letter Body — Live Character-by-Character Writing */}
                    {(() => {
                      const typed = fullLetterScript.slice(0, letterCharIndex);
                      const parts = typed.split('\n\n');
                      const typedSalutation = parts[0] || '';
                      const typedParagraphs = parts.slice(1);
                      const cursorEl = !isLetterFinished ? (
                        <span className="ml-0.5 inline-block h-5 w-[2px] align-middle bg-[#B56A73] animate-cursor-blink" />
                      ) : null;

                      return (
                        <div className="mt-8 text-left">
                          <h3 className="min-h-[42px] font-script text-3xl text-[#B56A73] sm:text-4xl">
                            {typedSalutation}
                            {typedParagraphs.length === 0 && cursorEl}
                          </h3>

                          <div className="mt-6 min-h-[220px] space-y-5 font-handwriting text-[20px] leading-[36px] text-[#3A3132]/95 sm:text-[22px]">
                            {typedParagraphs.map((paragraph, i) => (
                              <p key={i}>
                                {paragraph}
                                {i === typedParagraphs.length - 1 && cursorEl}
                              </p>
                            ))}
                          </div>

                          {isLetterFinished && (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.9 }}
                              className="mt-9 text-right"
                            >
                              <p className="font-handwriting text-xl text-[#7C6E70]">
                                {media.letterClosing}
                              </p>
                              <p className="mt-1 font-script text-4xl text-[#B56A73]">
                                {media.letterSignature}
                              </p>
                            </motion.div>
                          )}
                        </div>
                      );
                    })()}

                    {/* P.S. Tucked inside the envelope below the signature */}
                    {isLetterFinished && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.8 }}
                        className="mt-10 rounded-2xl border border-[#E8CDD1]/70 bg-[#FAF7F2]/92 p-5 text-left"
                      >
                      <p className="text-xs font-medium tracking-[0.2em] text-[#C5A059] uppercase">
                        Tái bút (P.S.)
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#7C6E70]">
                        Trong phong bì này anh có kẹp thêm một tấm phiếu nhỏ ngoài đời thực và một khoảng giấy nhỏ để em viết điều ước tuổi 26:
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            audioEngine.playPaperFlip();
                            setPsPanel((p) => (p === 'voucher' ? 'none' : 'voucher'));
                          }}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                            psPanel === 'voucher'
                              ? 'bg-[#D48C94] text-[#FDFBF7]'
                              : 'border border-[#D48C94]/45 bg-[#FDFBF7] text-[#B56A73] hover:bg-[#FBF4F5]'
                          }`}
                        >
                          <Gift className="h-3.5 w-3.5" />
                          <span>Mở Phiếu Đặc Quyền Tuổi 26</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            audioEngine.playPaperFlip();
                            setPsPanel((p) => (p === 'wish' ? 'none' : 'wish'));
                          }}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                            psPanel === 'wish'
                              ? 'bg-[#D48C94] text-[#FDFBF7]'
                              : 'border border-[#E8CDD1] bg-[#FDFBF7] text-[#7C6E70] hover:border-[#D48C94] hover:text-[#3A3132]'
                          }`}
                        >
                          <Feather className="h-3.5 w-3.5" />
                          <span>Thả đèn trời điều ước tuổi 26</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleDownloadPostcard}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C5A059]/45 bg-[#FDFBF7] px-4 py-2 text-xs font-medium text-[#8C6D32] transition-colors hover:bg-[#FAF3E4]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Lưu bưu thiếp tuổi 26</span>
                        </button>
                      </div>

                      <AnimatePresence mode="wait">
                        {psPanel === 'voucher' && (
                          <motion.div
                            key="ps-voucher"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            className="mt-5 rounded-2xl border border-[#C5A059]/45 bg-[#FDFBF7] px-5 py-6 text-center"
                          >
                            <span className="inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.26em] text-[#C5A059] uppercase">
                              <Sparkles className="h-3 w-3" />
                              {HONG_VAN_CONFIG.giftVoucher.voucherCode}
                            </span>
                            <h4 className="mt-2 font-serif text-2xl font-medium text-[#3A3132]">
                              {media.voucherTitle}
                            </h4>
                            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#3A3132]/90">
                              {media.voucherDescription}
                            </p>
                            <p className="mt-3 text-[11px] italic text-[#7C6E70]">
                              {HONG_VAN_CONFIG.giftVoucher.voucherFootnote}
                            </p>
                          </motion.div>
                        )}

                        {psPanel === 'wish' && (
                          <motion.div
                            key="ps-wish"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            className="mt-5 rounded-2xl border border-[#E8CDD1] bg-[#FDFBF7] p-4"
                          >
                            <textarea
                              value={wishDraft}
                              onChange={(e) => setWishDraft(e.target.value.slice(0, 300))}
                              rows={3}
                              placeholder="Viết một điều nhỏ em mong nhất trong năm 26 tuổi để thả lên bầu trời hoàng hôn..."
                              className="w-full resize-none rounded-xl border border-[#E8CDD1] bg-[#FAF7F2] p-3 text-sm text-[#3A3132] outline-none focus:border-[#D48C94]"
                            />
                            <div className="mt-2.5 flex items-center justify-between">
                              <span className="text-[11px] text-[#7C6E70]">{wishDraft.length} / 300</span>
                              <button
                                type="button"
                                onClick={handleSaveWish}
                                className="cursor-pointer rounded-full bg-[#D48C94] px-4 py-1.5 text-xs font-medium text-[#FDFBF7] hover:bg-[#B56A73]"
                              >
                                Thả đèn trời điều ước ✨
                              </button>
                            </div>
                            {savedWish && (
                              <p className="mt-3 rounded-xl bg-[#FBF4F5] px-3.5 py-2.5 font-serif text-sm italic text-[#3A3132]">
                                “{savedWish}”
                              </p>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                    )}

                    <div className="mt-7 flex items-center justify-between border-t border-[#E8CDD1]/50 pt-4 text-xs text-[#7C6E70]">
                      <span>{HONG_VAN_CONFIG.footer.signature}</span>
                      <button
                        type="button"
                        onClick={onReplayFromSplash}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-[#B56A73] hover:underline"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Xem lại từ đầu</span>
                      </button>
                    </div>
                  </motion.article>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {lanternWish && (
          <WishLanternOverlay
            wishText={lanternWish}
            onClose={() => setLanternWish(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
