import { useCallback, useEffect, useRef, useState } from 'react';

export default function BeforeAfterSlider({
  afterImage,
  beforeImage,
  afterLabel = 'AFTER • Signature Glow',
  beforeLabel = 'BEFORE • Natural',
  afterAlt = 'After editorial makeup transformation',
  beforeAlt = 'Before makeup natural portrait',
  aspectClass = 'aspect-[4/3] sm:aspect-[16/10]',
  handleIcon = 'drag_indicator',
}) {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(5, Math.min(95, rawPct));
    setPosition(clamped);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      updateFromClientX(e.clientX);
    };
    const handleTouchMove = (e) => {
      if (!isDragging || !e.touches[0]) return;
      updateFromClientX(e.touches[0].clientX);
    };
    const stopDrag = () => setIsDragging(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', stopDrag);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', stopDrag);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', stopDrag);
    };
  }, [isDragging, updateFromClientX]);

  return (
    <div
      ref={containerRef}
      onMouseDown={(e) => {
        setIsDragging(true);
        updateFromClientX(e.clientX);
      }}
      onTouchStart={(e) => {
        setIsDragging(true);
        if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
      }}
      className={`relative w-full ${aspectClass} rounded-3xl overflow-hidden shadow-[0_20px_48px_rgba(53,39,43,0.12)] select-none cursor-ew-resize`}
      role="slider"
      aria-label="Before and after transformation comparison"
      aria-valuemin={5}
      aria-valuemax={95}
      aria-valuenow={Math.round(position)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPosition((p) => Math.max(5, p - 4));
        if (e.key === 'ArrowRight') setPosition((p) => Math.min(95, p + 4));
      }}
    >
      {/* After Image (Full background) */}
      <img
        src={afterImage}
        alt={afterAlt}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <span className="absolute top-6 right-6 px-4 py-1.5 rounded-full bg-warm-ivory/90 backdrop-blur-md font-label-sm text-label-sm tracking-wider text-on-surface shadow-sm z-10">
        {afterLabel}
      </span>

      {/* Before Image (Clipped using clip-path for distortion-free alignment) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={beforeAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-warm-ivory/90 backdrop-blur-md font-label-sm text-label-sm tracking-wider text-on-surface shadow-sm z-10">
          {beforeLabel}
        </span>
      </div>

      {/* Draggable Divider Line & Handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-warm-ivory shadow-[0_0_12px_rgba(0,0,0,0.4)] z-20 flex items-center justify-center pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="w-11 h-11 rounded-full bg-warm-ivory text-primary shadow-lg flex items-center justify-center transition-transform hover:scale-110">
          <span className="material-symbols-outlined text-[20px]">{handleIcon}</span>
        </div>
      </div>
    </div>
  );
}
