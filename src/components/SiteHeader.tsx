import React, { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/catalog';
import { SafeImage } from './SafeImage';

export const SiteHeader: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#top', label: 'Home' },
    { href: '#why-choose-us', label: 'Why Us' },
    { href: '#menu', label: 'Menu' },
    { href: '#tracker', label: 'Tracker' },
    { href: '#seven-bite', label: '7 Bite', badge: 'Coming Soon' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header
      id="site-header"
      className="sticky top-0 z-30 bg-gradient-to-r from-light-primary via-light-secondary to-brand-pine text-white shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg shrink-0"
        >
          <SafeImage
            src={BRAND_LOGO_URL}
            alt="Jog & Eat — Eat Healthy, Stay Fit"
            fallbackLabel="Jog & Eat"
            className="h-10 w-auto object-contain bg-light-surface-container-lowest px-2.5 py-1 rounded-lg shadow-sm"
          />
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-gutter-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-white/95 hover:text-white transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>{link.label}</span>
              {link.badge && (
                <span className="px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm whitespace-nowrap">
                  {link.badge}
                </span>
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#enquire"
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-light-surface-container-lowest text-brand-pine font-label text-label-lg hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change shadow-sm whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              send
            </span>
            <span>Enquire</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-white/15 bg-brand-pine/95 backdrop-blur-md"
        >
          <div className="max-w-7xl mx-auto px-gutter-md py-gutter-md flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg font-label text-label-lg text-white/95 hover:bg-white/10 hover:text-white transition-colors"
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
