import React from 'react';
import { BRAND_LOGO_URL, type MenuFilter } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface SiteFooterProps {
  onOpenMenuCategory: (filter: MenuFilter) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onOpenMenuCategory }) => {
  return (
    <footer className="bg-gradient-to-r from-light-primary via-light-secondary to-brand-pine text-white">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <SafeImage
            src={BRAND_LOGO_URL}
            alt="Jog & Eat"
            fallbackLabel="Jog & Eat"
            className="h-10 w-auto self-start object-contain bg-light-surface-container-lowest px-2.5 py-1 rounded-lg shadow-sm"
          />
          <p className="font-body text-body-md text-white/95">
            Eat healthy, stay fit. Healthy breakfast subscription for busy professionals,
            athletes and fitness lovers in Bangalore.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-headline text-title-md text-white">Quick Links</span>
          <div className="flex flex-col gap-1.5">
            <a href="#top" className="font-body text-body-md text-white/95 hover:text-white">
              Home
            </a>
            <a
              href="#why-choose-us"
              className="font-body text-body-md text-white/95 hover:text-white"
            >
              Why Us
            </a>
            <a href="#menu" className="font-body text-body-md text-white/95 hover:text-white">
              Menu
            </a>
            <a
              href="#tracker"
              className="font-body text-body-md text-white/95 hover:text-white"
            >
              Tracker
            </a>
            <a
              href="#seven-bite"
              className="font-body text-body-md text-white/95 hover:text-white"
            >
              7 Bite Coming Soon
            </a>
            <a href="#faq" className="font-body text-body-md text-white/95 hover:text-white">
              FAQ
            </a>
            <a
              href="#enquire"
              className="font-body text-body-md text-white/95 hover:text-white"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-headline text-title-md text-white">Our Menu</span>
          <div className="flex flex-col items-start gap-1.5">
            <button
              type="button"
              onClick={() => onOpenMenuCategory('breakfast')}
              className="font-body text-body-md text-white/95 hover:text-white hover:underline cursor-pointer"
            >
              Oats &amp; Toasts
            </button>
            <button
              type="button"
              onClick={() => onOpenMenuCategory('smoothies')}
              className="font-body text-body-md text-white/95 hover:text-white hover:underline cursor-pointer"
            >
              Smoothies
            </button>
            <button
              type="button"
              onClick={() => onOpenMenuCategory('juices')}
              className="font-body text-body-md text-white/95 hover:text-white hover:underline cursor-pointer"
            >
              Juices
            </button>
            <button
              type="button"
              onClick={() => onOpenMenuCategory('salad')}
              className="font-body text-body-md text-white/95 hover:text-white hover:underline cursor-pointer"
            >
              Salads
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-headline text-title-md text-white">Get in Touch</span>
          <span className="font-body text-body-md text-white/95">
            Bangalore, Karnataka
          </span>
          <a
            href="mailto:hello@jogandeat.com"
            className="font-label text-label-lg text-light-primary-container hover:underline"
          >
            hello@jogandeat.com
          </a>
          <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
            <a
              href="https://www.instagram.com/jogandeat/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Jog & Eat on Instagram"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 font-label text-label-sm transition-colors duration-state-change"
            >
              <svg
                className="w-4 h-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>Instagram</span>
            </a>
            <a
              href="https://www.facebook.com/jogandeat/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Jog & Eat on Facebook"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 font-label text-label-sm transition-colors duration-state-change"
            >
              <svg
                className="w-4 h-4 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-white/95">
            © 2026 Jog &amp; Eat. All rights reserved.
          </span>
          <div className="flex items-center gap-gutter-md">
            <a
              href="#enquire"
              className="font-label text-label-sm text-white/95 hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="#enquire"
              className="font-label text-label-sm text-white/95 hover:text-white"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
