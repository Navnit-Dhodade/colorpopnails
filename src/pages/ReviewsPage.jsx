import { useState } from 'react';
import { Link } from 'react-router-dom';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { ASSETS, BRAND, CLIENT_REVIEWS } from '../data/studioData';

const REVIEW_FILTERS = [
  { id: 'all', label: 'All Reviews' },
  { id: '3d-nails', label: '3D & Cat-Eye Art' },
  { id: 'french-nails', label: 'French & Chrome' },
  { id: 'press-ons', label: 'Custom Press-Ons' },
  { id: 'hand-painted', label: 'Hand-Painted Art' },
  { id: 'hairstyling', label: 'Bridal Hair' },
  { id: 'bridal', label: 'Bridal Makeup & Hair' },
];

export default function ReviewsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleReviews =
    activeFilter === 'all'
      ? CLIENT_REVIEWS
      : CLIENT_REVIEWS.filter((r) => r.category === activeFilter);

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Header */}
      <section className="relative w-full pt-12 pb-16 lg:pt-20 lg:pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-container/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-tertiary-container/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-low text-primary font-label-sm text-label-sm uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
              {BRAND.studioName} • {BRAND.artistName}
            </span>
            <h1 className="font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface mb-6">
              Love Notes From <span className="italic text-tertiary font-normal">Happy Clients</span>
              <span className="block text-headline-md font-normal mt-1 text-on-surface-variant">
                Makeup, Bridal Hair &amp; Custom Nail Art
              </span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-12">
              Kind words from brides, custom press-on collectors, and {BRAND.instagramHandle} clients.
            </p>

            <div className="w-full max-w-4xl bg-warm-ivory rounded-2xl p-6 lg:p-8 shadow-[0_12px_40px_rgba(53,39,43,0.06)] grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex items-center gap-1.5 text-tertiary mb-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span key={idx} className="material-symbols-outlined icon-filled text-[18px]">
                      star
                    </span>
                  ))}
                </div>
                <span className="font-headline-sm text-headline-sm text-on-surface">5.0 ★ Client Love</span>
                <span className="font-label-sm text-label-sm text-muted-mauve uppercase tracking-wider mt-0.5">
                  {BRAND.studioName}
                </span>
              </div>
              <div className="flex flex-col items-center text-center">
                <span className="font-headline-sm text-headline-sm text-on-surface">100%</span>
                <span className="font-label-sm text-label-sm text-muted-mauve uppercase tracking-wider mt-1">
                  Hand-Painted &amp; Custom
                </span>
              </div>
              <div className="flex flex-col items-center md:items-end text-center md:text-right">
                <span className="font-headline-sm text-headline-sm text-on-surface">
                  {BRAND.instagramHandle}
                </span>
                <span className="font-label-sm text-label-sm text-muted-mauve uppercase tracking-wider mt-1">
                  Community &amp; Portfolio
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category Filter & Testimonials Grid */}
      <section className="w-full py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {REVIEW_FILTERS.map((f) => {
              const active = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-5 py-2.5 rounded-full font-label-lg text-label-lg transition-all ${
                    active
                      ? 'bg-primary-container text-on-primary-fixed shadow-sm'
                      : 'bg-warm-ivory text-muted-mauve hover:text-on-surface'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="bg-warm-ivory rounded-2xl p-8 shadow-[0_8px_30px_rgba(53,39,43,0.05)] hover:shadow-[0_16px_40px_rgba(53,39,43,0.09)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-surface-container-low text-primary font-label-sm text-label-sm uppercase tracking-wider">
                      {review.categoryLabel}
                    </span>
                    <div className="flex items-center gap-0.5 text-tertiary">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className="material-symbols-outlined icon-filled text-[16px]">
                          star
                        </span>
                      ))}
                    </div>
                  </div>

                  {review.image && (
                    <div className="w-full h-64 rounded-xl overflow-hidden mb-5">
                      <img
                        src={review.image}
                        alt={review.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <p className="font-body-md text-body-md text-on-surface leading-relaxed mb-6 italic">
                    {review.quote}
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-4 bg-surface-container-low/40 -mx-8 -mb-8 px-8 py-5 rounded-b-2xl">
                  {review.avatar ? (
                    <img
                      className="w-12 h-12 rounded-full object-cover shrink-0"
                      alt={review.name}
                      src={review.avatar}
                    />
                  ) : (
                    <div
                      className={`w-12 h-12 rounded-full ${review.badgeBg} flex items-center justify-center font-title-md shrink-0`}
                    >
                      {review.initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-title-md text-title-md text-on-surface truncate">{review.name}</p>
                    <p className="font-body-sm text-body-sm text-muted-mauve truncate">{review.meta}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Before & After Spotlight */}
      <section className="w-full py-12 lg:py-20 bg-surface-container-low/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex flex-col">
              <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-3">
                THE TOTAL TRANSFORMATION
              </span>
              <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-6">
                Luminous Skin &amp; <span className="italic text-tertiary">Couture Nails</span>
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                {BRAND.artistName} crafts a cohesive beauty experience—pairing breathable skin artistry with
                coordinated bridal hairstyling and bespoke nail art.
              </p>
              <p className="font-label-sm text-label-sm text-muted-mauve">
                Drag the slider to compare bare skin prep with finished artistry.
              </p>
            </div>

            <div className="lg:col-span-7">
              <BeforeAfterSlider
                afterImage={ASSETS.baAfterReviews}
                beforeImage={ASSETS.baBeforeReviews}
                afterLabel="After"
                beforeLabel="Before"
                aspectClass="aspect-[4/3]"
                handleIcon="compare_arrows"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Closing CTA */}
      <section className="w-full py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="relative rounded-3xl bg-surface-container p-10 sm:p-14 lg:p-20 text-center overflow-hidden shadow-[0_20px_50px_rgba(53,39,43,0.06)]">
            <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
              <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-4">
                {BRAND.studioName} • {BRAND.artistName}
              </span>
              <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-5">
                Explore the Full <span className="italic text-tertiary">My Work</span> Gallery
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-10">
                Browse nail art photos, hairstyling reels, or connect directly on WhatsApp.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-secondary transition-all shadow-[0_8px_24px_rgba(120,85,91,0.25)]"
                >
                  Explore My Work
                </Link>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-warm-ivory text-on-surface font-label-lg text-label-lg hover:bg-primary-container/40 transition-all"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
