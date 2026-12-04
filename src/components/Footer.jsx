import { Link } from 'react-router-dom';
import { BRAND } from '../data/studioData';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-space-lg pb-space-xl">
          <div className="md:col-span-5 flex flex-col gap-space-sm">
            <Link to="/" className="flex flex-col">
              <span className="font-headline-sm text-headline-sm tracking-wider text-on-surface">
                {BRAND.studioName}
              </span>
              <span className="font-label-sm text-label-sm tracking-widest text-secondary uppercase">
                by {BRAND.artistName}
              </span>
            </Link>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
              Beauty from Head to Fingertips. Makeup Artistry, Custom Nail Designs &amp; Bridal Hairstyling
              Portfolio by {BRAND.artistName}.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-space-sm">
            <span className="font-title-md text-title-md text-on-surface">Portfolio</span>
            <Link to="/about" className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              About {BRAND.artistName}
            </Link>
            <Link to="/services" className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              Artistry Craftsmanship
            </Link>
            <Link to="/portfolio" className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              My Work &amp; Reels
            </Link>
            <Link to="/reviews" className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              Client Love Notes
            </Link>
          </div>

          <div className="md:col-span-4 flex flex-col gap-space-sm">
            <span className="font-title-md text-title-md text-on-surface">Connect Directly</span>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              Instagram: {BRAND.instagramHandle}
            </a>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              WhatsApp: {BRAND.whatsappNumber}
            </a>
            <div className="pt-space-xs flex flex-wrap gap-2">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-space-md py-space-xs rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm hover:bg-secondary-container hover:text-on-secondary-container transition-all"
              >
                Chat on WhatsApp
              </a>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center px-space-md py-space-xs rounded-full bg-warm-ivory text-on-surface font-label-sm text-label-sm hover:bg-surface-container transition-all"
              >
                Explore My Work
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-space-md border-t border-surface-container flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
          <p>
            © {new Date().getFullYear()} {BRAND.studioName} • {BRAND.artistName}. All rights reserved.
          </p>
          <div className="flex items-center gap-space-md">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              {BRAND.instagramHandle}
            </a>
            <Link to="/contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
