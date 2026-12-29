import React, { useState } from 'react';
import { BRAND_LOGO_URL, SEVEN_BITE_BANNER_URL } from '../data/catalog';
import { SafeImage } from './SafeImage';

export const SevenBiteSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  const features = [
    {
      icon: 'spa',
      color: 'text-light-secondary',
      title: 'Natural Goodness',
      description: '100% real, clean ingredients with zero artificial fillers.',
    },
    {
      icon: 'restaurant',
      color: 'text-light-primary',
      title: 'Nutrition Meets Taste',
      description: 'Crafted so every bite feels like a treat while fueling macros.',
    },
    {
      icon: 'bolt',
      color: 'text-light-secondary',
      title: 'Energy for Your Day',
      description: 'Sustained morning release without afternoon crashes.',
    },
    {
      icon: 'verified',
      color: 'text-light-primary',
      title: 'Fresh & Delicious',
      description: 'Small-batch preparation for peak crunch and flavor.',
    },
  ];

  return (
    <section
      id="seven-bite"
      className="reveal-section max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-section"
    >
      <div className="glass-panel-warm rounded-xl p-gutter-lg md:p-gutter-xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left: Coming Soon Banner + Notify Me */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="inline-flex items-center gap-gutter-sm">
              <SafeImage
                src={BRAND_LOGO_URL}
                alt="Jog & Eat"
                fallbackLabel="J&E"
                className="h-6 w-auto object-contain bg-light-surface-container-lowest px-2 py-0.5 rounded-full"
              />
              <span className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                COMING SOON
              </span>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden bg-light-surface-container-lowest">
            <SafeImage
              src={SEVEN_BITE_BANNER_URL}
              alt="7 Bite — Healthy Bites. Happy You. Coming Soon"
              fallbackLabel="7 Bite Coming Soon"
              className="w-full h-auto object-cover"
            />
          </div>

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            7 Bite — A Healthier Way to Start Your Day!
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Eat Better. Feel Better. Live Better. Nutritious &amp; delicious breakfast
            bites to fuel your day with the goodness of nature.
          </p>

          <form
            onSubmit={handleSubmit}
            className="glass-panel rounded-lg p-gutter-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email for early access"
              className="flex-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-brand-pine text-on-brand-pine font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              <span>Notify Me</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </form>

          {subscribedEmail && (
            <div className="rounded-lg bg-light-secondary-container text-light-on-secondary-container p-gutter-md flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                check_circle
              </span>
              <p className="font-body text-body-md">
                You&apos;re on the 7 Bite early-access list ({subscribedEmail})!
              </p>
            </div>
          )}
        </div>

        {/* Right: Why You'll Love 7 Bite + Stay Connected */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <h3 className="font-headline text-headline-md text-light-on-surface">
            Why You&apos;ll Love 7 Bite
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {features.map((feat) => (
              <div
                key={feat.title}
                className="glass-panel rounded-lg p-gutter-md flex flex-col gap-gutter-xs"
              >
                <span
                  className={`material-symbols-outlined ${feat.color} text-title-lg`}
                  aria-hidden="true"
                >
                  {feat.icon}
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  {feat.title}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {feat.description}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-light-secondary-container text-light-on-secondary-container rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
            <div>
              <span className="block font-headline text-title-md">Stay Connected!</span>
              <span className="block font-body text-body-md">
                Be the first in Bangalore to taste our 7 Bite launch box.
              </span>
            </div>
            <span
              className="material-symbols-outlined text-headline-md shrink-0"
              aria-hidden="true"
            >
              notifications_active
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
