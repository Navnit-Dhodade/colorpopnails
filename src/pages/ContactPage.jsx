import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/studioData';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="flex flex-col w-full">
      <section className="relative w-full pt-12 pb-20 overflow-hidden">
        <div className="absolute -top-24 right-0 w-96 h-96 bg-primary-container/30 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-high text-tertiary font-label-sm text-label-sm uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
              Connect with {BRAND.artistName}
            </span>
            <h1 className="font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface mb-4">
              Let&apos;s Create Something <span className="italic font-normal text-tertiary">Beautiful</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Reach out directly to {BRAND.artistName} ({BRAND.studioName}) on WhatsApp or Instagram{' '}
              {BRAND.instagramHandle} for custom nail sets, bridal makeup, or hairstyling inquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-8 rounded-2xl bg-warm-ivory shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 rounded-full bg-primary-container/50 flex items-center justify-center text-primary mb-4">
                <span className="material-symbols-outlined">chat</span>
              </div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">WhatsApp Studio</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                Instant replies for custom nail designs, bridal makeup &amp; hairstyling.
              </p>
              <span className="font-label-sm text-label-sm text-primary mt-4 uppercase tracking-wider group-hover:underline">
                {BRAND.whatsappNumber} →
              </span>
            </a>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-8 rounded-2xl bg-warm-ivory shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 rounded-full bg-secondary-container/50 flex items-center justify-center text-secondary mb-4">
                <span className="material-symbols-outlined">photo_camera</span>
              </div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Instagram</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                Daily nail reels, custom press-on boxes, and bridal hair reveals.
              </p>
              <span className="font-label-sm text-label-sm text-secondary mt-4 uppercase tracking-wider group-hover:underline">
                {BRAND.instagramHandle} →
              </span>
            </a>

            <Link
              to="/portfolio"
              className="p-8 rounded-2xl bg-warm-ivory shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 rounded-full bg-tertiary-container/50 flex items-center justify-center text-tertiary mb-4">
                <span className="material-symbols-outlined">photo_library</span>
              </div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">My Work Archive</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                Browse categorized nail art, French tips, 3D sets &amp; hairstyling reels.
              </p>
              <span className="font-label-sm text-label-sm text-tertiary mt-4 uppercase tracking-wider group-hover:underline">
                View Portfolio →
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="p-8 rounded-2xl bg-surface-container-low flex flex-col gap-5">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary">
                  Artist Profile
                </span>
                <div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">{BRAND.studioName}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {BRAND.artistName} — Freelance Makeup, Nail &amp; Hair Artist
                  </p>
                </div>
                <div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">WhatsApp</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {BRAND.whatsappNumber}
                  </p>
                </div>
                <div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">Instagram</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {BRAND.instagramHandle}
                  </p>
                </div>
                <div className="pt-2">
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-secondary transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">chat</span>
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-warm-ivory p-8 sm:p-10 rounded-3xl shadow-md">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-2">
                Send a Quick Note
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">
                Share your occasion, custom nail art idea, or collaboration request below.
              </p>

              <form
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-sm text-label-sm text-on-surface">Your Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="Ananya Sharma"
                    className="px-4 py-3 rounded-lg bg-surface text-on-surface outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-sm text-label-sm text-on-surface">Phone / WhatsApp *</label>
                  <input
                    required
                    type="tel"
                    placeholder="+91 98000 00000"
                    className="px-4 py-3 rounded-lg bg-surface text-on-surface outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="font-label-sm text-label-sm text-on-surface">Interest Area</label>
                  <select className="px-4 py-3 rounded-lg bg-surface text-on-surface outline-none focus:ring-2 focus:ring-primary/40">
                    <option>Custom Nail Art / Press-On Set</option>
                    <option>Bridal Makeup &amp; Hairstyling</option>
                    <option>Party / Engagement Glam</option>
                    <option>Editorial / Collaboration</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="font-label-sm text-label-sm text-on-surface">Message *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Share your inspiration, preferred colors, or event details..."
                    className="px-4 py-3 rounded-lg bg-surface text-on-surface outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                  />
                </div>
                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-secondary transition-all shadow-md"
                  >
                    Send Message
                  </button>
                </div>
              </form>

              {sent && (
                <div className="mt-5 p-4 rounded-xl bg-secondary-container text-on-secondary-container text-center font-body-sm text-body-sm animate-fade-in">
                  ✨ Thank you! For the fastest response, you can also reach {BRAND.artistName} directly on
                  WhatsApp at {BRAND.whatsappNumber}.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
