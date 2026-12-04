import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import VideoReelModal from '../components/VideoReelModal';
import {
  BRAND,
  MY_WORK_PHOTOS,
  MY_WORK_REELS,
  WORK_CATEGORIES,
} from '../data/studioData';

const REEL_FILTERS = [
  { id: 'all', label: 'All Reels' },
  { id: 'hairstyling', label: 'Hairstyling & Bridal Buns' },
  { id: 'hand-painted', label: 'Hand-Painted Nail Art' },
  { id: '3d-cateye', label: '3D & Cat-Eye Nails' },
  { id: 'press-ons', label: 'Press-On Sets' },
  { id: 'floral-minimal', label: 'Floral & Minimal' },
  { id: 'french-chrome', label: 'French & Chrome' },
  { id: 'extensions', label: 'Gel Extensions' },
];

export default function PortfolioPage() {
  const [activePhotoFilter, setActivePhotoFilter] = useState('all');
  const [activeReelFilter, setActiveReelFilter] = useState('all');
  const [viewMode, setViewMode] = useState('masonry');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeReelIndex, setActiveReelIndex] = useState(null);
  const [savedIds, setSavedIds] = useState([]);

  const filteredPhotos = useMemo(() => {
    if (activePhotoFilter === 'all') return MY_WORK_PHOTOS;
    return MY_WORK_PHOTOS.filter((item) => item.category === activePhotoFilter);
  }, [activePhotoFilter]);

  const filteredReels = useMemo(() => {
    if (activeReelFilter === 'all') return MY_WORK_REELS;
    return MY_WORK_REELS.filter((r) => r.category === activeReelFilter);
  }, [activeReelFilter]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;
  const activeReel =
    activeReelIndex !== null ? filteredReels[activeReelIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  const toggleSaveLook = (id) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="flex flex-col w-full">
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-gradient-to-b from-primary-container/30 via-tertiary-container/15 to-transparent blur-3xl pointer-events-none -z-10 rounded-full" />
      </div>

      {/* 1. Editorial Header */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 pb-14 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-high text-tertiary font-label-sm text-label-sm tracking-widest uppercase mb-5 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
            {BRAND.studioName} • {BRAND.artistName}
          </div>
          <h1 className="font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface tracking-tight leading-tight mb-6">
            My Work: <span className="italic font-normal text-primary">Nail Art, Hair &amp; Glam</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed mb-10">
            Explore every categorized photo and studio reel crafted by {BRAND.artistName}—from metallic
            French tips, 3D sculpted sets, and hand-painted art to bridal updos and glossy blowouts.
          </p>

          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-surface-container-low shadow-sm">
            <div className="flex flex-col items-center justify-center p-3">
              <span className="font-headline-md text-headline-md text-primary font-semibold tracking-tight">
                {MY_WORK_PHOTOS.length}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mt-1 text-center">
                Curated Work Photos
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-3">
              <span className="font-headline-md text-headline-md text-tertiary font-semibold tracking-tight">
                {MY_WORK_REELS.length}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mt-1 text-center">
                Video Reels &amp; Process
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-3">
              <span className="font-headline-md text-headline-md text-primary font-semibold tracking-tight">
                {WORK_CATEGORIES.length - 1}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mt-1 text-center">
                Artistry Categories
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-3">
              <span className="font-headline-md text-headline-md text-secondary font-semibold tracking-tight">
                100%
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mt-1 text-center">
                Original Studio Work
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Look Showcase */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 w-full">
        <div className="relative rounded-3xl overflow-hidden bg-surface-container shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
            <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-full overflow-hidden group">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Pink gingham and floral almond nails holding fresh pink gerbera flowers"
                src="https://res.cloudinary.com/djthffm21/image/upload/v1796374629/IMG-20261128-WA0183.jpg"
              />
              <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-warm-ivory/90 backdrop-blur-md text-on-surface font-label-sm text-label-sm shadow-md">
                <span className="material-symbols-outlined icon-filled text-sm text-tertiary">star</span>
                Signature Studio Highlight • {BRAND.instagramHandle}
              </div>
            </div>

            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between bg-warm-ivory">
              <div>
                <div className="flex items-center gap-2 text-tertiary font-label-sm text-label-sm uppercase tracking-widest mb-3">
                  <span className="w-2 h-0.5 bg-tertiary" />
                  Hand-Painted Couture
                </div>
                <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface leading-tight mb-4">
                  Pink Gingham &amp; Gerbera Blooms
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-6">
                  Every micro check, bow, and floral petal is hand-brushed with salon-grade soft gel for
                  effortless spring radiance and lasting gloss.
                </p>

                <div className="space-y-3 pt-2 pb-6">
                  <div className="flex items-start gap-3">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-muted-mauve min-w-[90px] pt-0.5">
                      Artist
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface">
                      {BRAND.artistName} ({BRAND.studioName})
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-muted-mauve min-w-[90px] pt-0.5">
                      Instagram
                    </span>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body-sm text-body-sm text-primary hover:underline"
                    >
                      {BRAND.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-secondary transition-all shadow-[0_4px_16px_rgba(120,85,91,0.25)]"
                >
                  <span className="material-symbols-outlined text-base">chat</span>
                  Message on WhatsApp
                </a>
                <a
                  href="#reels"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-base">play_circle</span>
                  Watch Reels
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Photo Category Filter & Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 w-full">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 pb-6 mb-8 border-b border-surface-container-highest">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {WORK_CATEGORIES.map((f) => {
              const active = activePhotoFilter === f.id;
              const count =
                f.id === 'all'
                  ? MY_WORK_PHOTOS.length
                  : MY_WORK_PHOTOS.filter((item) => item.category === f.id).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setActivePhotoFilter(f.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-5 py-2 rounded-full font-label-lg text-label-lg transition-all duration-300 whitespace-nowrap ${
                    active
                      ? 'bg-primary-container text-on-surface font-semibold shadow-sm'
                      : 'bg-surface-container-low text-muted-mauve hover:text-primary'
                  }`}
                >
                  {f.label} <span className="ml-1 opacity-70 text-xs">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 self-end lg:self-auto">
            <div className="flex items-center bg-surface-container-low p-1 rounded-full shadow-inner">
              <button
                type="button"
                onClick={() => setViewMode('masonry')}
                className={`p-1.5 rounded-full transition-colors ${
                  viewMode === 'masonry' ? 'bg-surface text-primary shadow-sm' : 'text-muted-mauve hover:text-on-surface'
                }`}
                title="Editorial Masonry View"
              >
                <span className="material-symbols-outlined text-base leading-none">dashboard</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-full transition-colors ${
                  viewMode === 'grid' ? 'bg-surface text-primary shadow-sm' : 'text-muted-mauve hover:text-on-surface'
                }`}
                title="Balanced Grid View"
              >
                <span className="material-symbols-outlined text-base leading-none">grid_view</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {filteredPhotos.map((work, idx) => (
            <div
              key={work.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative rounded-2xl overflow-hidden bg-warm-ivory shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              <div className={`relative ${viewMode === 'grid' ? 'aspect-[3/4]' : work.aspect} overflow-hidden`}>
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt={work.title}
                  src={work.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  <div className="flex justify-between items-start">
                    <span className="px-3 py-1 rounded-full bg-warm-ivory/80 backdrop-blur-md text-on-surface font-label-sm text-label-sm">
                      {work.categoryLabel}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-warm-ivory/90 flex items-center justify-center text-primary shadow">
                      <span className="material-symbols-outlined text-lg">open_in_full</span>
                    </span>
                  </div>
                  <div>
                    <p className="text-on-secondary font-headline-sm text-headline-sm mb-1">{work.title}</p>
                    <p className="text-surface-container-high font-body-sm text-body-sm">
                      {work.subtitle}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">
                    {work.title}
                  </h4>
                  <p className="font-body-sm text-body-sm text-muted-mauve">{work.subtitle}</p>
                </div>
                <span className="material-symbols-outlined text-muted-mauve group-hover:text-primary transition-colors">
                  arrow_outward
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Studio Reels & Process Videos */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 w-full" id="reels">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-high text-tertiary font-label-sm text-label-sm tracking-widest uppercase mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
            Motion &amp; Process Reels
          </div>
          <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight leading-tight mb-3">
            Studio Reels &amp; Close-Ups
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            Click any reel thumbnail to watch the nail art reveal, glossy hair waves, or bridal updo in
            motion.
          </p>
        </div>

        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {REEL_FILTERS.map((filter) => {
            const active = activeReelFilter === filter.id;
            const count =
              filter.id === 'all'
                ? MY_WORK_REELS.length
                : MY_WORK_REELS.filter((r) => r.category === filter.id).length;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => {
                  setActiveReelFilter(filter.id);
                  setActiveReelIndex(null);
                }}
                className={`px-5 py-2 rounded-full font-label-lg text-label-lg transition-all duration-300 whitespace-nowrap ${
                  active
                    ? 'bg-primary-container text-on-surface font-semibold shadow-sm'
                    : 'bg-surface-container-low text-muted-mauve hover:text-primary'
                }`}
              >
                {filter.label} <span className="ml-1 opacity-70 text-xs">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredReels.map((reel, idx) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => setActiveReelIndex(idx)}
              className="group relative rounded-2xl overflow-hidden bg-warm-ivory shadow-sm hover:shadow-xl transition-all duration-500 text-left"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-surface-container">
                <img
                  src={reel.poster}
                  alt={reel.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/85 via-transparent to-transparent flex flex-col justify-between p-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-warm-ivory/85 text-on-surface font-label-sm text-[11px]">
                      {reel.categoryLabel}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-warm-ivory/95 text-primary flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined icon-filled text-[22px]">play_arrow</span>
                    </span>
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-warm-ivory leading-snug">
                      {reel.title}
                    </p>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Collaboration CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 w-full">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-surface-container via-surface-container-low to-surface-container-high p-8 lg:p-16 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 text-primary font-label-sm text-label-sm tracking-widest uppercase">
                <span className="material-symbols-outlined text-base">palette</span>
                Direct Portfolio Collaboration
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface leading-tight">
                Loved a Look From {BRAND.studioName}?
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
                Send a screenshot of your favorite nail design, bridal hairstyle, or makeup look directly to{' '}
                {BRAND.artistName} on WhatsApp or Instagram {BRAND.instagramHandle}.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-secondary transition-all shadow-[0_4px_16px_rgba(120,85,91,0.2)]"
                >
                  <span className="material-symbols-outlined text-base">chat</span>
                  <span>Chat on WhatsApp ({BRAND.whatsappNumber})</span>
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-warm-ivory text-on-surface font-label-lg text-label-lg hover:bg-surface-container transition-all shadow-sm"
                >
                  <span className="material-symbols-outlined text-base">photo_camera</span>
                  <span>Follow {BRAND.instagramHandle}</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <Link
                to="/contact"
                className="px-8 py-4 rounded-2xl bg-warm-ivory shadow-md hover:shadow-xl transition-all flex items-center gap-3 font-title-md text-on-surface"
              >
                <span className="material-symbols-outlined text-primary">mail</span>
                <span>Open Contact Page</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/85 backdrop-blur-xl p-4 lg:p-8 animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="relative w-full max-w-5xl max-h-[92vh] bg-warm-ivory rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            <div className="h-16 px-6 lg:px-8 bg-warm-ivory flex items-center justify-between border-b border-surface-container-highest shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm font-medium shrink-0">
                  {String(lightboxIndex + 1).padStart(2, '0')} of{' '}
                  {String(filteredPhotos.length).padStart(2, '0')} — {activeLightboxItem.categoryLabel}
                </span>
                <h4 className="hidden sm:inline font-headline-sm text-headline-sm text-on-surface truncate">
                  {activeLightboxItem.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors"
                title="Close Lightbox"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto lg:overflow-hidden min-h-0">
              <div className="lg:col-span-7 relative bg-surface-dim flex items-center justify-center p-4 lg:p-8 min-h-[340px] lg:min-h-[520px]">
                <div className="relative max-h-full max-w-full rounded-2xl overflow-hidden shadow-lg">
                  <img
                    className="max-h-[70vh] w-auto object-contain mx-auto"
                    alt={activeLightboxItem.title}
                    src={activeLightboxItem.image}
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                    )
                  }
                  className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-warm-ivory/85 hover:bg-warm-ivory text-on-surface backdrop-blur-md flex items-center justify-center shadow-lg transition-transform hover:scale-105"
                  title="Previous Look"
                >
                  <span className="material-symbols-outlined text-2xl">chevron_left</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                  }
                  className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-warm-ivory/85 hover:bg-warm-ivory text-on-surface backdrop-blur-md flex items-center justify-center shadow-lg transition-transform hover:scale-105"
                  title="Next Look"
                >
                  <span className="material-symbols-outlined text-2xl">chevron_right</span>
                </button>
              </div>

              <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between overflow-y-auto bg-warm-ivory">
                <div className="space-y-6">
                  <div>
                    <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary">
                      {BRAND.studioName} • {BRAND.artistName}
                    </span>
                    <h3 className="font-headline-md text-headline-md text-on-surface mt-1">
                      {activeLightboxItem.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-muted-mauve mt-1">
                      {activeLightboxItem.subtitle}
                    </p>
                  </div>

                  <div className="bg-surface-container-low rounded-2xl p-5 space-y-3">
                    <h5 className="font-title-md text-title-md text-on-surface flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-lg">spa</span>
                      Artistry Details
                    </h5>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {activeLightboxItem.technique}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-container-high/60 border-l-2 border-primary">
                    <p className="font-body-sm text-body-sm text-on-surface">
                      Inspired by this look? Share it directly with {BRAND.artistName} on WhatsApp or view more
                      variations on {BRAND.instagramHandle}.
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-surface-container-highest flex flex-col sm:flex-row gap-3">
                  <a
                    href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                      `Hi Kiran! I loved "${activeLightboxItem.title}" from your ${BRAND.studioName} portfolio.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-secondary transition-all shadow-sm text-center"
                  >
                    <span className="material-symbols-outlined text-base">chat</span>
                    Enquire on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => toggleSaveLook(activeLightboxItem.id)}
                    className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors"
                  >
                    <span
                      className={`material-symbols-outlined text-base ${
                        savedIds.includes(activeLightboxItem.id) ? 'icon-filled text-primary' : ''
                      }`}
                    >
                      {savedIds.includes(activeLightboxItem.id) ? 'favorite' : 'favorite_border'}
                    </span>
                    {savedIds.includes(activeLightboxItem.id) ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Reel Modal */}
      <VideoReelModal
        reel={activeReel}
        onClose={() => setActiveReelIndex(null)}
        onPrev={() =>
          setActiveReelIndex((i) => (i - 1 + filteredReels.length) % filteredReels.length)
        }
        onNext={() => setActiveReelIndex((i) => (i + 1) % filteredReels.length)}
      />
    </div>
  );
}
