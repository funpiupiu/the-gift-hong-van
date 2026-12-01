/**
 * Renders a high-resolution (1600x1100) fine-art keepsake postcard PNG
 * featuring Rose Cloud colors, botanical flowers, highland hills,
 * Hồng Vân's 26th birthday wish, and her husband's signature.
 */

interface PostcardPayload {
  recipientName: string;
  age: number;
  wishText: string;
  closing: string;
  signature: string;
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 6);
}

function drawPostcardBlossom(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  petalColor: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    ctx.fillStyle = petalColor;
    ctx.beginPath();
    ctx.ellipse(0, -radius * 0.72, radius * 0.42, radius * 0.68, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(212, 140, 148, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#C5A059';
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function downloadKeepsakePostcard(payload: PostcardPayload): void {
  const width = 1600;
  const height = 1100;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Warm Ivory & Rose Cloud Watercolor Gradient Background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#FAF7F2');
  bg.addColorStop(0.5, '#FDF8F6');
  bg.addColorStop(1, '#F6E8EA');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Soft blush halos
  const halo1 = ctx.createRadialGradient(260, 200, 10, 260, 200, 420);
  halo1.addColorStop(0, 'rgba(232, 205, 209, 0.45)');
  halo1.addColorStop(1, 'rgba(232, 205, 209, 0)');
  ctx.fillStyle = halo1;
  ctx.fillRect(0, 0, width, height);

  const halo2 = ctx.createRadialGradient(1340, 880, 10, 1340, 880, 460);
  halo2.addColorStop(0, 'rgba(229, 212, 179, 0.42)');
  halo2.addColorStop(1, 'rgba(229, 212, 179, 0)');
  ctx.fillStyle = halo2;
  ctx.fillRect(0, 0, width, height);

  // 2. Delicate Champagne Gold Double Border
  ctx.strokeStyle = 'rgba(197, 160, 89, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  ctx.strokeStyle = 'rgba(212, 140, 148, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(64, 64, width - 128, height - 128);

  // 3. Soft Highland Mountain Silhouette along bottom inside border
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(66, height - 135);
  ctx.bezierCurveTo(320, height - 230, 560, height - 170, 820, height - 220);
  ctx.bezierCurveTo(1080, height - 270, 1320, height - 180, width - 66, height - 140);
  ctx.lineTo(width - 66, height - 66);
  ctx.lineTo(66, height - 66);
  ctx.closePath();
  ctx.fillStyle = 'rgba(212, 140, 148, 0.12)';
  ctx.fill();
  ctx.restore();

  // 4. Botanical Blossoms in corners
  drawPostcardBlossom(ctx, 136, 136, 30, '#F5DCE0');
  drawPostcardBlossom(ctx, 192, 172, 18, '#FFFDF8');
  drawPostcardBlossom(ctx, width - 136, 136, 28, '#F5DCE0');
  drawPostcardBlossom(ctx, width - 190, 175, 17, '#FFFDF8');

  // 5. Typography
  ctx.textAlign = 'center';

  ctx.fillStyle = '#C5A059';
  ctx.font = '500 22px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`KỶ NIỆM TUỔI ${payload.age} · THE GIFT`, width / 2, 165);

  ctx.fillStyle = '#3A3132';
  ctx.font = '500 84px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(payload.recipientName, width / 2, 270);

  ctx.fillStyle = '#D48C94';
  ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Flowers, peaceful skies & a quiet wish for 26', width / 2, 324);

  // Divider line
  ctx.strokeStyle = 'rgba(197, 160, 89, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 120, 366);
  ctx.lineTo(width / 2 + 120, 366);
  ctx.stroke();

  // Wish quote box
  const displayWish =
    payload.wishText.trim() ||
    'Mong tuổi 26 của Hồng Vân luôn nhẹ như mây trời buổi sớm, thơm dịu như nhành hoa em thích và thật bình yên bên anh.';

  ctx.fillStyle = '#3A3132';
  ctx.font = '400 42px "Charm", "Dancing Script", Georgia, serif';
  const lines = wrapTextLines(ctx, `“${displayWish}”`, 1120);
  const startY = 470 + Math.max(0, (4 - lines.length) * 24);
  lines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, startY + idx * 66);
  });

  // Closing & signature
  ctx.fillStyle = '#7C6E70';
  ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(payload.closing, width / 2, height - 215);

  ctx.fillStyle = '#B56A73';
  ctx.font = '600 54px "Dancing Script", cursive';
  ctx.fillText(payload.signature, width / 2, height - 148);

  // Trigger download
  const link = document.createElement('a');
  link.download = `The-Gift-Hong-Van-${payload.age}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
