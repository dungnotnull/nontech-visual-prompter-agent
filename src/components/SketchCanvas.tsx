'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

type Tool = 'pen' | 'eraser' | 'rect' | 'ellipse';

interface SketchCanvasProps {
  onSketchChange: (base64: string | null) => void;
  width?: number;
  height?: number;
}

export default function SketchCanvas({
  onSketchChange,
  width = 800,
  height = 600,
}: SketchCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);
  const [tool, setTool] = useState<Tool>('pen');
  const [color, setColor] = useState('#000000');
  const [lineWidth, setLineWidth] = useState(3);
  const [showGrid, setShowGrid] = useState(true);
  const [undoStack, setUndoStack] = useState<ImageData[]>([]);
  const startPos = useRef<{ x: number; y: number } | null>(null);

  const getCanvasPoint = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;

      let clientX: number;
      let clientY: number;

      if ('touches' in e) {
        clientX = e.touches[0]!.clientX;
        clientY = e.touches[0]!.clientY;
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY,
      };
    },
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext('2d');
    if (!context) return;

    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.fillStyle = '#FFFFFF';
    context.fillRect(0, 0, canvas.width, canvas.height);

    setCtx(context);
    drawGrid(context, width, height);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height]);

  useEffect(() => {
    if (ctx) {
      ctx.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
      ctx.lineWidth = tool === 'eraser' ? lineWidth * 3 : lineWidth;
    }
  }, [color, lineWidth, tool, ctx]);

  function drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number) {
    ctx.save();
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 0.5;

    for (let x = w / 3; x < w; x += w / 3) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = h / 3; y < h; y += h / 3) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function saveState() {
    const canvas = canvasRef.current;
    if (!canvas || !ctx) return;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setUndoStack((prev) => [...prev.slice(-20), imageData]);
  }

  function startDrawing(e: React.MouseEvent | React.TouchEvent) {
    const point = getCanvasPoint(e);
    saveState();
    ctx?.beginPath();
    ctx?.moveTo(point.x, point.y);
    setIsDrawing(true);
    startPos.current = point;
  }

  function draw(e: React.MouseEvent | React.TouchEvent) {
    if (!isDrawing || !ctx) return;
    e.preventDefault();

    const point = getCanvasPoint(e);

    if (tool === 'rect' || tool === 'ellipse') {
      return;
    }

    ctx.lineTo(point.x, point.y);
    ctx.stroke();
  }

  function stopDrawing(e: React.MouseEvent | React.TouchEvent) {
    if (!isDrawing || !ctx) return;

    const point = getCanvasPoint(e);

    if ((tool === 'rect' || tool === 'ellipse') && startPos.current) {
      const imageData = undoStack[undoStack.length - 1];
      if (imageData) ctx.putImageData(imageData, 0, 0);

      ctx.beginPath();
      const w = point.x - startPos.current.x;
      const h = point.y - startPos.current.y;

      if (tool === 'rect') {
        ctx.strokeRect(startPos.current.x, startPos.current.y, w, h);
      } else {
        ctx.ellipse(
          startPos.current.x + w / 2,
          startPos.current.y + h / 2,
          Math.abs(w) / 2,
          Math.abs(h) / 2,
          0,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      }
    }

    ctx.closePath();
    setIsDrawing(false);
    startPos.current = null;

    const canvas = canvasRef.current;
    if (canvas) {
      onSketchChange(canvas.toDataURL('image/png').split(',')[1] ?? null);
    }
  }

  function handleUndo() {
    const prev = undoStack[undoStack.length - 1];
    if (prev && ctx) {
      ctx.putImageData(prev, 0, 0);
      setUndoStack((s) => s.slice(0, -1));
    }
  }

  function handleClear() {
    if (!ctx) return;
    saveState();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
    if (showGrid) drawGrid(ctx, width, height);
    onSketchChange(null);
  }

  const tools: Array<{ id: Tool; label: string; icon: string }> = [
    { id: 'pen', label: 'Bút', icon: '✏️' },
    { id: 'eraser', label: 'Tẩy', icon: '🧹' },
    { id: 'rect', label: 'Chữ nhật', icon: '⬜' },
    { id: 'ellipse', label: 'Ellip', icon: '⭕' },
  ];

  return (
    <div ref={containerRef} className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2 p-2 bg-gray-50 rounded-lg">
        {tools.map((t) => (
          <button
            key={t.id}
            onClick={() => setTool(t.id)}
            className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
              tool === t.id
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
            title={t.label}
          >
            {t.icon} {t.label}
          </button>
        ))}

        <div className="h-6 w-px bg-gray-300 mx-1" />

        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-8 h-8 rounded cursor-pointer border-0"
          title="Màu"
        />

        <input
          type="range"
          min="1"
          max="20"
          value={lineWidth}
          onChange={(e) => setLineWidth(Number(e.target.value))}
          className="w-20"
          title={`Độ dày: ${lineWidth}px`}
        />
        <span className="text-xs text-gray-500 w-8">{lineWidth}px</span>

        <div className="h-6 w-px bg-gray-300 mx-1" />

        <button
          onClick={() => setShowGrid(!showGrid)}
          className={`px-2 py-1.5 rounded text-xs font-medium transition-colors ${
            showGrid
              ? 'bg-blue-100 text-blue-700 border border-blue-200'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
          }`}
        >
          Grid
        </button>

        <button
          onClick={handleUndo}
          disabled={undoStack.length === 0}
          className="px-2 py-1.5 rounded text-xs font-medium bg-white text-gray-700 border border-gray-200 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ↩ Undo
        </button>

        <button
          onClick={handleClear}
          className="px-2 py-1.5 rounded text-xs font-medium bg-red-50 text-red-600 border border-red-200 hover:bg-red-100"
        >
          🗑 Clear
        </button>
      </div>

      <div className="relative border border-gray-200 rounded-lg overflow-hidden bg-white">
        {showGrid && (
          <div className="absolute inset-0 pointer-events-none z-10">
            <svg width="100%" height="100%" className="opacity-30">
              <line x1="33.33%" y1="0" x2="33.33%" y2="100%" stroke="#94a3b8" strokeWidth="0.5" />
              <line x1="66.66%" y1="0" x2="66.66%" y2="100%" stroke="#94a3b8" strokeWidth="0.5" />
              <line x1="0" y1="33.33%" x2="100%" y2="33.33%" stroke="#94a3b8" strokeWidth="0.5" />
              <line x1="0" y1="66.66%" x2="100%" y2="66.66%" stroke="#94a3b8" strokeWidth="0.5" />
            </svg>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="w-full h-auto cursor-crosshair touch-none"
          style={{ maxWidth: `${width}px` }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>
      <p className="text-xs text-gray-400 text-center">
        Vẽ phác thảo đơn giản — que, hình chữ nhật, hình tròn. AI sẽ hiểu ý bạn.
      </p>
    </div>
  );
}
