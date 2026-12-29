import { useRef, useState } from 'react';
import { Eraser, PenTool, Check } from 'lucide-react';

interface SignaturePadProps {
  onSave: (dataUrl: string) => void;
  onCancel: () => void;
  isMm?: boolean;
}

export function SignaturePad({ onSave, onCancel, isMm = false }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [hasStroke, setHasStroke] = useState(false);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getPoint(e);
    ctx.strokeStyle = '#143326';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    drawingRef.current = true;
    setHasStroke(true);
  };

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleUp = () => {
    drawingRef.current = false;
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasStroke(false);
  };

  const handleApply = () => {
    const canvas = canvasRef.current;
    if (!canvas || !hasStroke) return;
    onSave(canvas.toDataURL('image/png'));
  };

  return (
    <div className="rounded-xl border border-[#CFC5B9] bg-[#FCFBF7] p-4">
      <div className="mb-2 flex items-center justify-between text-xs text-[#5C4C3D]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#143326]">
          <PenTool className="h-3.5 w-3.5" />
          <span>{isMm ? 'ဤနေရာတွင် လက်မှတ်ရေးထိုးပါ' : 'Draw your signature below'}</span>
        </span>
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-1 text-xs text-[#5C4C3D] hover:text-[#143326]"
        >
          <Eraser className="h-3.5 w-3.5" />
          <span>{isMm ? 'ဖျက်ရန်' : 'Clear'}</span>
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={600}
        height={160}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleUp}
        onPointerLeave={handleUp}
        className="h-32 w-full cursor-crosshair touch-none rounded-lg border border-dashed border-[#CFC5B9] bg-white"
      />
      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-[#CFC5B9] bg-white px-3 py-1.5 text-xs font-medium text-[#5C4C3D] hover:text-[#143326]"
        >
          {isMm ? 'ပယ်ဖျက်ရန်' : 'Cancel'}
        </button>
        <button
          type="button"
          onClick={handleApply}
          disabled={!hasStroke}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#143326] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1B4634] disabled:opacity-40"
        >
          <Check className="h-3.5 w-3.5" />
          <span>{isMm ? 'လက်မှတ် အသုံးပြုရန်' : 'Use Signature'}</span>
        </button>
      </div>
    </div>
  );
}
