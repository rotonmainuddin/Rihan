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

const GUIDE_GROUPS: Array<{
  category: TracingCategory;
  label: string;
  shortLabel: string;
  activeClass: string;
}> = [
  {
    category: 'bangla-swara',
    label: 'বাংলা স্বরবর্ণ (১১টি)',
    shortLabel: 'স্বরবর্ণ (১১)',
    activeClass: 'bg-amber-500 text-white border-amber-600',
  },
  {
    category: 'bangla-byanjan',
    label: 'বাংলা ব্যঞ্জনবর্ণ (৩৯টি)',
    shortLabel: 'ব্যঞ্জনবর্ণ (৩৯)',
    activeClass: 'bg-orange-500 text-white border-orange-600',
  },
  {
    category: 'english-upper',
    label: 'English Capital (A - Z)',
    shortLabel: 'English A-Z',
    activeClass: 'bg-sky-500 text-white border-sky-600',
  },
  {
    category: 'english-lower',
    label: 'English Small (a - z)',
    shortLabel: 'English a-z',
    activeClass: 'bg-indigo-500 text-white border-indigo-600',
  },
  {
    category: 'math-bn',
    label: 'গণিত বাংলা সংখ্যা (০ - ১০০)',
    shortLabel: 'গণিত ০-১০০',
    activeClass: 'bg-emerald-500 text-white border-emerald-600',
  },
  {
    category: 'math-en',
    label: 'Math English Numbers (0 - 100)',
    shortLabel: 'Math 0-100',
    activeClass: 'bg-cyan-600 text-white border-cyan-700',
  },
  {
    category: 'arabic',
    label: 'আরবি হরফ (২৮টি)',
    shortLabel: 'আরবি (২৮)',
    activeClass: 'bg-teal-600 text-white border-teal-700',
  },
  {
    category: 'free',
    label: 'ফ্রি ড্রয়িং (Free Draw)',
    shortLabel: 'ফ্রি ড্রয়িং',
    activeClass: 'bg-rose-500 text-white border-rose-600',
  },
];

type MathRange = 'all' | '0-25' | '26-50' | '51-75' | '76-100';

const MATH_RANGES: Array<{ id: MathRange; labelBn: string; labelEn: string; min: number; max: number }> = [
  { id: 'all', labelBn: 'সব (০-১০০)', labelEn: 'All (0-100)', min: 0, max: 100 },
  { id: '0-25', labelBn: '০-২৫', labelEn: '0-25', min: 0, max: 25 },
  { id: '26-50', labelBn: '২৬-৫০', labelEn: '26-50', min: 26, max: 50 },
  { id: '51-75', labelBn: '৫১-৭৫', labelEn: '51-75', min: 51, max: 75 },
  { id: '76-100', labelBn: '৭৬-১০০', labelEn: '76-100', min: 76, max: 100 },
];

export const MagicBoard: React.FC<MagicBoardProps> = ({ onEarnStar, onSpeakingChange }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<ImageData[]>([]);

  const [guideChar, setGuideChar] = useState<string>('অ');
  const [activeCategory, setActiveCategory] = useState<TracingCategory>('bangla-swara');
  const [mathRange, setMathRange] = useState<MathRange>('all');
  const [brushColor, setBrushColor] = useState<string>('#E11D48');
  const [brushSize, setBrushSize] = useState<number>(12);
  const [isEraser, setIsEraser] = useState<boolean>(false);
  const [canUndo, setCanUndo] = useState<boolean>(false);

  const selectedGuide = useMemo<TracingGuideItem>(
    () => TRACING_GUIDES.find((g) => g.id === guideChar) ?? TRACING_GUIDES[0],
    [guideChar]
  );

  const currentIdx = useMemo(
    () => TRACING_GUIDES.findIndex((g) => g.id === guideChar),
    [guideChar]
  );

  const categoryItems = useMemo(() => {
    const list = TRACING_GUIDES.filter((g) => g.category === activeCategory);
    if ((activeCategory === 'math-bn' || activeCategory === 'math-en') && mathRange !== 'all') {
      const range = MATH_RANGES.find((r) => r.id === mathRange);
      if (range) {
        return list.slice(range.min, range.max + 1);
      }
    }
    return list;
  }, [activeCategory, mathRange]);

  useEffect(() => {
    return () => {
      stopSpeech();
      onSpeakingChange?.(false);
    };
  }, [onSpeakingChange]);

  // Initialize and resize canvas cleanly while preserving drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resizeCanvas = () => {
      if (isDrawingRef.current) return;
      const rect = container.getBoundingClientRect();
      const width = Math.floor(rect.width);
      const height = Math.floor(rect.height);
      if (width < 40 || height < 40) return;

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

  // Ensure mobile browsers never scroll or pan the page when finger touches canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const blockTouchScroll = (e: TouchEvent) => {
      if (e.cancelable) {
        e.preventDefault();
      }
    };
    canvas.addEventListener('touchstart', blockTouchScroll, { passive: false });
    canvas.addEventListener('touchmove', blockTouchScroll, { passive: false });
    return () => {
      canvas.removeEventListener('touchstart', blockTouchScroll);
      canvas.removeEventListener('touchmove', blockTouchScroll);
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
    setActiveCategory(item.category);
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
    if (!canvas || !ctx || canvas.width === 0 || canvas.height === 0) return;
    try {
      const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
      historyRef.current = [...historyRef.current.slice(-14), snap];
      setCanUndo(historyRef.current.length > 0);
    } catch {
      // Ignore snapshot errors
    }
  };

  const getPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0 || canvas.width <= 0 || canvas.height <= 0) {
      return null;
    }
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const configureStrokeStyle = (ctx: CanvasRenderingContext2D) => {
    const width = isEraser ? brushSize * 2 : brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = width;
    if (isEraser) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.fillStyle = 'rgba(0,0,0,1)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = brushColor;
      ctx.fillStyle = brushColor;
    }
    return width;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Ensure canvas dimensions match display rect if layout settled late
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect && rect.width > 40 && rect.height > 40) {
      const targetW = Math.floor(rect.width);
      const targetH = Math.floor(rect.height);
      if (canvas.width === 0 || canvas.height === 0) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    }

    const pt = getPoint(e.clientX, e.clientY);
    if (!pt) return;

    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore on unsupported pointer states
    }

    saveSnapshot();
    isDrawingRef.current = true;
    activePointerIdRef.current = e.pointerId;
    lastPointRef.current = pt;

    const width = configureStrokeStyle(ctx);
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, width / 2, 0, Math.PI * 2);
    ctx.fill();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) {
      return;
    }
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const pt = getPoint(e.clientX, e.clientY);
    if (!pt) return;

    const prev = lastPointRef.current ?? pt;
    configureStrokeStyle(ctx);
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    lastPointRef.current = pt;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) {
      return;
    }
    isDrawingRef.current = false;
    activePointerIdRef.current = null;
    lastPointRef.current = null;
    try {
      canvasRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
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
    setCanUndo(historyRef.current.length > 0);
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

  const isMathCategory = activeCategory === 'math-bn' || activeCategory === 'math-en';

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 bg-white border-2 border-rose-200 rounded-3xl p-3.5 sm:p-4 shadow-sm">
        <div>
          <h2 className="font-bangla text-xl sm:text-3xl font-bold text-slate-900">
            ম্যাজিক বোর্ড (Tracing & Drawing)
          </h2>
          <p className="font-bangla text-xs sm:text-sm text-slate-600 mt-0.5">
            সকল বাংলা, English, গণিত ও আরবি বর্ণের ওপর আঙুল ঘুরিয়ে লেখা শেখো অথবা রঙিন ছবি আঁকো
          </p>
        </div>

        {/* Guide Letter Dropdown + Quick Step & Listen */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <label htmlFor="guide-select" className="font-bangla text-xs sm:text-sm font-bold text-slate-700 whitespace-nowrap">
            বর্ণ বাছাই:
          </label>
          <select
            id="guide-select"
            value={guideChar}
            onChange={(e) => {
              const found = TRACING_GUIDES.find((g) => g.id === e.target.value);
              if (found) selectGuide(found, true);
            }}
            className="flex-1 min-w-[140px] sm:flex-initial bg-rose-50 border-2 border-rose-300 rounded-2xl px-3 py-2 font-bangla text-sm sm:text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-400 cursor-pointer sm:max-w-[260px]"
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

          <div className="flex items-center gap-1.5 shrink-0">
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

      {/* Full Mobile-Friendly Category & All-Letters Grid Picker */}
      <div className="bg-white border-2 border-rose-200 rounded-3xl p-3 sm:p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="font-bangla text-xs sm:text-sm font-bold text-slate-700">
            সব বিভাগ থেকে বর্ণ/সংখ্যা বাছাই করো:
          </span>
          <span className="font-bangla text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-2.5 py-1">
            বর্তমান: {selectedGuide.label}
          </span>
        </div>

        {/* All 8 Category Buttons Visible in Wrap Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
          {GUIDE_GROUPS.map((group) => {
            const isActive = activeCategory === group.category;
            return (
              <button
                key={group.category}
                type="button"
                onClick={() => {
                  playTapSound();
                  setActiveCategory(group.category);
                  const first = TRACING_GUIDES.find((g) => g.category === group.category);
                  if (first) {
                    selectGuide(first, group.category !== 'free');
                  }
                }}
                className={`px-2 py-2 rounded-xl border font-bangla text-xs font-bold transition-all cursor-pointer text-center truncate ${
                  isActive
                    ? group.activeClass
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {group.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Sub-range quick filter for 0-100 Math */}
        {isMathCategory && (
          <div className="flex flex-wrap items-center gap-1.5">
            {MATH_RANGES.map((range) => (
              <button
                key={range.id}
                type="button"
                onClick={() => {
                  playTapSound();
                  setMathRange(range.id);
                }}
                className={`px-2.5 py-1 rounded-lg border font-bangla text-xs font-bold cursor-pointer ${
                  mathRange === range.id
                    ? 'bg-emerald-500 text-white border-emerald-600'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                {activeCategory === 'math-bn' ? range.labelBn : range.labelEn}
              </button>
            ))}
          </div>
        )}

        {/* All Letters / Numbers Wrapped Grid (no hidden offscreen strip on mobile!) */}
        {activeCategory !== 'free' && (
          <div
            dir={activeCategory === 'arabic' ? 'rtl' : 'ltr'}
            className={`grid grid-cols-6 sm:grid-cols-10 md:grid-cols-13 gap-1.5 ${
              categoryItems.length > 40 ? 'max-h-[190px] overflow-y-auto pr-1' : ''
            }`}
          >
            {categoryItems.map((item) => {
              const active = guideChar === item.id;
              return (
                <button
                  key={`${item.category}-${item.id}`}
                  type="button"
                  onClick={() => selectGuide(item, true)}
                  title={item.label}
                  className={`h-10 px-1 rounded-xl border-2 text-base sm:text-lg font-bold flex items-center justify-center transition-all cursor-pointer tabular-nums ${
                    item.fontClass
                  } ${
                    active
                      ? 'bg-rose-500 text-white border-rose-700 scale-[1.03] shadow-xs'
                      : 'bg-rose-50/70 text-slate-800 border-rose-200 hover:bg-rose-100'
                  }`}
                >
                  {item.id}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Canvas & Controls */}
      <div className="bg-white border-2 border-rose-200 rounded-3xl p-3.5 sm:p-5 shadow-sm space-y-3.5 sm:space-y-4">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          {/* Colors & Eraser */}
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
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border-3 transition-transform cursor-pointer ${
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
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 font-bangla text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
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
                  className={`px-2.5 py-1.5 rounded-lg font-bangla text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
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
              disabled={!canUndo}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 disabled:opacity-45 text-amber-900 font-bangla text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
            >
              <Undo2 className="w-4 h-4" />
              <span>ফিরে যাও</span>
            </button>

            <button
              type="button"
              onClick={clearBoard}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 font-bangla text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" />
              <span>বোর্ড মুছো</span>
            </button>
          </div>
        </div>

        {/* Drawing Canvas Stage with Watermark Guide */}
        <div
          ref={containerRef}
          style={{ touchAction: 'none' }}
          className="relative w-full h-[300px] sm:h-[380px] rounded-2xl border-3 border-dashed border-rose-300 bg-[#FFFDF9] overflow-hidden select-none"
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
                    ? 'text-[96px] sm:text-[165px]'
                    : guideChar.length === 2
                    ? 'text-[135px] sm:text-[200px]'
                    : 'text-[175px] sm:text-[240px]'
                } font-bold text-slate-300/75 leading-none text-center`}
                style={{
                  WebkitTextStroke: '2px rgba(148, 163, 184, 0.65)',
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
            style={{ touchAction: 'none', WebkitUserSelect: 'none', userSelect: 'none' }}
            className="relative z-10 block w-full h-full touch-none cursor-crosshair"
          />
        </div>

        {/* Celebrate Finish Button */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <p className="font-bangla text-xs sm:text-sm text-slate-600">
            আঙুল বা মাউস দিয়ে বোর্ডের ওপর আঁকো, তারপর &quot;লেখা হয়েছে!&quot; বাটনে ক্লিক করো।
          </p>
          <button
            type="button"
            onClick={handleCelebrateDrawing}
            className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bangla text-sm sm:text-base font-bold border-b-4 border-emerald-700 active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-5 h-5" />
            <span>লেখা হয়েছে! (+২ ⭐)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
