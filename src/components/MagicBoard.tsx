import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Eraser, Sparkles, Trash2, Undo2, Volume2 } from 'lucide-react';
import { TRACING_GUIDES } from '../data/learningData';
import { TracingCategory, TracingGuideItem } from '../types';
import { playChimeSound, playTapSound, speakText, stopSpeech } from '../utils/audio';

interface MagicBoardProps {
  onEarnStar: (amount: number, mascotMsg: string, celebrate?: boolean) => void;
  onSpeakingChange?: (speaking: boolean) => void;
}

const BRUSH_COLORS = [
  { id: 'rose', label: 'লাল', hex: '#E11D48' },
  { id: 'sky', label: 'নীল', hex: '#0284C7' },
  { id: 'emerald', label: 'সবুজ', hex: '#16A34A' },
  { id: 'amber', label: 'কমলা', hex: '#F59E0B' },
  { id: 'purple', label: 'বেগুনি', hex: '#9333EA' },
  { id: 'ink', label: 'কালো', hex: '#1E293B' },
];

const BRUSH_SIZES = [
  { id: 'sm', label: 'চিকন', size: 6 },
  { id: 'md', label: 'মাঝারি', size: 12 },
  { id: 'lg', label: 'মোটা', size: 20 },
];

const GUIDE_GROUPS: Array<{ category: TracingCategory; label: string }> = [
  { category: 'bangla-swara', label: 'বাংলা স্বরবর্ণ (১১টি)' },
  { category: 'bangla-byanjan', label: 'বাংলা ব্যঞ্জনবর্ণ (৩৯টি)' },
  { category: 'english-upper', label: 'English Capital (A - Z)' },
  { category: 'english-lower', label: 'English Small (a - z)' },
  { category: 'math-bn', label: 'গণিত বাংলা সংখ্যা (০ - ১০০)' },
  { category: 'math-en', label: 'Math English Numbers (0 - 100)' },
  { category: 'arabic', label: 'আরবি হরফ (২৮টি)' },
  { category: 'free', label: 'ফ্রি ড্রয়িং (Free Draw)' },
];

type QuickFilter = 'bangla' | 'english' | 'math' | 'arabic';

const QUICK_FILTERS: Array<{ id: QuickFilter; label: string; activeClass: string }> = [
  { id: 'bangla', label: 'বাংলা (৫০)', activeClass: 'bg-amber-500 text-white border-amber-600' },
  { id: 'english', label: 'English (A-Z / a-z)', activeClass: 'bg-sky-500 text-white border-sky-600' },
  { id: 'math', label: 'গণিত (০-১০০ / 0-100)', activeClass: 'bg-emerald-500 text-white border-emerald-600' },
  { id: 'arabic', label: 'আরবি (২৮)', activeClass: 'bg-teal-600 text-white border-teal-700' },
];

function getQuickFilterForCategory(cat: TracingCategory): QuickFilter {
  if (cat === 'english-upper' || cat === 'english-lower') return 'english';
  if (cat === 'math-bn' || cat === 'math-en') return 'math';
  if (cat === 'arabic') return 'arabic';
  return 'bangla';
}

export const MagicBoard: React.FC<MagicBoardProps> = ({ onEarnStar, onSpeakingChange }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const historyRef = useRef<ImageData[]>([]);

  const [guideChar, setGuideChar] = useState<string>('অ');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('bangla');
  const [brushColor, setBrushColor] = useState<string>('#E11D48');
  const [brushSize, setBrushSize] = useState<number>(12);
  const [isEraser, setIsEraser] = useState<boolean>(false);

  const selectedGuide = useMemo<TracingGuideItem>(
    () => TRACING_GUIDES.find((g) => g.id === guideChar) ?? TRACING_GUIDES[0],
    [guideChar]
  );

  const currentIdx = useMemo(
    () => TRACING_GUIDES.findIndex((g) => g.id === guideChar),
    [guideChar]
  );

  const quickList = useMemo(() => {
    return TRACING_GUIDES.filter((g) => {
      if (quickFilter === 'bangla') {
        return g.category === 'bangla-swara' || g.category === 'bangla-byanjan';
      }
      if (quickFilter === 'english') {
        return g.category === 'english-upper' || g.category === 'english-lower';
      }
      if (quickFilter === 'math') {
        return g.category === 'math-bn' || g.category === 'math-en';
      }
      return g.category === 'arabic';
    });
  }, [quickFilter]);

  useEffect(() => {
    return () => {
      stopSpeech();
      onSpeakingChange?.(false);
    };
  }, [onSpeakingChange]);

  // Initialize and resize canvas cleanly while preserving drawing if possible
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(280, Math.floor(rect.width));
      const height = 380;

      if (canvas.width === width && canvas.height === height) return;

      const ctx = canvas.getContext('2d');
      let previous: ImageData | null = null;
      if (ctx && canvas.width > 0 && canvas.height > 0) {
        try {
          previous = ctx.getImageData(0, 0, canvas.width, canvas.height);
        } catch {
          previous = null;
        }
      }

      canvas.width = width;
      canvas.height = height;

      if (ctx && previous) {
        ctx.putImageData(previous, 0, 0);
      }
    };

    resizeCanvas();
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resizeCanvas) : null;
    observer?.observe(container);
    window.addEventListener('resize', resizeCanvas);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const speakGuide = (item: TracingGuideItem) => {
    if (!item.speech) return;
    speakText(item.speech, {
      lang: item.lang ?? 'bn-BD',
      onStart: () => onSpeakingChange?.(true),
      onEnd: () => onSpeakingChange?.(false),
    });
  };

  const selectGuide = (item: TracingGuideItem, shouldSpeak = true) => {
    playTapSound();
    setGuideChar(item.id);
    if (item.category !== 'free') {
      setQuickFilter(getQuickFilterForCategory(item.category));
    }
    if (shouldSpeak && item.speech) {
      speakGuide(item);
    }
  };

  const handleStepGuide = (delta: number) => {
    const idx = currentIdx >= 0 ? currentIdx : 0;
    const nextIdx = (idx + delta + TRACING_GUIDES.length) % TRACING_GUIDES.length;
    selectGuide(TRACING_GUIDES[nextIdx], true);
  };

  const saveSnapshot = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    try {
      const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
      historyRef.current = [...historyRef.current.slice(-14), snap];
    } catch {
      // Ignore snapshot errors
    }
  };

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore on unsupported pointer states
    }
    saveSnapshot();
    isDrawingRef.current = true;

    const { x, y } = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = isEraser ? brushSize * 2 : brushSize;

    if (isEraser) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = brushColor;
    }

    // Draw initial dot for single taps
    ctx.lineTo(x + 0.01, y + 0.01);
    ctx.stroke();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const clearBoard = () => {
    playTapSound();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    saveSnapshot();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleUndo = () => {
    playTapSound();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || historyRef.current.length === 0) return;
    const prev = historyRef.current.pop()!;
    ctx.globalCompositeOperation = 'source-over';
    ctx.putImageData(prev, 0, 0);
  };

  const handleCelebrateDrawing = () => {
    playChimeSound();
    speakText('বাহ রিহান! তুমি খুব সুন্দর এঁকেছো!', {
      lang: 'bn-BD',
      onStart: () => onSpeakingChange?.(true),
      onEnd: () => onSpeakingChange?.(false),
    });
    onEarnStar(2, 'বাহ রিহান! তুমি দারুণ সুন্দর এঁকেছো ও লিখেছো! +২ তারা!', true);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border-2 border-rose-200 rounded-3xl p-4 shadow-sm">
        <div>
          <h2 className="font-bangla text-2xl sm:text-3xl font-bold text-slate-900">
            ম্যাজিক বোর্ড (Tracing & Drawing)
          </h2>
          <p className="font-bangla text-sm text-slate-600 mt-0.5">
            সকল বাংলা, English, গণিত ও আরবি বর্ণের ওপর হাত ঘুরিয়ে লেখা শেখো অথবা রঙিন ছবি আঁকো
          </p>
        </div>

        {/* Guide Letter Dropdown + Quick Step & Listen */}
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="guide-select" className="font-bangla text-sm font-bold text-slate-700 whitespace-nowrap">
            বর্ণ বাছাই:
          </label>
          <select
            id="guide-select"
            value={guideChar}
            onChange={(e) => {
              const found = TRACING_GUIDES.find((g) => g.id === e.target.value);
              if (found) selectGuide(found, true);
            }}
            className="bg-rose-50 border-2 border-rose-300 rounded-2xl px-3.5 py-2.5 font-bangla text-sm sm:text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-400 cursor-pointer max-w-[230px] sm:max-w-none"
          >
            {GUIDE_GROUPS.map((group) => (
              <optgroup key={group.category} label={group.label}>
                {TRACING_GUIDES.filter((g) => g.category === group.category).map((g) => (
                  <option key={`${g.category}-${g.id || 'free'}`} value={g.id}>
                    {g.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleStepGuide(-1)}
              aria-label="আগের বর্ণ"
              title="আগের বর্ণ"
              className="p-2.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStepGuide(1)}
              aria-label="পরের বর্ণ"
              title="পরের বর্ণ"
              className="p-2.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            {selectedGuide.speech && (
              <button
                type="button"
                onClick={() => speakGuide(selectedGuide)}
                aria-label="বর্ণ শুনো"
                title="বর্ণের উচ্চারণ শুনো"
                className="p-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Category & Letter Picker Strip */}
      <div className="bg-white border-2 border-rose-200 rounded-3xl p-3.5 sm:p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_FILTERS.map((f) => {
              const isActive = quickFilter === f.id && guideChar !== '';
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    playTapSound();
                    setQuickFilter(f.id);
                    const firstInGroup = TRACING_GUIDES.find((g) => {
                      if (f.id === 'bangla') return g.category === 'bangla-swara';
                      if (f.id === 'english') return g.category === 'english-upper';
                      if (f.id === 'math') return g.category === 'math-bn';
                      return g.category === 'arabic';
                    });
                    if (firstInGroup) selectGuide(firstInGroup, true);
                  }}
                  className={`px-3 py-1.5 rounded-xl border font-bangla text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? f.activeClass
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                const freeItem = TRACING_GUIDES.find((g) => g.category === 'free');
                if (freeItem) selectGuide(freeItem, false);
              }}
              className={`px-3 py-1.5 rounded-xl border font-bangla text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                guideChar === ''
                  ? 'bg-rose-500 text-white border-rose-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              ফ্রি ড্রয়িং
            </button>
          </div>

          <span className="font-bangla text-xs font-semibold text-slate-500">
            বর্তমান: {selectedGuide.label}
          </span>
        </div>

        <div
          dir={quickFilter === 'arabic' ? 'rtl' : 'ltr'}
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {quickList.map((item) => {
            const active = guideChar === item.id;
            return (
              <button
                key={`${item.category}-${item.id}`}
                type="button"
                onClick={() => selectGuide(item, true)}
                title={item.label}
                className={`min-w-[40px] h-10 px-2.5 rounded-xl border-2 text-lg font-bold flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                  item.fontClass
                } ${
                  active
                    ? 'bg-rose-500 text-white border-rose-700 scale-105 shadow-xs'
                    : 'bg-rose-50/70 text-slate-800 border-rose-200 hover:bg-rose-100'
                }`}
              >
                {item.id}
              </button>
            );
          })}
        </div>
      </div>

      {/* Canvas & Controls */}
      <div className="bg-white border-2 border-rose-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-4">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Colors */}
          <div className="flex flex-wrap items-center gap-2">
            {BRUSH_COLORS.map((c) => {
              const active = !isEraser && brushColor === c.hex;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    playTapSound();
                    setIsEraser(false);
                    setBrushColor(c.hex);
                  }}
                  title={c.label}
                  aria-label={c.label}
                  className={`w-10 h-10 rounded-full border-3 transition-transform cursor-pointer ${
                    active ? 'border-slate-900 scale-115 shadow-md' : 'border-white shadow-xs hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}

            <button
              type="button"
              onClick={() => {
                playTapSound();
                setIsEraser((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 font-bangla text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                isEraser
                  ? 'bg-slate-800 text-white border-slate-900'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
            >
              <Eraser className="w-4 h-4" />
              <span>মুছো</span>
            </button>
          </div>

          {/* Brush Size & Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {BRUSH_SIZES.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    playTapSound();
                    setBrushSize(b.size);
                  }}
                  className={`px-3 py-1.5 rounded-lg font-bangla text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    brushSize === b.size ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleUndo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bangla text-sm font-bold cursor-pointer whitespace-nowrap"
            >
              <Undo2 className="w-4 h-4" />
              <span>ফিরে যাও</span>
            </button>

            <button
              type="button"
              onClick={clearBoard}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 font-bangla text-sm font-bold cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" />
              <span>বোর্ড মুছো</span>
            </button>
          </div>
        </div>

        {/* Drawing Canvas Stage with Watermark Guide */}
        <div
          ref={containerRef}
          className="relative w-full h-[380px] rounded-2xl border-3 border-dashed border-rose-300 bg-[#FFFDF9] overflow-hidden select-none"
        >
          {/* Dotted notebook ruling lines */}
          <div
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Faint Guide Letter Overlay */}
          {guideChar && (
            <div
              aria-hidden="true"
              dir={selectedGuide.category === 'arabic' ? 'rtl' : 'ltr'}
              className="absolute inset-0 flex items-center justify-center pointer-events-none select-none px-4"
            >
              <span
                className={`${selectedGuide.fontClass} ${
                  guideChar.length >= 3
                    ? 'text-[110px] sm:text-[175px]'
                    : guideChar.length === 2
                    ? 'text-[155px] sm:text-[215px]'
                    : 'text-[210px] sm:text-[255px]'
                } font-bold text-slate-300/65 leading-none text-center`}
                style={{
                  WebkitTextStroke: '3px rgba(148, 163, 184, 0.55)',
                }}
              >
                {guideChar}
              </span>
            </div>
          )}

          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative z-10 w-full h-full touch-none cursor-crosshair"
          />
        </div>

        {/* Celebrate Finish Button */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <p className="font-bangla text-sm text-slate-600">
            আঙুল বা মাউস দিয়ে বোর্ডের ওপর আঁকো, তারপর &quot;লেখা হয়েছে!&quot; বাটনে ক্লিক করো।
          </p>
          <button
            type="button"
            onClick={handleCelebrateDrawing}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bangla text-base font-bold border-b-4 border-emerald-700 active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-5 h-5" />
            <span>লেখা হয়েছে! (+২ ⭐)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
