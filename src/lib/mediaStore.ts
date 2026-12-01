import { HONG_VAN_CONFIG, MemoryPhoto } from '../config/hongVanContent';

export interface CustomMediaState {
  globalRoseBackdrop: string;
  scene1Backdrop: string;
  scene2Backdrop: string;
  scene3Backdrop: string;
  memories: MemoryPhoto[];
  letterSalutation: string;
  letterBody: string;
  letterClosing: string;
  letterSignature: string;
  voucherTitle: string;
  voucherDescription: string;
}

const STORAGE_KEY = 'the-gift-hong-van-custom-media-v2';

export const DEFAULT_MEDIA_STATE: CustomMediaState = {
  globalRoseBackdrop:
    'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1800&q=80',
  scene1Backdrop:
    'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1600&q=80',
  scene2Backdrop:
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80',
  scene3Backdrop:
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80',
  memories: HONG_VAN_CONFIG.memories.photos.map((p) => ({ ...p })),
  letterSalutation: HONG_VAN_CONFIG.loveLetter.salutation,
  letterBody: HONG_VAN_CONFIG.loveLetter.paragraphs.join('\n\n'),
  letterClosing: HONG_VAN_CONFIG.loveLetter.closing,
  letterSignature: HONG_VAN_CONFIG.loveLetter.signature,
  voucherTitle: HONG_VAN_CONFIG.giftVoucher.voucherTitle,
  voucherDescription: HONG_VAN_CONFIG.giftVoucher.voucherDescription,
};

export function loadCustomMedia(): CustomMediaState {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem('the-gift-hong-van-custom-media-v1');
    if (!raw) return DEFAULT_MEDIA_STATE;
    const parsed = JSON.parse(raw) as Partial<CustomMediaState>;
    return {
      globalRoseBackdrop: parsed.globalRoseBackdrop || DEFAULT_MEDIA_STATE.globalRoseBackdrop,
      scene1Backdrop: parsed.scene1Backdrop || DEFAULT_MEDIA_STATE.scene1Backdrop,
      scene2Backdrop: parsed.scene2Backdrop || DEFAULT_MEDIA_STATE.scene2Backdrop,
      scene3Backdrop: parsed.scene3Backdrop || DEFAULT_MEDIA_STATE.scene3Backdrop,
      memories:
        Array.isArray(parsed.memories) && parsed.memories.length === DEFAULT_MEDIA_STATE.memories.length
          ? parsed.memories.map((m, idx) => ({
              ...DEFAULT_MEDIA_STATE.memories[idx],
              ...m,
            }))
          : DEFAULT_MEDIA_STATE.memories.map((p) => ({ ...p })),
      letterSalutation: parsed.letterSalutation || DEFAULT_MEDIA_STATE.letterSalutation,
      letterBody: parsed.letterBody || DEFAULT_MEDIA_STATE.letterBody,
      letterClosing: parsed.letterClosing || DEFAULT_MEDIA_STATE.letterClosing,
      letterSignature: parsed.letterSignature || DEFAULT_MEDIA_STATE.letterSignature,
      voucherTitle: parsed.voucherTitle || DEFAULT_MEDIA_STATE.voucherTitle,
      voucherDescription: parsed.voucherDescription || DEFAULT_MEDIA_STATE.voucherDescription,
    };
  } catch {
    return DEFAULT_MEDIA_STATE;
  }
}

export function saveCustomMedia(state: CustomMediaState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function resetCustomMedia(): CustomMediaState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem('the-gift-hong-van-custom-media-v1');
  } catch {
    // Ignore
  }
  return {
    ...DEFAULT_MEDIA_STATE,
    memories: DEFAULT_MEDIA_STATE.memories.map((p) => ({ ...p })),
  };
}

export function compressImageFile(file: File, maxDimension = 1280, quality = 0.8): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Định dạng ảnh không hợp lệ'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Trình duyệt không hỗ trợ xử lý ảnh'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
