import { ChangeEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Feather,
  ImagePlus,
  Music,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  compressImageFile,
  CustomMediaState,
  DEFAULT_MEDIA_STATE,
  resetCustomMedia,
  saveCustomMedia,
} from '../lib/mediaStore';
import { clearCustomAudioBlob, saveCustomAudioBlob } from '../lib/audioDb';
import { audioEngine } from '../lib/audioEngine';

interface MediaSettingsModalProps {
  media: CustomMediaState;
  customAudioName: string | null;
  onChange: (next: CustomMediaState) => void;
  onAudioNameChange: (name: string | null) => void;
  onClose: () => void;
}

type SettingsTab = 'photos' | 'letter' | 'music';

export function MediaSettingsModal({
  media,
  customAudioName,
  onChange,
  onAudioNameChange,
  onClose,
}: MediaSettingsModalProps) {
  const [tab, setTab] = useState<SettingsTab>('photos');
  const [draft, setDraft] = useState<CustomMediaState>(() => ({
    ...media,
    memories: media.memories.map((m) => ({ ...m })),
  }));
  const [busySlot, setBusySlot] = useState<string | null>(null);

  const handleUploadBackdrop = async (
    key: 'globalRoseBackdrop' | 'scene1Backdrop' | 'scene2Backdrop' | 'scene3Backdrop',
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusySlot(key);
    try {
      const dataUrl = await compressImageFile(file, 1400, 0.78);
      setDraft((prev) => ({ ...prev, [key]: dataUrl }));
      toast.success('Đã tải ảnh mới lên');
    } catch {
      toast.error('Không thể đọc file ảnh này, anh thử ảnh khác nhé');
    } finally {
      setBusySlot(null);
      e.target.value = '';
    }
  };

  const handleUploadMemory = async (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const slotKey = `mem-${index}`;
    setBusySlot(slotKey);
    try {
      const dataUrl = await compressImageFile(file, 1200, 0.78);
      setDraft((prev) => {
        const nextMemories = prev.memories.map((m, i) =>
          i === index ? { ...m, url: dataUrl } : m
        );
        return { ...prev, memories: nextMemories };
      });
      toast.success(`Đã cập nhật ảnh kỷ niệm #${index + 1}`);
    } catch {
      toast.error('Không thể đọc file ảnh này, anh thử ảnh khác nhé');
    } finally {
      setBusySlot(null);
      e.target.value = '';
    }
  };

  const handleUploadAudio = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusySlot('audio');
    try {
      await saveCustomAudioBlob(file, file.name);
      audioEngine.setCustomAudioBlob(file);
      onAudioNameChange(file.name);
      toast.success(`Đã cài nhạc nền: ${file.name}`);
    } catch {
      toast.error('Không thể lưu tệp âm thanh này');
    } finally {
      setBusySlot(null);
      e.target.value = '';
    }
  };

  const handleRemoveAudio = async () => {
    await clearCustomAudioBlob();
    audioEngine.setCustomAudioBlob(null);
    onAudioNameChange(null);
    toast.success('Đã quay lại giai điệu nhạc hộp mặc định');
  };

  const handleSave = () => {
    const ok = saveCustomMedia(draft);
    onChange(draft);
    if (ok) {
      toast.success('Đã lưu toàn bộ cài đặt ✨');
    } else {
      toast.warning(
        'Đã áp dụng cho phiên này, nhưng dung lượng ảnh vượt bộ nhớ trình duyệt — anh nên dùng ít ảnh nặng hơn hoặc dán link ảnh nhé.'
      );
    }
    onClose();
  };

  const handleResetAll = async () => {
    const fresh = resetCustomMedia();
    await clearCustomAudioBlob();
    audioEngine.setCustomAudioBlob(null);
    onAudioNameChange(null);
    setDraft(fresh);
    onChange(fresh);
    toast.success('Đã khôi phục toàn bộ ảnh, thư và nhạc mặc định');
  };

  const backdropSlots: Array<{
    key: 'globalRoseBackdrop' | 'scene1Backdrop' | 'scene2Backdrop' | 'scene3Backdrop';
    label: string;
    hint: string;
  }> = [
    {
      key: 'globalRoseBackdrop',
      label: 'Hình nền hoa hồng dịu dàng (Toàn trang)',
      hint: 'Hiện mờ dịu xuyên suốt màn mở đầu và nền chính',
    },
    {
      key: 'scene1Backdrop',
      label: 'Ảnh nền Nhịp 1 — Áng Mây Hồng',
      hint: 'Hiện mờ khi mở đầu thước phim',
    },
    {
      key: 'scene2Backdrop',
      label: 'Ảnh nền Nhịp 2 — Mái Trường & Học Trò',
      hint: 'Hiện mờ ở đoạn kể về công việc dạy học',
    },
    {
      key: 'scene3Backdrop',
      label: 'Ảnh nền Nhịp 3 — Khung Cảnh Bình Yên',
      hint: 'Hiện mờ ở đoạn gửi trái tim nhạy cảm',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Cài đặt cá nhân hóa"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A3132]/70 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#E8CDD1] bg-[#FAF7F2] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8CDD1]/60 bg-[#FDFBF7] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4E4E6] text-[#B56A73]">
              <ImagePlus className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-medium text-[#3A3132]">
                Cài Đặt Riêng Cho Hồng Vân
              </h2>
              <p className="text-xs text-[#7C6E70]">
                Tùy chỉnh hình ảnh, nội dung bức thư tay và bản nhạc nền MP3
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cài đặt"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E8CDD1] bg-[#FAF7F2] text-[#7C6E70] hover:text-[#3A3132]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 3 Clean Studio Tabs */}
        <div className="flex gap-2 border-b border-[#E8CDD1]/50 bg-[#FDFBF7]/70 px-6 py-3">
          <button
            type="button"
            onClick={() => setTab('photos')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              tab === 'photos'
                ? 'bg-[#D48C94] text-[#FDFBF7]'
                : 'bg-[#FAF7F2] text-[#7C6E70] hover:text-[#3A3132]'
            }`}
          >
            <ImagePlus className="h-3.5 w-3.5" />
            <span>Hình ảnh</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('letter')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              tab === 'letter'
                ? 'bg-[#D48C94] text-[#FDFBF7]'
                : 'bg-[#FAF7F2] text-[#7C6E70] hover:text-[#3A3132]'
            }`}
          >
            <Feather className="h-3.5 w-3.5" />
            <span>Bức thư & Quà</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('music')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              tab === 'music'
                ? 'bg-[#D48C94] text-[#FDFBF7]'
                : 'bg-[#FAF7F2] text-[#7C6E70] hover:text-[#3A3132]'
            }`}
          >
            <Music className="h-3.5 w-3.5" />
            <span>Nhạc nền MP3</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {tab === 'photos' && (
            <>
              <div>
                <h3 className="text-xs font-semibold tracking-[0.22em] text-[#C5A059] uppercase">
                  1. Hình nền hoa hồng & nền thước phim
                </h3>
                <div className="mt-3 space-y-3">
                  {backdropSlots.map((slot) => (
                    <div
                      key={slot.key}
                      className="flex flex-col gap-3 rounded-2xl border border-[#E8CDD1]/70 bg-[#FDFBF7] p-3.5 sm:flex-row sm:items-center"
                    >
                      <img
                        src={draft[slot.key]}
                        alt={slot.label}
                        className="h-20 w-full shrink-0 rounded-xl object-cover sm:w-28"
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <div>
                          <p className="text-sm font-medium text-[#3A3132]">{slot.label}</p>
                          <p className="text-[11px] text-[#7C6E70]">{slot.hint}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D48C94]/50 bg-[#FBF4F5] px-3 py-1.5 text-xs font-medium text-[#B56A73] hover:bg-[#F4E4E6]">
                            <Upload className="h-3.5 w-3.5" />
                            <span>{busySlot === slot.key ? 'Đang tải...' : 'Chọn từ máy'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => void handleUploadBackdrop(slot.key, e)}
                            />
                          </label>
                          <input
                            type="url"
                            value={draft[slot.key].startsWith('data:') ? '' : draft[slot.key]}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                [slot.key]: e.target.value || DEFAULT_MEDIA_STATE[slot.key],
                              }))
                            }
                            placeholder="Hoặc dán link ảnh (https://...)"
                            className="min-w-[180px] flex-1 rounded-full border border-[#E8CDD1] bg-[#FAF7F2] px-3 py-1.5 text-xs text-[#3A3132] outline-none focus:border-[#D48C94]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.22em] text-[#C5A059] uppercase">
                  2. Bộ 6 ảnh kỷ niệm (Những Điều Nhỏ Bé Em Yêu)
                </h3>
                <div className="mt-3 space-y-3">
                  {draft.memories.map((photo, idx) => (
                    <div
                      key={photo.id}
                      className="flex flex-col gap-3 rounded-2xl border border-[#E8CDD1]/70 bg-[#FDFBF7] p-3.5 sm:flex-row sm:items-start"
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption}
                        className="h-24 w-full shrink-0 rounded-xl object-cover sm:w-32"
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-[#C5A059]">
                            Ảnh kỷ niệm #{idx + 1}
                          </span>
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D48C94]/50 bg-[#FBF4F5] px-3 py-1 text-xs font-medium text-[#B56A73] hover:bg-[#F4E4E6]">
                            <Upload className="h-3 w-3" />
                            <span>
                              {busySlot === `mem-${idx}` ? 'Đang tải...' : 'Đổi ảnh từ máy'}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => void handleUploadMemory(idx, e)}
                            />
                          </label>
                        </div>

                        <input
                          type="url"
                          value={photo.url.startsWith('data:') ? '' : photo.url}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraft((prev) => ({
                              ...prev,
                              memories: prev.memories.map((m, i) =>
                                i === idx
                                  ? { ...m, url: val || DEFAULT_MEDIA_STATE.memories[idx].url }
                                  : m
                              ),
                            }));
                          }}
                          placeholder="Hoặc dán link ảnh (https://...)"
                          className="w-full rounded-xl border border-[#E8CDD1] bg-[#FAF7F2] px-3 py-1.5 text-xs text-[#3A3132] outline-none focus:border-[#D48C94]"
                        />

                        <input
                          type="text"
                          value={photo.caption}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraft((prev) => ({
                              ...prev,
                              memories: prev.memories.map((m, i) =>
                                i === idx ? { ...m, caption: val } : m
                              ),
                            }));
                          }}
                          placeholder="Chú thích cho bức ảnh..."
                          className="w-full rounded-xl border border-[#E8CDD1] bg-[#FAF7F2] px-3 py-1.5 text-xs text-[#3A3132] outline-none focus:border-[#D48C94]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'letter' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#C5A059] uppercase">
                  Lời chào đầu thư
                </label>
                <input
                  type="text"
                  value={draft.letterSalutation}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, letterSalutation: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#E8CDD1] bg-[#FDFBF7] px-3.5 py-2 text-sm text-[#3A3132] outline-none focus:border-[#D48C94]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C5A059] uppercase">
                  Nội dung bức thư tay (Mỗi đoạn cách nhau 1 dòng trống)
                </label>
                <textarea
                  rows={8}
                  value={draft.letterBody}
                  onChange={(e) => setDraft((prev) => ({ ...prev, letterBody: e.target.value }))}
                  className="mt-1.5 w-full resize-y rounded-2xl border border-[#E8CDD1] bg-[#FDFBF7] p-3.5 text-sm leading-relaxed text-[#3A3132] outline-none focus:border-[#D48C94]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#C5A059] uppercase">
                    Lời kết
                  </label>
                  <input
                    type="text"
                    value={draft.letterClosing}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, letterClosing: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E8CDD1] bg-[#FDFBF7] px-3.5 py-2 text-sm text-[#3A3132] outline-none focus:border-[#D48C94]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#C5A059] uppercase">
                    Chữ ký
                  </label>
                  <input
                    type="text"
                    value={draft.letterSignature}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, letterSignature: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E8CDD1] bg-[#FDFBF7] px-3.5 py-2 text-sm text-[#3A3132] outline-none focus:border-[#D48C94]"
                  />
                </div>
              </div>

              <div className="border-t border-[#E8CDD1]/60 pt-4">
                <label className="block text-xs font-medium text-[#C5A059] uppercase">
                  Tiêu đề Phiếu Quà Tặng (Tái bút P.S.)
                </label>
                <input
                  type="text"
                  value={draft.voucherTitle}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, voucherTitle: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#E8CDD1] bg-[#FDFBF7] px-3.5 py-2 text-sm text-[#3A3132] outline-none focus:border-[#D48C94]"
                />
                <label className="mt-3 block text-xs font-medium text-[#C5A059] uppercase">
                  Nội dung món quà thực tế
                </label>
                <textarea
                  rows={3}
                  value={draft.voucherDescription}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, voucherDescription: e.target.value }))
                  }
                  className="mt-1.5 w-full resize-none rounded-2xl border border-[#E8CDD1] bg-[#FDFBF7] p-3.5 text-sm leading-relaxed text-[#3A3132] outline-none focus:border-[#D48C94]"
                />
              </div>
            </div>
          )}

          {tab === 'music' && (
            <div className="rounded-2xl border border-[#E8CDD1]/70 bg-[#FDFBF7] p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F4E4E6] text-[#B56A73]">
                <Music className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-medium text-[#3A3132]">
                Chọn Bản Nhạc Nền Riêng
              </h3>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#7C6E70]">
                Anh có thể chọn một bản piano không lời, nhạc Ghibli hoặc bài hát kỷ niệm của hai vợ chồng (`.mp3`, `.m4a`, `.wav`). Tệp nhạc sẽ được lưu an toàn ngay trên trình duyệt này.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D48C94] px-5 py-2.5 text-xs font-medium text-[#FDFBF7] shadow-xs hover:bg-[#B56A73]">
                  <Upload className="h-4 w-4" />
                  <span>{busySlot === 'audio' ? 'Đang tải nhạc...' : 'Chọn file nhạc từ máy'}</span>
                  <input
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={(e) => void handleUploadAudio(e)}
                  />
                </label>

                {customAudioName && (
                  <button
                    type="button"
                    onClick={() => void handleRemoveAudio()}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E8CDD1] bg-[#FAF7F2] px-4 py-2.5 text-xs text-[#7C6E70] hover:border-[#D48C94] hover:text-[#3A3132]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Dùng lại nhạc hộp mặc định</span>
                  </button>
                )}
              </div>

              <p className="mt-5 text-xs text-[#B56A73]">
                {customAudioName
                  ? `Đang dùng nhạc riêng: ${customAudioName}`
                  : 'Hiện đang phát: Giai điệu Nhạc Hộp Happy Birthday dịu nhẹ'}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8CDD1]/60 bg-[#FDFBF7] px-6 py-4">
          <button
            type="button"
            onClick={() => void handleResetAll()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E8CDD1] bg-[#FAF7F2] px-4 py-2 text-xs text-[#7C6E70] hover:border-[#D48C94] hover:text-[#3A3132]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Khôi phục mặc định</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full px-4 py-2 text-xs text-[#7C6E70] hover:text-[#3A3132]"
            >
              Đóng
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D48C94] px-5 py-2 text-xs font-medium text-[#FDFBF7] shadow-xs hover:bg-[#B56A73]"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Lưu thay đổi</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
