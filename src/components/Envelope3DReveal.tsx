import { useState } from 'react';
import { motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { audioEngine } from '../lib/audioEngine';
import { BloomingFlower } from './FloralDecorations';

interface Envelope3DRevealProps {
  onOpenedComplete: () => void;
}

const PRESSED_PETALS = [
  { id: 1, x: -75, y: 120, rotate: -45, delay: 0.25, color: '#E8BFC6', size: 12 },
  { id: 2, x: 82, y: 135, rotate: 52, delay: 0.3, color: '#D48C94', size: 14 },
  { id: 3, x: -40, y: 150, rotate: -80, delay: 0.35, color: '#F2DCE0', size: 11 },
  { id: 4, x: 45, y: 145, rotate: 74, delay: 0.38, color: '#E5D4B3', size: 10 },
  { id: 5, x: -95, y: 95, rotate: -30, delay: 0.42, color: '#DFABB3', size: 13 },
  { id: 6, x: 96, y: 105, rotate: 65, delay: 0.46, color: '#F5DCE0', size: 12 },
  { id: 7, x: -12, y: 160, rotate: 28, delay: 0.5, color: '#D48C94', size: 11 },
  { id: 8, x: 18, y: 155, rotate: -55, delay: 0.54, color: '#E8CDD1', size: 13 },
];

export function Envelope3DReveal({ onOpenedComplete }: Envelope3DRevealProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    audioEngine.playPaperFlip();
    window.setTimeout(() => {
      audioEngine.playCelebrationChord();
    }, 350);
    window.setTimeout(() => {
      onOpenedComplete();
    }, 1550);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.7 }}
      className="paper-card mx-auto max-w-lg rounded-3xl px-7 py-11 text-center sm:px-10"
    >
      <div className="mb-3 flex justify-center">
        <BloomingFlower className="h-14 w-14" />
      </div>

      <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A059] uppercase">
        MỘT BẤT NGỜ NHỎ Ở TRANG CUỐI
      </p>

      <h2 className="mt-2 font-serif text-3xl font-medium text-[#3A3132]">
        Dành riêng cho Hồng Vân tuổi 26…
      </h2>

      {/* Interactive 3D Folding Envelope */}
      <div className="relative mx-auto mt-10 mb-6 flex h-[235px] w-full max-w-[330px] items-end justify-center perspective-1000">
        {/* Pressed Dried Rose Petals Falling Out when Opened */}
        {opening &&
          PRESSED_PETALS.map((petal) => (
            <motion.span
              key={petal.id}
              initial={{ opacity: 0, x: 0, y: -60, scale: 0.6, rotate: 0 }}
              animate={{
                opacity: [0, 0.95, 0.85, 0],
                x: petal.x,
                y: petal.y,
                scale: 1,
                rotate: petal.rotate,
              }}
              transition={{
                duration: 1.35,
                delay: petal.delay,
                ease: 'easeOut',
              }}
              style={{
                width: petal.size,
                height: petal.size * 0.62,
                backgroundColor: petal.color,
              }}
              className="pointer-events-none absolute top-14 left-1/2 z-30 rounded-full shadow-xs"
            />
          ))}

        {/* Envelope Container */}
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Mở phong bì thư 3D gửi Hồng Vân"
          className="group relative h-[196px] w-full cursor-pointer text-left"
        >
          {/* Envelope Back Interior */}
          <div className="absolute inset-0 rounded-2xl border border-[#D48C94]/40 bg-[#EFE4E6] shadow-inner" />

          {/* Sliding Ruled Stationery Letter Paper Inside Envelope */}
          <motion.div
            initial={{ y: 12, opacity: 0.95 }}
            animate={
              opening
                ? { y: -112, opacity: 1, scale: 1.03 }
                : { y: 12, opacity: 0.95, scale: 1 }
            }
            transition={{ duration: 0.95, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-4 bottom-4 left-4 z-10 h-[168px] rounded-xl border border-[#E8CDD1] bg-[#FDFBF7] px-5 py-4 shadow-md"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent 0px, transparent 19px, rgba(212, 140, 148, 0.16) 20px)',
            }}
          >
            <p className="font-script text-xl text-[#B56A73]">Hồng Vân thương mến,</p>
            <p className="mt-2 font-handwriting text-xs leading-5 text-[#7C6E70]">
              Chúc mừng sinh nhật tuổi 26 của em. Anh viết vài dòng thật chậm để gửi đến em…
            </p>
          </motion.div>

          {/* Envelope Front Pocket (Left, Right, Bottom Folds) */}
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl">
            <svg viewBox="0 0 330 196" className="h-full w-full" preserveAspectRatio="none">
              {/* Left side fold */}
              <polygon points="0,0 165,108 0,196" fill="#FAF2F3" stroke="#E5CCD0" strokeWidth="1" />
              {/* Right side fold */}
              <polygon points="330,0 165,108 330,196" fill="#F8EEF0" stroke="#E5CCD0" strokeWidth="1" />
              {/* Bottom fold */}
              <polygon points="0,196 165,92 330,196" fill="#FDFBF7" stroke="#DFC0C5" strokeWidth="1.1" />
            </svg>
          </div>

          {/* 3D Animated Top Flap */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={opening ? { rotateX: 175 } : { rotateX: 0 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
            className={`pointer-events-none absolute top-0 right-0 left-0 h-[112px] ${
              opening ? 'z-0' : 'z-30'
            }`}
          >
            <svg viewBox="0 0 330 112" className="h-full w-full drop-shadow-sm" preserveAspectRatio="none">
              <polygon
                points="0,0 330,0 165,106"
                fill="#F7EAEC"
                stroke="#D48C94"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>

          {/* Embossed HV Wax Seal */}
          <motion.div
            animate={
              opening
                ? { scale: 0.7, opacity: 0, y: -14 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.35 }}
            className="absolute top-[82px] left-1/2 z-40 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#E5D4B3] bg-[#C97B84] text-[#FDFBF7] shadow-[0_10px_24px_-6px_rgba(181,106,115,0.65)] transition-transform group-hover:scale-105"
          >
            <span className="font-serif text-lg font-semibold tracking-widest">HV</span>
          </motion.div>
        </button>
      </div>

      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#B56A73]">
        <MailOpen className="h-3.5 w-3.5" />
        <span>
          {opening
            ? 'Đang mở phong bì thư gửi Hồng Vân…'
            : 'Chạm vào phong bì dấu sáp HV để mở lá thư tay'}
        </span>
      </p>
    </motion.div>
  );
}
