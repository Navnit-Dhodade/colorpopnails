import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import VideoReelModal from '../components/VideoReelModal';
import {
  ASSETS,
  BRAND,
  HOME_SIGNATURE_PILLARS,
  INSTAGRAM_FEED,
  MAKEUP_SERVICES_LIST,
  MY_WORK_PHOTOS,
  MY_WORK_REELS,
  NAIL_SERVICES_LIST,
  WORK_CATEGORIES,
} from '../data/studioData';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxPhotoIndex, setLightboxPhotoIndex] = useState(null);
  const [activeReelIndex, setActiveReelIndex] = useState(null);

  const featuredAllPhotos = WORK_CATEGORIES.filter((c) => c.id !== 'all')
    .flatMap((c) => {
      const matches = MY_WORK_PHOTOS.filter((item) => item.category === c.id);
      return c.id === 'hairstyling' ? matches.slice(0, 2) : matches.slice(0, 1);
    })
    .slice(0, 9);

  const filteredPhotos =
    activeCategory === 'all'
      ? featuredAllPhotos
      : MY_WORK_PHOTOS.filter((item) => item.category === activeCategory);

  const featuredReels = MY_WORK_REELS.slice(0, 6);
  const activeLightboxPhoto =
    lightboxPhotoIndex !== null ? filteredPhotos[lightboxPhotoIndex] : null;
  const activeReel =
    activeReelIndex !== null ? featuredReels[activeReelIndex] : null;

  useEffect(() => {
    if (lightboxPhotoIndex === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxPhotoIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxPhotoIndex((i) => (i - 1 + filteredPhotos.length) % filteredPhotos.length);
      }
      if (e.key === 'ArrowRight') {
        setLightboxPhotoIndex((i) => (i + 1) % filteredPhotos.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxPhotoIndex, filteredPhotos.length]);

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-blush-ivory -mt-20 pt-20">
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-24 lg:pt-20 lg:pb-32">
          <div className="absolute -top-12 -left-20 w-96 h-96 rounded-full bg-primary-container/30 blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 -right-24 w-[30rem] h-[30rem] rounded-full bg-secondary-container/25 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6 z-10">
              <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-surface-container-high/60 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-label-sm text-label-sm tracking-widest text-on-surface-variant uppercase">
                  {BRAND.studioName} • {BRAND.artistName}
                </span>
              </div>

              <h1 className="font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface leading-[1.1] tracking-tight">
                Beauty from <br className="hidden sm:inline" />
                <span className="italic font-normal text-tertiary">Head to</span>{' '}
                <br className="hidden sm:inline" />
                Fingertips.
              </h1>

              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                Hi, I&apos;m <strong>{BRAND.artistName}</strong>. From radiant bridal makeup and sculpted
                hairstyling to bespoke hand-painted nail art, explore my portfolio of looks crafted to make
                you feel confident and unforgettable.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#my-work"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg tracking-wide hover:bg-secondary transition-all shadow-[0_8px_24px_rgba(120,85,91,0.25)] hover:scale-[1.02]"
                >
                  Explore My Work
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-warm-ivory text-on-surface font-label-lg text-label-lg tracking-wide hover:bg-surface-container-high transition-all shadow-sm"
                >
                  <span>{BRAND.instagramHandle}</span>
                  <span className="material-symbols-outlined text-[18px] text-primary group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </a>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary-container text-on-primary-container font-label-lg text-label-lg tracking-wide hover:bg-secondary-container transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>WhatsApp Me</span>
                </a>
              </div>

              {/* Feature Metric Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6">
                <div className="p-4 rounded-xl bg-warm-ivory/80 shadow-sm flex items-center gap-3">
                  <span className="material-symbols-outlined icon-filled text-primary text-[28px]">
                    brush
                  </span>
                  <div>
                    <p className="font-headline-sm text-headline-sm text-on-surface leading-none">
                      {MY_WORK_PHOTOS.length}+
                    </p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">Curated Nail &amp; Hair Looks</p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-warm-ivory/80 shadow-sm flex items-center gap-3">
                  <span className="material-symbols-outlined icon-filled text-primary text-[28px]">
                    play_circle
                  </span>
                  <div>
                    <p className="font-headline-sm text-headline-sm text-on-surface leading-none">
                      {MY_WORK_REELS.length}+
                    </p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">Process &amp; Bridal Reels</p>
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1 p-4 rounded-xl bg-warm-ivory/80 shadow-sm flex items-center gap-3">
                  <span className="material-symbols-outlined icon-filled text-primary text-[28px]">
                    verified
                  </span>
                  <div>
                    <p className="font-headline-sm text-headline-sm text-on-surface leading-none">100%</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">Handcrafted Artistry</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Visual Composition */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="relative aspect-[3/4] w-full rounded-t-[10rem] rounded-b-3xl overflow-hidden shadow-[0_20px_48px_rgba(53,39,43,0.14)] bg-surface-container-high">
                  <img
                    className="w-full h-full object-cover"
                    alt="High-fashion bridal editorial portrait with radiant luminous skin"
                    src={ASSETS.heroPortrait}
                  />
                </div>
                <div className="absolute -bottom-6 -left-2 sm:-left-8 bg-warm-ivory/95 backdrop-blur-md p-5 rounded-2xl shadow-[0_12px_32px_rgba(53,39,43,0.12)] max-w-[230px]">
                  <div className="flex items-center gap-1 text-tertiary mb-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span key={idx} className="material-symbols-outlined icon-filled text-[16px]">
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-title-md text-title-md text-on-surface leading-tight">
                    {BRAND.artistName}
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Makeup, Nails &amp; Hairstyling • {BRAND.instagramHandle}
                  </p>
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg">
                  <span className="material-symbols-outlined text-[20px]">flare</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MEET THE ARTIST SECTION */}
      <section className="w-full bg-surface-container-lowest py-20 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_16px_40px_rgba(53,39,43,0.10)] bg-surface-container">
                  <img
                    className="w-full h-full object-cover object-top"
                    alt={`Portrait of artist ${BRAND.artistName}`}
                    src={ASSETS.artistPortrait}
                  />
                </div>
                <div className="absolute -bottom-8 right-4 bg-warm-ivory px-6 py-4 rounded-2xl shadow-[0_10px_30px_rgba(53,39,43,0.08)]">
                  <span className="font-headline-md text-headline-md text-primary italic leading-none block font-normal">
                    {BRAND.artistName}
                  </span>
                  <span className="font-label-sm text-label-sm tracking-widest text-on-surface-variant uppercase mt-1 block">
                    Founder &amp; Artist • {BRAND.studioName}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6 lg:pl-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary" />
                <span className="font-label-lg text-label-lg tracking-widest text-primary uppercase">
                  Meet The Artist
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Where Passion <br />
                <span className="font-normal italic text-tertiary">Meets Intricate Artistry</span>
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                &ldquo;Hello, I am {BRAND.artistName}. Every look I create—whether radiant bridal makeup,
                fresh-floral hairstyling, or freehand nail art—is crafted to celebrate your natural elegance
                and personal style.&rdquo;
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                From metallic French tips and 3D sculpted floral extensions to custom reusable press-on sets
                and bridal updos, every detail is thoughtfully finished by hand at {BRAND.studioName}.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                <div className="p-5 rounded-2xl bg-surface-container-low text-center">
                  <span className="font-headline-md text-headline-md text-primary block">8+</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">
                    Years Artistry
                  </span>
                </div>
                <div className="p-5 rounded-2xl bg-surface-container-low text-center">
                  <span className="font-headline-md text-headline-md text-primary block">100%</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">
                    Hand-Painted Detail
                  </span>
                </div>
                <div className="p-5 rounded-2xl bg-surface-container-low text-center">
                  <span className="font-headline-md text-headline-md text-primary block">36+</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">
                    Work Reels
                  </span>
                </div>
                <div className="p-5 rounded-2xl bg-surface-container-low text-center">
                  <span className="font-headline-md text-headline-md text-primary block">Custom</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">
                    Press-On Sets
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TWO PILLARS OF ARTISTRY */}
      <section className="w-full bg-blush-ivory py-20 lg:py-28" id="beauty-services-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-12">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <span className="font-label-lg text-label-lg tracking-widest text-primary uppercase">
              Specialties
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Makeup, Hair &amp; <span className="italic font-normal text-tertiary">Nail Couture</span>
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Discover the core disciplines showcased across {BRAND.studioName} by {BRAND.artistName}.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-3xl bg-warm-ivory p-8 shadow-[0_8px_24px_rgba(53,39,43,0.06)] flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm tracking-widest text-primary uppercase">
                    Discipline 01
                  </span>
                  <span className="material-symbols-outlined text-primary text-[24px]">
                    face_retouching_natural
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Makeup &amp; Hairstyling
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Luminous skin, soft-focus glamour, and sculpted bridal buns accented with fresh flowers and
                  glossy waves.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {MAKEUP_SERVICES_LIST.map((service) => (
                    <span
                      key={service}
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low font-body-sm text-body-sm text-on-surface"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-secondary transition-colors"
                >
                  View Hair &amp; Makeup Work
                </Link>
              </div>
            </div>

            <div className="rounded-3xl bg-warm-ivory p-8 shadow-[0_8px_24px_rgba(53,39,43,0.06)] flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm tracking-widest text-primary uppercase">
                    Discipline 02
                  </span>
                  <span className="material-symbols-outlined text-primary text-[24px]">auto_awesome</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  {BRAND.studioName} Nail Studio
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  French chrome tips, 3D sculpted textures, hand-painted miniature art, and custom press-on
                  nail sets.
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-surface-container">
                    <img
                      alt="Blush almond nails with gold chrome French tips"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      src="https://res.cloudinary.com/djthffm21/image/upload/v1796374647/IMG-20261128-WA0200.jpg"
                    />
                  </div>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-surface-container">
                    <img
                      alt="Pink 3D sculpted shell nails"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      src="https://res.cloudinary.com/djthffm21/image/upload/v1796374640/IMG-20261128-WA0193.jpg"
                    />
                  </div>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-surface-container">
                    <img
                      alt="Sage cat-eye and lotus press-on nails"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      src="https://res.cloudinary.com/djthffm21/image/upload/v1796374639/IMG-20261128-WA0192.jpg"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {NAIL_SERVICES_LIST.map((service) => (
                    <span
                      key={service}
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low font-body-sm text-body-sm text-on-surface"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-2">
                <a
                  href="#my-work"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-secondary transition-colors"
                >
                  Explore Nail Gallery
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3B. SIGNATURE CRAFTSMANSHIP PILLARS (NO PRICES) */}
      <section className="w-full bg-surface-container-low py-20 lg:py-28" id="services-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="font-label-lg text-label-lg tracking-widest text-primary uppercase">
                Signature Craft
              </span>
              <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Artistry Highlights, <br />
                <span className="font-normal italic text-tertiary">Designed Exclusively for You</span>
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Every look is customized to complement your outfit, jewelry, and occasion—never rushed, always
              detail-driven.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_SIGNATURE_PILLARS.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col rounded-3xl bg-warm-ivory p-5 shadow-[0_8px_24px_rgba(53,39,43,0.04)] hover:shadow-[0_16px_36px_rgba(53,39,43,0.10)] transition-all"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-surface-container">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={item.alt}
                    src={item.image}
                  />
                </div>
                <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider mb-1">
                  {item.badge}
                </span>
                <h3 className="font-title-lg text-title-lg text-on-surface mb-2">{item.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex-grow mb-6">
                  {item.description}
                </p>
                <Link
                  to="/portfolio"
                  className="w-full py-2.5 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg text-center hover:bg-primary hover:text-on-primary transition-colors"
                >
                  See Examples
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MY WORK SECTION (CATEGORIZED CLOUDINARY GALLERY + FEATURED REELS) */}
      <section className="w-full bg-surface py-20 lg:py-28" id="my-work">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <span className="font-label-lg text-label-lg tracking-widest text-primary uppercase">
              My Work • {BRAND.studioName}
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Curated Nail Art, <span className="italic font-normal text-tertiary">Hair &amp; Creations</span>
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Browse real creations by {BRAND.artistName} across French &amp; Chrome tips, 3D sculpted sets,
              hand-painted miniatures, press-ons, and bridal hairstyling.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {WORK_CATEGORIES.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-5 py-2 rounded-full font-label-lg text-label-lg transition-all ${
                    active
                      ? 'bg-primary-container text-on-primary-container shadow-sm'
                      : 'bg-warm-ivory text-muted-mauve hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxPhotoIndex(idx)}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-surface-container text-left cursor-pointer"
              >
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  alt={item.title}
                  src={item.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/85 via-on-surface/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-6">
                  <div className="flex justify-between items-start">
                    <span className="px-3 py-1 rounded-full bg-warm-ivory/85 text-on-surface font-label-sm text-label-sm">
                      {item.categoryLabel}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-warm-ivory/90 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-lg">open_in_full</span>
                    </span>
                  </div>
                  <div>
                    <p className="font-title-lg text-title-lg text-on-primary">{item.title}</p>
                    <p className="font-body-sm text-body-sm text-tertiary-container">{item.subtitle}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Featured Video Reels Strip */}
          <div className="pt-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-label-sm text-label-sm tracking-widest text-primary uppercase">
                  Motion &amp; Process
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface mt-1">
                  Latest Studio Reels
                </h3>
              </div>
              <Link
                to="/portfolio#reels"
                className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-secondary transition-colors"
              >
                <span>Watch All {MY_WORK_REELS.length} Reels</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {featuredReels.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReelIndex(idx)}
                  className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-surface-container text-left shadow-sm hover:shadow-lg transition-all"
                >
                  <img
                    src={reel.poster}
                    alt={reel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent flex flex-col justify-between p-3">
                    <span className="self-end w-9 h-9 rounded-full bg-warm-ivory/90 text-primary flex items-center justify-center shadow">
                      <span className="material-symbols-outlined icon-filled text-[20px]">play_arrow</span>
                    </span>
                    <div>
                      <span className="font-label-sm text-[10px] uppercase tracking-wider text-tertiary-container block">
                        {reel.categoryLabel}
                      </span>
                      <p className="font-body-sm text-xs text-warm-ivory font-medium line-clamp-2">
                        {reel.title}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="text-center pt-4">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-secondary transition-all shadow-[0_6px_20px_rgba(120,85,91,0.2)]"
            >
              <span>Explore Full My Work Gallery ({MY_WORK_PHOTOS.length} Photos &amp; {MY_WORK_REELS.length} Reels)</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. BEFORE & AFTER TRANSFORMATIONS */}
      <section className="w-full bg-surface-container-lowest py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 flex flex-col gap-12">
          <div className="text-center flex flex-col gap-3">
            <span className="font-label-lg text-label-lg tracking-widest text-primary uppercase">
              True Artistry
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              The Beauty of <span className="italic font-normal text-tertiary">Transformation</span>
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">
              Drag the interactive slider to view the seamless blend of corrective skin mastery and delicate
              enhancement.
            </p>
          </div>

          <BeforeAfterSlider
            afterImage={ASSETS.baAfterHome}
            beforeImage={ASSETS.baBeforeHome}
            afterLabel="AFTER • Signature Glow"
            beforeLabel="BEFORE • Natural"
          />

          <p className="text-center font-label-sm text-label-sm text-on-surface-variant flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[16px] text-primary">touch_app</span>
            Slide horizontally with finger or cursor to compare
          </p>
        </div>
      </section>

      {/* 6. TESTIMONIALS (LOVE NOTES) */}
      <section className="w-full bg-surface-container-high/40 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-14">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <span className="font-label-lg text-label-lg tracking-widest text-primary uppercase">
              Client Stories
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Love Notes <span className="italic font-normal text-tertiary">From My Clients</span>
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Kind words from brides, custom press-on collectors, and {BRAND.instagramHandle} clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  '"Kiran sculpted the prettiest 3D shell nails I have ever worn. Every detail looked like fine jewelry and lasted weeks!"',
                name: 'Ananya P.',
                role: '3D Nail Art • Mumbai',
                initials: 'AP',
              },
              {
                quote:
                  '"The blush almond nails with gold chrome French tips from @color.popnails were pure perfection for my engagement."',
                name: 'Chloe T.',
                role: 'Chrome French Tips',
                initials: 'CT',
              },
              {
                quote:
                  '"My bridal bun, fresh flowers, and matching nail set were calm, cohesive, and lasted effortlessly through the night."',
                name: 'Sneha S.',
                role: 'Bridal Hair & Nails',
                initials: 'SS',
              },
            ].map((item) => (
              <div
                key={item.name}
                className="flex flex-col rounded-3xl bg-warm-ivory p-8 shadow-sm justify-between gap-6"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-1 text-primary">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span key={idx} className="material-symbols-outlined icon-filled text-[18px]">
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-headline-sm text-headline-sm italic text-on-surface leading-snug font-normal">
                    {item.quote}
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-surface-container">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-title-md shrink-0">
                    {item.initials}
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">{item.name}</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INSTAGRAM FEED & DIRECT CONNECT */}
      <section className="w-full bg-surface-container-lowest py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div>
              <span className="font-label-lg text-label-lg tracking-widest text-primary uppercase">
                Stay Connected
              </span>
              <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-1">
                {BRAND.instagramHandle} <span className="italic font-normal text-tertiary">on Instagram</span>
              </h2>
            </div>
            <a
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-sm hover:bg-secondary transition-colors"
              href={BRAND.instagramUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>Follow {BRAND.instagramHandle}</span>
              <span className="material-symbols-outlined text-[18px]">photo_camera</span>
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {INSTAGRAM_FEED.map((post, idx) => (
              <a
                key={idx}
                href={BRAND.instagramUrl}
                rel="noopener noreferrer"
                target="_blank"
                className="aspect-square rounded-2xl overflow-hidden group relative bg-surface-container block"
              >
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt={post.alt}
                  src={post.image}
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-on-primary">
                  <span className="material-symbols-outlined">favorite</span>
                </div>
              </a>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors flex items-start gap-4"
            >
              <span className="material-symbols-outlined text-primary text-[28px]">chat</span>
              <div>
                <h4 className="font-title-md text-title-md text-on-surface">WhatsApp Direct</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {BRAND.whatsappNumber}
                  <br />
                  Message {BRAND.artistName} directly
                </p>
              </div>
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors flex items-start gap-4"
            >
              <span className="material-symbols-outlined text-primary text-[28px]">photo_camera</span>
              <div>
                <h4 className="font-title-md text-title-md text-on-surface">Instagram Journal</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {BRAND.instagramHandle}
                  <br />
                  Daily nail &amp; hair creations
                </p>
              </div>
            </a>
            <Link
              to="/contact"
              className="p-6 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors flex items-start gap-4"
            >
              <span className="material-symbols-outlined text-primary text-[28px]">mail</span>
              <div>
                <h4 className="font-title-md text-title-md text-on-surface">Collaborations &amp; Inquiries</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {BRAND.location}
                  <br />
                  Send a direct message →
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Photo Lightbox Modal */}
      {activeLightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/85 backdrop-blur-xl p-4 lg:p-8 animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxPhotoIndex(null);
          }}
        >
          <div className="relative w-full max-w-4xl bg-warm-ivory rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            <div className="h-16 px-6 flex items-center justify-between border-b border-surface-container-highest">
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm shrink-0">
                  {activeLightboxPhoto.categoryLabel}
                </span>
                <h4 className="font-headline-sm text-headline-sm text-on-surface truncate">
                  {activeLightboxPhoto.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhotoIndex(null)}
                className="w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 bg-surface-dim relative flex items-center justify-center p-4 min-h-[340px]">
                <img
                  src={activeLightboxPhoto.image}
                  alt={activeLightboxPhoto.title}
                  className="max-h-[65vh] w-auto rounded-2xl object-contain"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxPhotoIndex((i) => (i - 1 + filteredPhotos.length) % filteredPhotos.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-warm-ivory/85 flex items-center justify-center shadow"
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxPhotoIndex((i) => (i + 1) % filteredPhotos.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-warm-ivory/85 flex items-center justify-center shadow"
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
              <div className="md:col-span-5 p-6 flex flex-col justify-between gap-6">
                <div>
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary">
                    {BRAND.studioName} • {BRAND.artistName}
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-surface mt-1">
                    {activeLightboxPhoto.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-muted-mauve mt-1">
                    {activeLightboxPhoto.subtitle}
                  </p>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-4">
                    {activeLightboxPhoto.technique}
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <a
                    href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                      `Hi Kiran! I loved your "${activeLightboxPhoto.title}" look on ${BRAND.studioName}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg text-center hover:bg-secondary transition-colors"
                  >
                    Ask About This Look on WhatsApp
                  </a>
                  <Link
                    to="/portfolio"
                    onClick={() => setLightboxPhotoIndex(null)}
                    className="w-full py-2.5 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg text-center hover:bg-surface-container-high transition-colors"
                  >
                    View Full Gallery
                  </Link>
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
          setActiveReelIndex((i) => (i - 1 + featuredReels.length) % featuredReels.length)
        }
        onNext={() => setActiveReelIndex((i) => (i + 1) % featuredReels.length)}
      />
    </div>
  );
}
