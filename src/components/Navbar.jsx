import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ASSETS, BRAND } from '../data/studioData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'My Work' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 w-full z-50 bg-warm-ivory/90 backdrop-blur-md shadow-[0_1px_16px_rgba(53,39,43,0.06)]">
        <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-space-sm group" onClick={() => setMobileOpen(false)}>
            <div className="flex flex-col">
              <span className="font-headline-sm text-xl sm:text-headline-sm tracking-wider text-on-surface leading-none">
                {BRAND.studioName}
              </span>
              <span className="font-label-sm text-[10px] tracking-widest text-secondary uppercase mt-0.5">
                by {BRAND.artistName}
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-space-lg">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-label-lg text-label-lg tracking-wider transition-colors ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-on-surface-variant hover:text-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-space-md">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-2 px-space-lg py-space-sm rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-secondary hover:text-on-secondary transition-all shadow-[0_4px_16px_rgba(120,85,91,0.2)]"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>WhatsApp Me</span>
            </a>
            <Link to="/about" className="hidden sm:flex items-center pl-space-xs" title={BRAND.artistName}>
              <img
                alt={BRAND.artistName}
                className="w-8 h-8 rounded-full object-cover object-top ring-2 ring-primary-container"
                src={ASSETS.artistAvatar}
              />
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-blush-ivory/95 backdrop-blur-xl pt-24 pb-8 px-6 flex flex-col justify-between lg:hidden animate-fade-in">
          <div className="flex flex-col items-center justify-center gap-6 my-auto">
            {NAV_LINKS.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`font-headline-md text-headline-md tracking-wide transition-colors ${
                    isActive ? 'text-primary italic' : 'text-on-surface hover:text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="flex flex-col gap-3 max-w-sm mx-auto w-full">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg text-center shadow-[0_6px_20px_rgba(120,85,91,0.25)]"
            >
              Chat on WhatsApp ({BRAND.whatsappNumber})
            </a>
            <p className="text-center font-label-sm text-label-sm text-muted-mauve">
              {BRAND.instagramHandle} • {BRAND.artistName}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
