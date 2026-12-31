import React, { useState, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, RotateCw, Maximize2, Minimize2 } from 'lucide-react';

interface LightboxModalProps {
  imageUrl: string | null;
  title?: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ imageUrl, title, onClose }) => {
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Reset on image change
    setScale(1);
    setRotation(0);
    setPosition({ x: 0, y: 0 });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === '+' || e.key === '=') setScale((s) => Math.min(5, s + 0.5));
      if (e.key === '-') setScale((s) => Math.max(0.5, s - 0.5));
      if (e.key === 'r') setRotation((r) => (r + 90) % 360);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [imageUrl, onClose]);

  if (!imageUrl) return null;

  const handleZoomIn = () => setScale((s) => Math.min(5, Number((s + 0.5).toFixed(1))));
  const handleZoomOut = () => setScale((s) => Math.max(0.5, Number((s - 0.5).toFixed(1))));
  const handleRotate = () => setRotation((r) => (r + 90) % 360);
  const handleReset = () => {
    setScale(1);
    setRotation(0);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Touch pan support
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - position.x,
        y: e.touches[0].clientY - position.y,
      });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    setPosition({
      x: e.touches[0].clientX - dragStart.x,
      y: e.touches[0].clientY - dragStart.y,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-md select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800 text-slate-200">
        <div className="flex items-center gap-3">
          <span className="text-cyan-400 font-mono text-xs uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800">
            Microscope View
          </span>
          <h3 className="font-semibold text-sm truncate max-w-[200px] sm:max-w-md text-white">
            {title || 'Board / IC Photo Inspection'}
          </h3>
        </div>

        {/* Zoom & Action Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="text-xs font-mono text-slate-400 mr-1 hidden sm:inline">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={handleZoomOut}
            title="Zoom Out (-)"
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomIn}
            title="Zoom In (+)"
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleRotate}
            title="Rotate (R)"
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition"
          >
            <RotateCw className="w-4 h-4" />
          </button>
          <button
            onClick={handleReset}
            title="Reset Zoom"
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition"
          >
            {scale === 1 ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={onClose}
            className="p-2 ml-2 rounded-lg bg-red-950/60 border border-red-800 text-red-200 hover:bg-red-900 transition"
            title="Close (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Viewport */}
      <div
        className="flex-1 overflow-hidden relative flex items-center justify-center cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <div
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale}) rotate(${rotation}deg)`,
            transition: isDragging ? 'none' : 'transform 0.15s ease-out',
          }}
          className="max-w-full max-h-full flex items-center justify-center pointer-events-none"
        >
          <img
            src={imageUrl}
            alt="Microscope inspection"
            className="max-h-[82vh] max-w-[92vw] object-contain shadow-2xl rounded"
            draggable={false}
          />
        </div>

        {/* Bench guidance hint overlay */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none bg-slate-900/90 text-slate-300 border border-slate-700/80 px-4 py-1.5 rounded-full text-xs shadow-lg backdrop-blur">
          Drag to pan · Scroll or buttons to zoom ({Math.round(scale * 100)}%) · Rotate 90°
        </div>
      </div>
    </div>
  );
};
