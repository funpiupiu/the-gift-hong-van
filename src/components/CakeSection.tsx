import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { CakeFlavor, HONG_VAN_CONFIG } from '../config/hongVanContent';
import { audioEngine } from '../lib/audioEngine';

interface CakeSectionProps {
  onSelectCake: (flavor: CakeFlavor) => void;
}

function MinimalCakePreview({ flavor }: { flavor: CakeFlavor }) {
  return (
    <div
      className="relative flex h-36 w-full items-center justify-center rounded-2xl border border-[#E8CDD1]/45"
      style={{ background: flavor.previewGradient }}
    >
      <svg
        viewBox="0 0 140 110"
        className="h-28 w-36 drop-shadow-sm"
        aria-hidden="true"
      >
        {/* Plate */}
        <ellipse cx="70" cy="94" rx="54" ry="8" fill="#FDFBF7" stroke="#C5A059" strokeWidth="1.5" />
        {/* Cake base */}
        <rect x="30" y="54" width="80" height="36" rx="10" fill={flavor.baseColor} />
        {/* Filling line */}
        <rect x="30" y="70" width="80" height="5" fill={flavor.fillingColor} opacity="0.85" />
        {/* Icing top */}
        <path
          d="M30 60 C30 50, 110 50, 110 60 L110 64 C102 68, 96 60, 88 65 C80 70, 74 61, 66 66 C58 70, 50 61, 42 65 C36 68, 30 64, 30 64 Z"
          fill={flavor.icingColor}
        />
        {/* Pearls */}
        {[40, 55, 70, 85, 100].map((cx) => (
          <circle key={cx} cx={cx} cy="56" r="2.2" fill={flavor.accentColor} />
        ))}
        {/* 3 slender candles */}
        {[54, 70, 86].map((x) => (
          <g key={x}>
            <rect x={x - 2} y="30" width="4" height="24" rx="2" fill="#FDFBF7" stroke={flavor.accentColor} strokeWidth="0.8" />
            <ellipse cx={x} cy="24" rx="3" ry="5" fill="#F4C97A" />
            <ellipse cx={x} cy="25" rx="1.5" ry="2.8" fill="#FFF7DF" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function CakeSection({ onSelectCake }: CakeSectionProps) {
  return (
    <section
      aria-label="Chọn chiếc bánh tuổi 26"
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
          {HONG_VAN_CONFIG.cakes.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-medium text-[#3A3132] sm:text-4xl">
          {HONG_VAN_CONFIG.cakes.title}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm font-light leading-relaxed text-[#7C6E70]">
          {HONG_VAN_CONFIG.cakes.subtitle}
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {HONG_VAN_CONFIG.cakes.flavors.map((flavor, idx) => (
          <motion.div
            key={flavor.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: idx * 0.08 }}
            className="paper-card flex flex-col justify-between rounded-3xl p-4 text-center"
          >
            <div>
              <MinimalCakePreview flavor={flavor} />
              <p className="mt-4 text-[10px] font-medium tracking-[0.22em] text-[#C5A059] uppercase">
                {flavor.englishName}
              </p>
              <h3 className="mt-1 font-serif text-xl font-medium text-[#3A3132]">
                {flavor.name}
              </h3>
              <p className="mt-1.5 text-xs font-light leading-relaxed text-[#7C6E70]">
                {flavor.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                audioEngine.playStarChime(idx);
                onSelectCake(flavor);
              }}
              className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#D48C94]/45 bg-[#FAF7F2] px-4 py-2.5 text-xs font-medium text-[#3A3132] transition-colors hover:border-[#D48C94] hover:bg-[#FBF4F5]"
            >
              <Flame className="h-3.5 w-3.5 text-[#C5A059]" />
              <span>Thổi nến & cắt bánh</span>
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
