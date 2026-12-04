import { Link } from 'react-router-dom';
import { ASSETS, BRAND } from '../data/studioData';

const CHAPTERS = [
  {
    year: 'Foundation',
    location: 'Fine Arts & Cosmetics',
    colorClass: 'text-primary',
    dotClass: 'bg-primary',
    hoverClass: 'group-hover:bg-primary',
    title: 'Mastering Color Theory & Skin Harmony',
    description:
      'Started with a deep passion for fine-art brushwork, undertone balancing, and radiant, breathable skin finishes that photograph effortlessly without feeling heavy.',
  },
  {
    year: 'Nail Artistry',
    location: 'Gel, 3D & Freehand',
    colorClass: 'text-secondary',
    dotClass: 'bg-secondary',
    hoverClass: 'group-hover:bg-secondary',
    title: 'Launch of colorpopnails (@color.popnails)',
    description:
      'Built colorpopnails around miniature freehand nail illustration, 3D sculpted textures, blooming gel florals, metallic chrome French tips, and custom reusable press-on nail boxes.',
  },
  {
    year: 'Bridal & Hair',
    location: 'Ceremonies & Celebrations',
    colorClass: 'text-tertiary',
    dotClass: 'bg-tertiary',
    hoverClass: 'group-hover:bg-tertiary',
    title: 'Bridal Makeup & Floral Hair Styling',
    description:
      'Expanded into complete bridal & occasion styling—pairing luminous tear-proof makeup with sculpted chignons, jasmine Gajra buns, fresh red-rose updos, and glossy waves.',
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      <section className="relative w-full pt-12 pb-24 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-tertiary-container/30 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-24 w-80 h-80 rounded-full bg-primary-container/20 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-space-sm mb-6">
            <span className="w-8 h-px bg-secondary" />
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
              {BRAND.studioName} Founder • Makeup, Nail &amp; Hair Artist
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-end mb-16">
            <div className="lg:col-span-8">
              <h1 className="font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface tracking-tight leading-tight">
                {BRAND.artistName}: <span className="italic font-normal text-tertiary">Creating Beauty,</span>{' '}
                One Detail at a Time.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pl-6">
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Passionate freelance makeup, hair, and nail artist behind{' '}
                <strong>{BRAND.studioName}</strong> ({BRAND.instagramHandle})—blending radiant skin artistry
                with intricate hand-painted nail designs.
              </p>
            </div>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20">
            <div className="lg:col-span-8 relative">
              <div className="relative w-full h-[520px] rounded-xl overflow-hidden shadow-xl bg-surface-container">
                <img
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  alt={`Editorial portrait of ${BRAND.artistName}`}
                  src={ASSETS.aboutHeroPortrait}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-warm-ivory">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider backdrop-blur-md bg-inverse-surface/40 px-3 py-1.5 rounded-full">
                    {BRAND.studioName} • {BRAND.artistName}
                  </span>
                  <span className="font-label-sm text-label-sm opacity-90">{BRAND.instagramHandle}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 lg:-ml-12 z-10 flex flex-col justify-center">
              <div className="bg-warm-ivory/95 backdrop-blur-md p-8 lg:p-10 rounded-xl shadow-xl flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="material-symbols-outlined text-secondary text-3xl">format_quote</span>
                  <span className="font-label-sm text-label-sm text-muted-mauve uppercase tracking-widest">
                    Artist Creed
                  </span>
                </div>
                <p className="font-headline-sm text-headline-sm text-on-surface italic leading-snug">
                  “Beauty is an uninterrupted story from glowing skin and soft waves to sculpted fingertips.
                  Every tiny detail should celebrate your individuality.”
                </p>
                <div className="flex items-center gap-space-sm pt-2">
                  <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center font-headline-sm text-tertiary">
                    K
                  </div>
                  <div className="flex flex-col">
                    <span className="font-title-md text-title-md text-on-surface font-semibold">
                      {BRAND.artistName}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {BRAND.studioName} • {BRAND.instagramHandle}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-surface-container-low p-8 rounded-xl shadow-sm">
            {[
              { value: '8+', color: 'text-primary', label: 'Years Experience', desc: 'Makeup, hairstyling & nail artistry' },
              { value: '100%', color: 'text-secondary', label: 'Handcrafted', desc: 'Freehand nail illustrations & 3D sculpting' },
              { value: 'Custom', color: 'text-tertiary', label: 'Press-On Sets', desc: 'Tailored to your outfit & sizing' },
              { value: 'Bridal', color: 'text-primary', label: '& Occasion Hair', desc: 'Gajra buns, braids & glossy blowouts' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 p-4">
                <span className={`font-display-lg text-display-lg ${stat.color} tracking-tight font-medium`}>
                  {stat.value}
                </span>
                <span className="font-title-md text-title-md text-on-surface font-semibold">{stat.label}</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">{stat.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="w-full py-20 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-16">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold block mb-3">
              Creative Philosophy
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Every Face is a Canvas, Every Nail a Miniature Sculpture
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-6 text-on-surface-variant font-body-lg text-body-lg leading-relaxed">
              <p className="first-letter:text-5xl first-letter:font-headline-md first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:leading-none">
                Whether it&apos;s an intimate bridal morning, a festive celebration, or a custom set of
                hand-painted press-on nails, I believe every detail deserves patience, artistry, and care.
              </p>
              <p>
                At {BRAND.studioName}, no two looks are ever copy-pasted. Each foundation blend is matched
                to your natural undertone, and every nail design—from fine botanical vines and playful
                characters to 3D shells and metallic French tips—is painted by hand.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="bg-warm-ivory p-8 rounded-xl shadow-sm flex flex-col gap-4">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
                  The {BRAND.studioName} Touch
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Skin-Like Finish &amp; Lasting Nail Craft
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Using lightweight, skin-nourishing cosmetics and durable soft gels, I design looks that
                  feel effortless in person and glow in natural daylight as well as evening flash.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="w-full py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold block mb-2">
                Creative Journey
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Craftsmanship Across Makeup, Nails &amp; Hair
              </h2>
            </div>
          </div>

          <div className="relative pl-6 lg:pl-12 flex flex-col gap-12">
            <div className="absolute left-0 lg:left-4 top-4 bottom-4 w-px bg-surface-dim" />
            {CHAPTERS.map((chapter) => (
              <div key={chapter.year} className="relative group">
                <div
                  className={`absolute -left-[30px] lg:-left-[22px] top-1.5 w-4 h-4 rounded-full bg-surface-container-highest ${chapter.hoverClass} transition-colors flex items-center justify-center`}
                >
                  <div className={`w-2 h-2 rounded-full ${chapter.dotClass}`} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-8 items-baseline">
                  <div className="md:col-span-3">
                    <span className={`font-headline-md text-headline-md ${chapter.colorClass} font-medium`}>
                      {chapter.year}
                    </span>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-muted-mauve block">
                      {chapter.location}
                    </span>
                  </div>
                  <div className="md:col-span-9 bg-warm-ivory p-6 lg:p-8 rounded-xl shadow-sm">
                    <h4 className="font-title-lg text-title-lg text-on-surface mb-2 font-medium">
                      {chapter.title}
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      {chapter.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights from My Work */}
      <section className="w-full py-20 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold block mb-2">
                Featured Highlights
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Signature Creations by {BRAND.artistName}
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="font-label-lg text-label-lg text-primary hover:text-secondary inline-flex items-center gap-2 group transition-colors"
            >
              Explore Complete My Work Gallery
              <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: 'https://res.cloudinary.com/djthffm21/image/upload/v1796374640/IMG-20261128-WA0193.jpg',
                alt: '3D Sculpted Shell Nail Art',
                title: '3D Sculpted Shell Shimmer',
                subtitle: '3D Nail Art',
              },
              {
                image: 'https://res.cloudinary.com/djthffm21/image/upload/v1796374647/IMG-20261128-WA0200.jpg',
                alt: 'Gold Chrome French Tip Manicure',
                title: 'Metallic Gold Chrome French',
                subtitle: 'French & Chrome',
              },
              {
                image: 'https://res.cloudinary.com/djthffm21/image/upload/v1796374618/IMG-20261128-WA0147.jpg',
                alt: 'Bridal Floral Chignon Hairstyle',
                title: 'Classic Bridal Floral Chignon',
                subtitle: 'Bridal Hairstyling',
              },
            ].map((item) => (
              <Link key={item.title} to="/portfolio" className="group flex flex-col gap-3">
                <div className="w-full h-96 rounded-xl overflow-hidden shadow-sm bg-surface-container">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt={item.alt}
                    src={item.image}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-title-md text-title-md text-on-surface font-medium">
                    {item.title}
                  </span>
                  <span className="font-body-sm text-body-sm text-muted-mauve">{item.subtitle}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Connect CTA */}
      <section className="w-full py-24 bg-surface">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="bg-surface-container p-10 lg:p-16 rounded-2xl shadow-xl relative overflow-hidden flex flex-col items-center text-center">
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary-container/40 blur-2xl pointer-events-none" />
            <div className="relative z-10 max-w-2xl flex flex-col items-center gap-6">
              <span className="w-12 h-12 rounded-full bg-warm-ivory flex items-center justify-center text-primary shadow-sm">
                <span className="material-symbols-outlined text-2xl">auto_awesome</span>
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
                {BRAND.studioName} • {BRAND.instagramHandle}
              </span>
              <h2 className="font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface">
                Let&apos;s Create Something Beautiful
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Explore my portfolio or message me directly on WhatsApp ({BRAND.whatsappNumber}) to discuss
                your occasion, custom nail design, or collaboration.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 w-full sm:w-auto">
                <Link
                  to="/portfolio"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-secondary transition-all"
                >
                  Explore My Work
                </Link>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-warm-ivory text-on-surface font-label-lg text-label-lg shadow-sm hover:bg-surface-container-high transition-all"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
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
