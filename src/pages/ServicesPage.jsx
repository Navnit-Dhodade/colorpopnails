import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ARTISTRY_OFFERINGS, BRAND } from '../data/studioData';

const SERVICE_FILTERS = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'bridal', label: 'Bridal Makeup & Hair' },
  { id: 'nails', label: 'Nail Art & Press-Ons' },
  { id: 'glam', label: 'Party & Editorial' },
];

const FAQS = [
  {
    q: 'What types of nail art does colorpopnails specialize in?',
    a: 'Kiran Sawant specializes in French & Chrome tips, 3D sculpted floral and shell art, hand-painted miniature illustrations (botanicals, portraits, festive motifs), velvet cat-eye sets, blooming gel, and custom reusable press-on nail boxes.',
  },
  {
    q: 'Can I request a custom-designed press-on nail set matched to my outfit?',
    a: 'Yes! Share your outfit colors, jewelry details, or inspiration photos with Kiran on WhatsApp (+91 9892646078) or Instagram @color.popnails, and each press-on set is custom-sized and hand-painted for you.',
  },
  {
    q: 'Do you also style bridal hair and makeup together?',
    a: 'Yes, Kiran offers coordinated bridal makeup, occasion glam, and hairstyling—including classic chignons, braided crowns, fresh jasmine Gajra buns, and bouncy salon blowouts.',
  },
  {
    q: 'How can I discuss an upcoming event or collaboration?',
    a: 'You can reach Kiran directly via WhatsApp at +91 9892646078 or DM @color.popnails on Instagram with your event date and preferred look from the My Work gallery.',
  },
];

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);

  const visibleOfferings =
    activeFilter === 'all'
      ? ARTISTRY_OFFERINGS
      : ARTISTRY_OFFERINGS.filter((item) => item.category === activeFilter);

  return (
    <div className="flex flex-col w-full">
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[720px] rounded-full bg-gradient-to-b from-primary-container/30 via-tertiary-container/15 to-transparent blur-3xl pointer-events-none -z-10" />

        {/* 1. Editorial Page Header */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-16 lg:pb-24">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-high text-tertiary font-label-sm text-label-sm tracking-widest uppercase shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
              {BRAND.studioName} • {BRAND.artistName}
            </div>
            <h1 className="mt-6 font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface leading-tight">
              Bespoke Craftsmanship in{' '}
              <span className="italic font-normal text-tertiary">Makeup, Hair &amp; Nails</span>
            </h1>
            <p className="mt-6 font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Every look is an intimate study in color, texture, and personal expression—crafted by{' '}
              {BRAND.artistName} with skin-loving formulas and meticulous hand-painted detail.
            </p>

            <div className="mt-10 flex flex-wrap justify-center items-center gap-2 sm:gap-3" role="tablist">
              {SERVICE_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-5 py-2 rounded-full font-label-lg text-label-lg transition-all ${
                      isActive
                        ? 'shadow-sm bg-primary-container text-on-primary-container'
                        : 'bg-warm-ivory text-muted-mauve hover:text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Artistry Offerings (No Pricing) */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {visibleOfferings.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl bg-warm-ivory p-7 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_4px_28px_rgba(53,39,43,0.06)] relative overflow-hidden"
              >
                {item.badge && (
                  <div className="absolute top-0 right-0 bg-primary text-on-primary font-label-sm text-label-sm px-4 py-1 rounded-bl-xl tracking-wider uppercase">
                    {item.badge}
                  </div>
                )}
                <div>
                  <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary mb-6">
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-3">
                    {item.description}
                  </p>
                  <ul className="space-y-3 pt-6">
                    {item.highlights.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 font-body-sm text-body-sm text-on-surface">
                        <span className="material-symbols-outlined text-tertiary text-base mt-0.5 shrink-0">
                          check_circle
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 pt-4">
                  <Link
                    to="/portfolio"
                    className="w-full inline-flex items-center justify-center py-3 px-5 rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-primary hover:text-on-primary transition-all"
                  >
                    View Related Work
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Visual Showcase Trio */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-label-sm text-label-sm text-tertiary uppercase tracking-wider block">
              {BRAND.studioName} Craft Showcase
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-1">
              From Studio Nail Art to Bridal Hair
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                img: 'https://res.cloudinary.com/djthffm21/image/upload/v1796374647/IMG-20261128-WA0200.jpg',
                tag: 'French & Chrome',
                desc: 'Blush almond nails with sleek metallic gold chrome French tips.',
              },
              {
                img: 'https://res.cloudinary.com/djthffm21/image/upload/v1796374623/IMG-20261128-WA0152.jpg',
                tag: '3D & Cat-Eye',
                desc: 'Velvet mauve cat-eye press-on box with 3D sculpted bands and crystals.',
              },
              {
                img: 'https://res.cloudinary.com/djthffm21/image/upload/v1796374649/motion_photo_5462219688816982523.jpg',
                tag: 'Hairstyling',
                desc: 'Glossy highlighted salon waves and sculpted bridal floral buns.',
              },
            ].map((card) => (
              <Link
                key={card.tag}
                to="/portfolio"
                className="rounded-xl overflow-hidden bg-warm-ivory shadow-[0_4px_20px_rgba(53,39,43,0.04)] group block"
              >
                <img
                  src={card.img}
                  alt={card.tag}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-5">
                  <span className="font-label-sm text-label-sm text-tertiary uppercase tracking-wider">
                    {card.tag}
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{card.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. The Studio Process */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
          <div className="rounded-2xl bg-surface-container-low p-8 lg:p-14">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="font-label-sm text-label-sm text-tertiary uppercase tracking-wider block">
                Our Craft Protocol
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">
                The {BRAND.studioName} Experience
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                Every creation follows a calm, detail-oriented 4-step studio process.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  num: '01',
                  title: 'Personal Consultation',
                  desc: 'Understanding your outfit colors, jewelry, skin tone, and nail silhouette preferences.',
                  icon: 'palette',
                  tag: 'Tailored Vision',
                },
                {
                  num: '02',
                  title: 'Skin & Nail Prep',
                  desc: 'Gentle cuticle care, nail strengthening, and hydrating skin prep for lasting comfort.',
                  icon: 'spa',
                  tag: 'Gentle Care',
                },
                {
                  num: '03',
                  title: 'Handcrafted Detailing',
                  desc: 'Freehand nail illustrations, 3D gel sculpting, or luminous layered complexion artistry.',
                  icon: 'brush',
                  tag: 'Zero Shortcuts',
                },
                {
                  num: '04',
                  title: 'Camera-Ready Finish',
                  desc: 'Balanced glow and high-gloss seal engineered to shine in daylight and flash photography.',
                  icon: 'camera_enhance',
                  tag: 'Lasting Finish',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="p-6 rounded-xl bg-warm-ivory shadow-[0_2px_16px_rgba(53,39,43,0.04)] flex flex-col justify-between"
                >
                  <div>
                    <span className="font-headline-sm text-headline-sm text-tertiary-fixed-dim block mb-3">
                      {step.num}
                    </span>
                    <h3 className="font-title-md text-title-md text-on-surface font-semibold mb-2">
                      {step.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{step.desc}</p>
                  </div>
                  <div className="mt-6 pt-4 flex items-center gap-1.5 text-tertiary font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-sm">{step.icon}</span>
                    <span>{step.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. FAQ Accordion */}
        <section className="max-w-4xl mx-auto px-6 lg:px-12 pb-24">
          <div className="text-center mb-12">
            <span className="font-label-sm text-label-sm text-tertiary uppercase tracking-wider block">
              Questions &amp; Craft
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl bg-warm-ivory overflow-hidden transition-all shadow-[0_2px_12px_rgba(53,39,43,0.03)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-title-lg text-title-lg text-on-surface hover:text-primary transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`material-symbols-outlined text-muted-mauve transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-on-surface-variant font-body-md text-body-md animate-fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Connect CTA */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
          <div className="relative rounded-3xl overflow-hidden bg-surface-container p-8 sm:p-14 lg:p-20 text-center shadow-[0_12px_48px_rgba(120,85,91,0.08)]">
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <span className="px-4 py-1.5 rounded-full bg-warm-ivory text-tertiary font-label-sm text-label-sm tracking-widest uppercase shadow-sm">
                {BRAND.studioName} • {BRAND.artistName}
              </span>
              <h2 className="mt-6 font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface leading-tight">
                Have an Occasion or{' '}
                <span className="italic font-normal text-primary">Custom Nail Idea?</span>
              </h2>
              <p className="mt-4 font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                Explore the full My Work portfolio or reach out directly on WhatsApp or Instagram{' '}
                {BRAND.instagramHandle}.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                <Link
                  to="/portfolio"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-secondary transition-all shadow-[0_6px_20px_rgba(120,85,91,0.25)]"
                >
                  Explore My Work
                </Link>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-warm-ivory text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-all shadow-sm"
                >
                  <span className="material-symbols-outlined mr-2 text-lg">chat</span>
                  WhatsApp ({BRAND.whatsappNumber})
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
