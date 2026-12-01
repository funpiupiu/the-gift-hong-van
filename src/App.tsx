import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Settings2, Volume2, VolumeX } from 'lucide-react';
import { Toaster } from 'sonner';
import { CakeFlavor } from './config/hongVanContent';
import { CustomMediaState, loadCustomMedia } from './lib/mediaStore';
import { loadCustomAudioBlob } from './lib/audioDb';
import { audioEngine } from './lib/audioEngine';
import { AmbientCanvas } from './components/AmbientCanvas';
import { BloomingTouchLayer } from './components/BloomingTouchLayer';
import { CornerBotanical } from './components/FloralDecorations';
import { SplashGate } from './components/SplashGate';
import { FilmExperience } from './components/FilmExperience';
import { Cake3DModal } from './components/Cake3DModal';
import { MediaSettingsModal } from './components/MediaSettingsModal';

type AppStage = 'splash' | 'film';

export function App() {
  const [stage, setStage] = useState<AppStage>('splash');
  const [filmRunId, setFilmRunId] = useState(0);
  const [muted, setMuted] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [selectedCake, setSelectedCake] = useState<CakeFlavor | null>(null);
  const [cakeCutDone, setCakeCutDone] = useState(false);
  const [cakeJustFinished, setCakeJustFinished] = useState(false);
  const [media, setMedia] = useState<CustomMediaState>(() => loadCustomMedia());
  const [customAudioName, setCustomAudioName] = useState<string | null>(null);
  const [mediaSettingsOpen, setMediaSettingsOpen] = useState(false);
  const showSettingsButton =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('edit') === '1';

  // Restore saved custom MP3 from IndexedDB on load
  useEffect(() => {
    let active = true;
    void loadCustomAudioBlob().then((res) => {
      if (!active || !res) return;
      audioEngine.setCustomAudioBlob(res.blob);
      setCustomAudioName(res.fileName);
    });
    return () => {
      active = false;
    };
  }, []);

  const triggerGentleBurst = useCallback(() => {
    setBurstKey((prev) => prev + 1);
  }, []);

  const handleOpenFilm = () => {
    audioEngine.unlockAndStartBgm();
    triggerGentleBurst();
    setStage('film');
  };

  const handleReplayFromSplash = () => {
    audioEngine.playPaperFlip();
    setFilmRunId((id) => id + 1);
    setCakeJustFinished(false);
    setStage('splash');
  };

  const handleToggleMute = () => {
    const nextMuted = audioEngine.toggleMute();
    setMuted(nextMuted);
  };

  const handleCloseCakeModal = () => {
    setSelectedCake(null);
    if (cakeCutDone) {
      setCakeCutDone(false);
      setCakeJustFinished(true);
    }
  };

  return (
    <div className="relative min-h-screen text-[#3A3132]">
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#FDFBF7',
            border: '1px solid rgba(212, 140, 148, 0.35)',
            color: '#3A3132',
            fontFamily: 'Be Vietnam Pro, sans-serif',
          },
        }}
      />

      {/* Gentle Blush Rose Photographic Backdrop with Warm Ivory Veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <img
          src={media.globalRoseBackdrop}
          alt=""
          className="h-full w-full scale-105 object-cover object-center opacity-[0.18] saturate-[0.84] blur-[1px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(250,247,242,0.55)_0%,rgba(250,247,242,0.8)_65%,rgba(250,247,242,0.92)_100%)]" />
      </div>

      {/* Delicate pressed-flower botanical corners + drifting blossoms + touch blooms */}
      <CornerBotanical position="top-left" />
      <CornerBotanical position="top-right" />
      <CornerBotanical position="bottom-left" />
      <CornerBotanical position="bottom-right" />
      <AmbientCanvas burstKey={burstKey} />
      <BloomingTouchLayer />

      {/* Hidden Studio Settings button (only visible when ?edit=1 is in URL) */}
      {showSettingsButton && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setMediaSettingsOpen(true);
          }}
          title="Cài đặt ảnh, bức thư & nhạc nền"
          aria-label="Cài đặt ảnh, bức thư và nhạc nền"
          className="fixed top-5 left-5 z-50 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#D48C94]/30 bg-[#FDFBF7]/75 px-3 text-xs text-[#7C6E70] opacity-55 shadow-xs backdrop-blur transition-all hover:border-[#D48C94] hover:text-[#3A3132] hover:opacity-100"
        >
          <Settings2 className="h-4 w-4 text-[#B56A73]" />
          <span className="hidden sm:inline">Cài đặt</span>
        </button>
      )}

      {/* Quiet Floating Audio Toggle */}
      {stage === 'film' && (
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          className="fixed top-5 right-5 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D48C94]/35 bg-[#FDFBF7]/85 text-[#7C6E70] shadow-sm backdrop-blur transition-colors hover:border-[#D48C94] hover:text-[#3A3132]"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#B56A73]" />}
        </button>
      )}

      <AnimatePresence mode="wait">
        {stage === 'splash' && (
          <SplashGate key="splash" onStart={handleOpenFilm} />
        )}

        {stage === 'film' && (
          <FilmExperience
            key={`film-${filmRunId}`}
            media={media}
            onGentleBurst={triggerGentleBurst}
            onSelectCake={(flavor) => {
              setCakeCutDone(false);
              setSelectedCake(flavor);
            }}
            cakeJustFinished={cakeJustFinished}
            onConsumeCakeFinished={() => setCakeJustFinished(false)}
            onReplayFromSplash={handleReplayFromSplash}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedCake && (
          <Cake3DModal
            flavor={selectedCake}
            onClose={handleCloseCakeModal}
            onCutComplete={() => {
              setCakeCutDone(true);
              triggerGentleBurst();
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mediaSettingsOpen && (
          <MediaSettingsModal
            media={media}
            customAudioName={customAudioName}
            onChange={setMedia}
            onAudioNameChange={setCustomAudioName}
            onClose={() => setMediaSettingsOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
