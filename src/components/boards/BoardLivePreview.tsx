import { useEffect, useRef } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import type { BoardShape, BoardThemeId } from '../../types/domain';

interface BoardLivePreviewProps {
  shape: BoardShape;
  celebrantName: string;
  malayalamText: string;
  includePhoto: boolean;
  themeColor: BoardThemeId;
  beadsCovered: boolean;
  onToggleBeads?: () => void;
}

const THEME_PALETTES: Record<
  BoardThemeId,
  { border: string; wash: string; petal: string; petalInner: string; leaf: string; text: string }
> = {
  'spun-pink': {
    border: '#C86D8E',
    wash: '#FFFFFF',
    petal: '#F3A9C0',
    petalInner: '#F7EBF0',
    leaf: '#6E8F77',
    text: '#4A152C',
  },
  'buttercream-gold': {
    border: '#C59B5F',
    wash: '#FFFFFF',
    petal: '#E5C68E',
    petalInner: '#F7EFE0',
    leaf: '#6D8A70',
    text: '#1F161A',
  },
  'peach-floral': {
    border: '#C8785B',
    wash: '#FFFFFF',
    petal: '#F3B49C',
    petalInner: '#FDE2D8',
    leaf: '#6F8B72',
    text: '#4A152C',
  },
  'lavender-blush': {
    border: '#8E6BA8',
    wash: '#FFFFFF',
    petal: '#CAB2DF',
    petalInner: '#EFE5F8',
    leaf: '#6E897D',
    text: '#1F161A',
  },
};

function traceBoardPath(
  ctx: CanvasRenderingContext2D,
  shape: BoardShape,
  cx: number,
  cy: number,
  size: number
) {
  ctx.beginPath();
  if (shape === 'round') {
    ctx.arc(cx, cy, size * 0.5, 0, Math.PI * 2);
  } else if (shape === 'square') {
    const r = 18;
    const x = cx - size * 0.48;
    const y = cy - size * 0.48;
    const w = size * 0.96;
    const h = size * 0.96;
    ctx.roundRect(x, y, w, h, r);
  } else {
    // True symmetric cubic Bezier cleft heart
    const topCleftY = cy - size * 0.25;
    const bottomTipY = cy + size * 0.5;
    ctx.moveTo(cx, topCleftY);
    ctx.bezierCurveTo(
      cx - size * 0.14,
      cy - size * 0.56,
      cx - size * 0.62,
      cy - size * 0.44,
      cx - size * 0.52,
      cy - size * 0.04
    );
    ctx.bezierCurveTo(
      cx - size * 0.44,
      cy + size * 0.24,
      cx - size * 0.14,
      cy + size * 0.36,
      cx,
      bottomTipY
    );
    ctx.bezierCurveTo(
      cx + size * 0.14,
      cy + size * 0.36,
      cx + size * 0.44,
      cy + size * 0.24,
      cx + size * 0.52,
      cy - size * 0.04
    );
    ctx.bezierCurveTo(
      cx + size * 0.62,
      cy - size * 0.44,
      cx + size * 0.14,
      cy - size * 0.56,
      cx,
      topCleftY
    );
  }
  ctx.closePath();
}

function drawBloomCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  petalColor: string,
  innerPetalColor: string,
  leafColor: string,
  scale = 1
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Botanical leaves
  for (const angle of [-0.9, -0.35, 0.5, 1.1]) {
    ctx.save();
    ctx.rotate(angle);
    ctx.fillStyle = leafColor;
    ctx.beginPath();
    ctx.ellipse(22, 0, 14, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Secondary bloom
  ctx.save();
  ctx.translate(-14, 14);
  for (let i = 0; i < 5; i += 1) {
    ctx.rotate((Math.PI * 2) / 5);
    ctx.fillStyle = innerPetalColor;
    ctx.beginPath();
    ctx.ellipse(9, 0, 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#C59B5F';
  ctx.beginPath();
  ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Primary bloom
  for (let i = 0; i < 6; i += 1) {
    ctx.rotate((Math.PI * 2) / 6);
    ctx.fillStyle = petalColor;
    ctx.beginPath();
    ctx.ellipse(12, 0, 9.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#C59B5F';
  ctx.beginPath();
  ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function BoardLivePreview({
  shape,
  celebrantName,
  malayalamText,
  includePhoto,
  themeColor,
  beadsCovered,
  onToggleBeads,
}: BoardLivePreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const palette = THEME_PALETTES[themeColor];
  const displayName = celebrantName.trim() || 'Nila';

  useEffect(() => {
    let active = true;

    function renderBoard() {
      const canvas = canvasRef.current;
      if (!canvas || !active) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = 400;
      const height = 390;
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Ground shadow beneath easel
      ctx.fillStyle = 'rgba(31, 22, 26, 0.08)';
      ctx.beginPath();
      ctx.ellipse(200, 370, 128, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rear timber strut
      ctx.fillStyle = '#9C6833';
      ctx.beginPath();
      ctx.roundRect(195, 22, 10, 342, 4);
      ctx.fill();

      // Splayed front A-frame easel legs
      const drawWoodLeg = (xTop: number, xBot: number) => {
        ctx.save();
        ctx.strokeStyle = '#C28A4E';
        ctx.lineWidth = 11;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(xTop, 38);
        ctx.lineTo(xBot, 366);
        ctx.stroke();
        ctx.strokeStyle = '#DFAA6E';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(xTop - 1, 42);
        ctx.lineTo(xBot - 1, 362);
        ctx.stroke();
        ctx.restore();
      };

      drawWoodLeg(196, 86);
      drawWoodLeg(204, 314);

      // Top finial knob
      ctx.fillStyle = '#B57B40';
      ctx.beginPath();
      ctx.roundRect(192, 14, 16, 18, 5);
      ctx.fill();

      // Board dimensions
      const cx = 200;
      const cy = shape === 'heart' ? 174 : 178;
      const boardSize = 236;

      // Board drop shadow
      ctx.save();
      ctx.shadowColor = 'rgba(31, 22, 26, 0.14)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 8;
      traceBoardPath(ctx, shape, cx, cy, boardSize);
      ctx.fillStyle = palette.wash;
      ctx.fill();
      ctx.restore();

      // Board surface + border
      traceBoardPath(ctx, shape, cx, cy, boardSize);
      ctx.fillStyle = palette.wash;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = palette.border;
      ctx.stroke();

      // Subtle inner gold foil trim
      ctx.save();
      traceBoardPath(ctx, shape, cx, cy, boardSize - 18);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(197, 155, 95, 0.55)';
      ctx.stroke();
      ctx.restore();

      // Interior lettering & photo cameo clipped to board
      ctx.save();
      traceBoardPath(ctx, shape, cx, cy, boardSize - 6);
      ctx.clip();

      let textStartY = cy - 12;
      if (includePhoto) {
        const py = shape === 'heart' ? cy - 52 : cy - 54;
        ctx.fillStyle = palette.petalInner;
        ctx.beginPath();
        ctx.arc(cx, py, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#C59B5F';
        ctx.stroke();

        // Warm portrait silhouette inside cameo
        ctx.fillStyle = palette.border;
        ctx.beginPath();
        ctx.arc(cx, py - 5, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, py + 16, 13, Math.PI, 0);
        ctx.fill();

        textStartY = cy + 6;
      }

      ctx.fillStyle = '#635259';
      ctx.font = '600 10px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('WELCOME TO', cx, textStartY - 14);

      ctx.fillStyle = palette.text;
      const fontSize = displayName.length > 14 ? 22 : displayName.length > 9 ? 27 : 32;
      ctx.font = `400 ${fontSize}px "Young Serif", Georgia, serif`;
      ctx.fillText(displayName, cx, textStartY + 12, 185);

      if (malayalamText.trim()) {
        ctx.fillStyle = '#635259';
        ctx.font = '500 14px "Be Vietnam Pro", sans-serif';
        ctx.fillText(malayalamText.trim(), cx, textStartY + 40, 175);
      }

      // Peel-away multicolor bead cover layer
      if (beadsCovered) {
        ctx.fillStyle = 'rgba(247, 235, 240, 0.94)';
        ctx.fillRect(cx - 140, cy - 140, 280, 280);
        const beadPalette = ['#F28AA8', '#E9B949', '#88C8B2', '#A88EE0', '#F5A97F'];
        for (let row = 0; row < 14; row += 1) {
          for (let col = 0; col < 14; col += 1) {
            const bx = cx - 120 + col * 18 + ((row % 2) * 8);
            const by = cy - 115 + row * 17;
            const color = beadPalette[(row * 5 + col * 3) % beadPalette.length];
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(bx, by, 6.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.45)';
            ctx.beginPath();
            ctx.arc(bx - 1.8, by - 1.8, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.fillStyle = '#4A152C';
        ctx.beginPath();
        ctx.roundRect(cx - 88, cy - 16, 176, 32, 16);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '600 11px "Be Vietnam Pro", sans-serif';
        ctx.fillText('PEEL BEADS TO REVEAL', cx, cy + 1);
      }
      ctx.restore();

      // Floral clusters at board perimeter
      if (shape === 'heart') {
        drawBloomCluster(ctx, 118, 114, palette.petal, palette.petalInner, palette.leaf, 0.92);
        drawBloomCluster(ctx, 274, 232, palette.petal, palette.petalInner, palette.leaf, 0.85);
      } else if (shape === 'round') {
        drawBloomCluster(ctx, 114, 102, palette.petal, palette.petalInner, palette.leaf, 0.92);
        drawBloomCluster(ctx, 284, 248, palette.petal, palette.petalInner, palette.leaf, 0.85);
      } else {
        drawBloomCluster(ctx, 96, 80, palette.petal, palette.petalInner, palette.leaf, 0.95);
        drawBloomCluster(ctx, 302, 266, palette.petal, palette.petalInner, palette.leaf, 0.88);
      }

      // Horizontal wooden easel tray ledge sitting cleanly in front
      ctx.fillStyle = '#C99052';
      ctx.beginPath();
      ctx.roundRect(82, 294, 236, 12, 5);
      ctx.fill();
      ctx.strokeStyle = '#9C6833';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Brass peg rivets on ledge
      ctx.fillStyle = '#E8BE67';
      ctx.beginPath();
      ctx.arc(124, 300, 2.5, 0, Math.PI * 2);
      ctx.arc(276, 300, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    renderBoard();
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(renderBoard);
    }

    return () => {
      active = false;
    };
  }, [shape, displayName, malayalamText, includePhoto, palette, beadsCovered]);

  return (
    <div className="keepsake-rule editorial-card-shadow flex flex-col items-center rounded-xl bg-[#FFFFFF] p-5 sm:p-6">
      <canvas
        ref={canvasRef}
        aria-label={`Live preview of ${shape} Name Revealing Board for ${displayName}`}
        className="h-auto w-full max-w-[380px]"
        style={{ aspectRatio: '400 / 390' }}
      />

      {onToggleBeads ? (
        <button
          type="button"
          onClick={onToggleBeads}
          className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#4A152C] bg-transparent px-4 py-2 text-xs font-semibold text-[#4A152C] transition-colors hover:bg-[#F0DFE6]"
        >
          {beadsCovered ? (
            <>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Peel Cover to Reveal Name</span>
            </>
          ) : (
            <>
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview Bead Cover State</span>
            </>
          )}
        </button>
      ) : null}
    </div>
  );
}
