import { useEffect } from 'react';
import { BRAND } from '../data/studioData';

export default function VideoReelModal({ reel, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!reel) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [reel, onClose, onPrev, onNext]);

  if (!reel) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/85 backdrop-blur-xl p-4 lg:p-8 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl bg-warm-ivory rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        <div className="h-16 px-6 bg-warm-ivory flex items-center justify-between border-b border-surface-container-highest shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm font-medium shrink-0">
              {reel.categoryLabel}
            </span>
            <h4 className="font-headline-sm text-headline-sm text-on-surface truncate">{reel.title}</h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors shrink-0"
            title="Close Reel"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        <div className="relative bg-inverse-surface flex items-center justify-center p-4 sm:p-6 min-h-[420px]">
          {reel.type === 'mp4' ? (
            <video
              key={reel.mp4Url}
              src={reel.mp4Url}
              poster={reel.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[70vh] w-auto rounded-2xl shadow-lg"
            />
          ) : (
            <iframe
              key={reel.embedUrl}
              src={reel.embedUrl}
              title={reel.title}
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              className="w-full max-w-md aspect-[9/16] max-h-[70vh] rounded-2xl border-0 bg-black"
            />
          )}

          <button
            type="button"
            onClick={onPrev}
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-warm-ivory/85 hover:bg-warm-ivory text-on-surface flex items-center justify-center shadow-lg transition-transform hover:scale-105"
            title="Previous Reel"
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button
            type="button"
            onClick={onNext}
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-warm-ivory/85 hover:bg-warm-ivory text-on-surface flex items-center justify-center shadow-lg transition-transform hover:scale-105"
            title="Next Reel"
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>

        <div className="px-6 py-4 bg-warm-ivory flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-on-surface-variant">
            Created by <strong className="text-on-surface">{BRAND.artistName}</strong> •{' '}
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              {BRAND.instagramHandle}
            </a>
          </div>
          <a
            href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
              `Hi Kiran, I loved your "${reel.title}" look on ${BRAND.studioName}!`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary text-on-primary font-label-sm text-label-sm hover:bg-secondary transition-colors"
          >
            <span className="material-symbols-outlined text-base">chat</span>
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
