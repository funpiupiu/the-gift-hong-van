import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Pause, Play, SkipForward } from 'lucide-react';
import { HONG_VAN_CONFIG } from '../config/hongVanContent';
import { audioEngine } from '../lib/audioEngine';
import { BloomingFlower } from './FloralDecorations';

interface CinematicIntroProps {
  onComplete: () => void;
}

type SceneId = 1 | 2 | 3 | 4 | 5;

const FILM_SCENES: Record<
  SceneId,
  {
    code: string;
    title: string;
    durationMs: number;
    backdropUrl: string;
    kenBurnsFrom: { scale: number; x: string; y: string };
    kenBurnsTo: { scale: number; x: string; y: string };
  }
> = {
  1: {
    code: 'CẢNH 01 / 05',
    title: 'Áng Mây Hồng & Sắc Hoa Sớm',
    durationMs: 7200,
    backdropUrl:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1400&q=80',
    kenBurnsFrom: { scale: 1.04, x: '0%', y: '0%' },
    kenBurnsTo: { scale: 1.14, x: '-1.5%', y: '-1%' },
  },
  2: {
    code: 'CẢNH 02 / 05',
    title: 'Mái Trường & Những Đôi Mắt Nhỏ',
    durationMs: 7400,
    backdropUrl:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=80',
    kenBurnsFrom: { scale: 1.08, x: '-1.5%', y: '0%' },
    kenBurnsTo: { scale: 1.02, x: '1.5%', y: '-1%' },
  },
  3: {
    code: 'CẢNH 03 / 05',
    title: 'Gửi Trái Tim Nhạy Cảm',
    durationMs: 8200,
    backdropUrl:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80',
    kenBurnsFrom: { scale: 1.03, x: '1%', y: '1%' },
    kenBurnsTo: { scale: 1.13, x: '-1%', y: '-1.5%' },
  },
  4: {
    code: 'CẢNH 04 / 05',
    title: 'Tin Nhắn Nhỏ Từ Anh',
    durationMs: 7800,
    backdropUrl:
      'https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=1400&q=80',
    kenBurnsFrom: { scale: 1.06, x: '0%', y: '1%' },
    kenBurnsTo: { scale: 1.12, x: '0%', y: '-1%' },
  },
  5: {
    code: 'CẢNH 05 / 05',
    title: 'Chương Mới: Tuổi 26',
    durationMs: 5600,
    backdropUrl:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80',
    kenBurnsFrom: { scale: 1.02, x: '0%', y: '0%' },
    kenBurnsTo: { scale: 1.1, x: '0%', y: '-1%' },
  },
};

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [scene, setScene] = useState<SceneId>(1);
  const [paused, setPaused] = useState(false);
  const [visibleMessages, setVisibleMessages] = useState(0);

  const currentScene = FILM_SCENES[scene];

  // Auto-advance film scenes when not paused
  useEffect(() => {
    if (paused) return;

    if (scene === 5) {
      audioEngine.playCelebrationChord();
    } else {
      audioEngine.playStarChime(scene - 1);
    }

    const timer = window.setTimeout(() => {
      if (scene < 5) {
        setScene((prev) => (prev + 1) as SceneId);
      } else {
        onComplete();
      }
    }, currentScene.durationMs);

    return () => window.clearTimeout(timer);
  }, [scene, paused, currentScene.durationMs, onComplete]);

  // Progressive chat bubbles in Scene 4
  useEffect(() => {
    if (scene !== 4) {
      setVisibleMessages(0);
      return;
    }
    const timers: number[] = [];
    const total = HONG_VAN_CONFIG.intro.stage2.messages.length;
    for (let i = 1; i <= total; i++) {
      timers.push(
        window.setTimeout(() => {
          setVisibleMessages(i);
          audioEngine.playStarChime(i - 1);
        }, i * 1650)
      );
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [scene]);

  const handleNextScene = () => {
    audioEngine.playPaperFlip();
    if (scene < 5) {
      setScene((prev) => (prev + 1) as SceneId);
    } else {
      onComplete();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9 } }}
      className="fixed inset-0 z-30 flex flex-col justify-between overflow-hidden bg-[#FAF7F2]"
    >
      {/* Soft Ken Burns Cinematic Backdrop */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${scene}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="pointer-events-none absolute inset-0"
        >
          <motion.img
            src={currentScene.backdropUrl}
            alt=""
            aria-hidden="true"
            initial={currentScene.kenBurnsFrom}
            animate={currentScene.kenBurnsTo}
            transition={{
              duration: currentScene.durationMs / 1000,
              ease: 'linear',
            }}
            className="h-full w-full object-cover opacity-22"
          />
          {/* Warm ivory misty veil to keep text ultra-readable & dreamy */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2]/88 via-[#FAF7F2]/72 to-[#FAF7F2]/92" />
        </motion.div>
      </AnimatePresence>

      {/* Top Film Letterbox Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#E8CDD1]/45 bg-[#FDFBF7]/75 px-6 py-4 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#D48C94]" />
          <span className="text-[11px] font-medium tracking-[0.26em] text-[#C5A059] uppercase">
            {currentScene.code}
          </span>
        </div>
        <span className="hidden font-serif text-sm italic text-[#7C6E70] sm:inline">
          {currentScene.title}
        </span>
        <span className="w-10" />
      </div>

      {/* Main Story Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 items-center justify-center px-6 py-8">
        <AnimatePresence mode="wait">
          {scene === 1 && (
            <motion.div
              key="scene-1"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.9 }}
              className="text-center"
            >
              <div className="mb-6 flex justify-center">
                <BloomingFlower className="h-20 w-20" />
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 1 }}
                className="font-serif text-2xl leading-relaxed text-[#3A3132] sm:text-4xl"
              >
                “Hồng Vân — cái tên dịu như một{' '}
                <span className="soft-gold-text font-semibold">áng mây hồng</span>{' '}
                lững lờ qua sườn đồi vùng cao buổi sớm.”
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 1 }}
                className="mx-auto mt-6 max-w-lg text-sm font-light leading-relaxed text-[#7C6E70] sm:text-base"
              >
                Mỗi bông hoa nở lặng lẽ đều mang một vẻ đẹp riêng — và với anh, em chính là điều dịu dàng nhất như thế.
              </motion.p>
            </motion.div>
          )}

          {scene === 2 && (
            <motion.div
              key="scene-2"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.9 }}
              className="paper-card rounded-3xl px-8 py-11 text-center sm:px-12"
            >
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
                LITTLE CLASSROOMS · EVERY DAY
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 1 }}
                className="mt-5 font-serif text-2xl leading-relaxed text-[#3A3132] sm:text-3xl"
              >
                Anh luôn thương cách em dành trọn sự kiên nhẫn cho mái trường và những bạn nhỏ lớp tiểu học…
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 1 }}
                className="mt-5 text-sm font-light leading-relaxed text-[#7C6E70] sm:text-base"
              >
                Từng từ tiếng Anh em dạy, từng ngôi sao nhỏ em khen thưởng — dù có những hôm giọng hơi khản, mắt em vẫn sáng lên khi kể chuyện về học trò.
              </motion.p>
            </motion.div>
          )}

          {scene === 3 && (
            <motion.div
              key="scene-3"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.9 }}
              className="text-center"
            >
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
                A QUIET PROMISE AT 26
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 1.1 }}
                className="mt-5 font-serif text-2xl leading-relaxed text-[#3A3132] sm:text-4xl"
              >
                Anh biết trái tim em rất nhạy cảm, hay suy nghĩ nhiều và hay tự giữ nỗi mệt cho riêng mình…
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.3, duration: 1.1 }}
                className="mx-auto mt-6 max-w-lg font-serif text-xl italic leading-relaxed text-[#B56A73] sm:text-2xl"
              >
                “Sang tuổi 26 rồi, em không cần phải gồng mình mạnh mẽ nữa đâu. Mệt thì tựa vào anh, rồi mình lại cùng nhau đi ngắm mây trên đồi nhé.”
              </motion.p>
            </motion.div>
          )}

          {scene === 4 && (
            <motion.div
              key="scene-4"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.65 }}
              className="mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] border border-[#D48C94]/30 bg-[#FDFBF7]/95 shadow-[0_24px_60px_-20px_rgba(58,49,50,0.16)]"
            >
              <div className="flex items-center justify-between border-b border-[#E8CDD1]/50 bg-[#FBF4F5]/75 px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8CDD1]/70 font-serif text-sm font-semibold text-[#3A3132]">
                    A
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-[#3A3132]">
                      {HONG_VAN_CONFIG.intro.stage2.contactName}
                    </p>
                    <p className="text-[11px] text-[#7C6E70]">
                      {HONG_VAN_CONFIG.intro.stage2.contactStatus}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-[#7C6E70]">20:26</span>
              </div>

              <div className="min-h-[250px] space-y-3.5 px-5 py-6">
                {HONG_VAN_CONFIG.intro.stage2.messages.slice(0, visibleMessages).map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.45 }}
                    className="flex flex-col items-start"
                  >
                    <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-[#F4E4E6]/85 px-4 py-3 text-left text-sm leading-relaxed text-[#3A3132]">
                      {msg.text}
                    </div>
                    <span className="mt-1 pl-1 text-[10px] text-[#7C6E70]/80">
                      {msg.time}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {scene === 5 && (
            <motion.div
              key="scene-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-4 text-center"
            >
              <div className="mb-5 flex justify-center">
                <BloomingFlower className="h-20 w-20" />
              </div>

              <p className="text-xs font-medium tracking-[0.32em] text-[#C5A059] uppercase">
                {HONG_VAN_CONFIG.intro.stage3.eyebrow}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 font-serif text-3xl font-medium sm:text-5xl">
                {HONG_VAN_CONFIG.intro.stage3.words.map((word, index) => {
                  const isAccent = (HONG_VAN_CONFIG.intro.stage3.accentWords as readonly string[]).includes(word);
                  return (
                    <motion.span
                      key={`${word}-${index}`}
                      initial={{ opacity: 0, filter: 'blur(10px)', y: 8 }}
                      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                      transition={{ delay: index * 0.16, duration: 0.7 }}
                      className={isAccent ? 'soft-gold-text font-semibold' : 'text-[#3A3132]'}
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.9, duration: 0.9 }}
                className="mt-6 font-serif text-lg italic text-[#7C6E70]"
              >
                {HONG_VAN_CONFIG.intro.stage3.subline}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Film Progress & Controls */}
      <div className="relative z-10 border-t border-[#E8CDD1]/45 bg-[#FDFBF7]/80 px-6 py-4 backdrop-blur-sm">
        {/* 5 Scene Progress Segments */}
        <div className="mx-auto mb-3.5 grid max-w-xl grid-cols-5 gap-2">
          {([1, 2, 3, 4, 5] as SceneId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setScene(id)}
              aria-label={`Chuyển đến cảnh ${id}`}
              className="h-1.5 cursor-pointer overflow-hidden rounded-full bg-[#E8CDD1]/60"
            >
              <div
                className={`h-full rounded-full bg-[#D48C94] transition-all duration-500 ${
                  id < scene ? 'w-full' : id === scene ? 'w-full opacity-90' : 'w-0'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="mx-auto flex max-w-xl items-center justify-between text-xs text-[#7C6E70]">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E8CDD1] bg-[#FAF7F2] px-3.5 py-1.5 transition-colors hover:border-[#D48C94] hover:text-[#3A3132]"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{paused ? 'Tiếp tục' : 'Tạm dừng'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleNextScene}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D48C94]/45 bg-[#FBF4F5] px-3.5 py-1.5 font-medium text-[#B56A73] transition-colors hover:bg-[#F4E4E6]"
            >
              <span>{scene < 5 ? 'Cảnh tiếp theo' : 'Vào trang thiệp'}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onComplete}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-[#7C6E70] transition-colors hover:text-[#3A3132]"
            >
              <span>Bỏ qua</span>
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
