import React, { useEffect, useState } from 'react';
import { BRAND_LOGO_URL } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface EnquirySectionProps {
  prefilledMessage: string;
  prefilledSubject?: string;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  prefilledMessage,
  prefilledSubject,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Monthly Breakfast Subscription');
  const [message, setMessage] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    subject: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
  }, [prefilledMessage]);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
    }
  }, [prefilledSubject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedInfo({
      name: name.trim() || 'friend',
      subject,
    });
  };

  return (
    <section
      id="enquire"
      className="reveal-section max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Left Pine Contact Info */}
        <div className="lg:col-span-5 bg-brand-pine text-on-brand-pine rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm">
              <SafeImage
                src={BRAND_LOGO_URL}
                alt="Jog & Eat"
                fallbackLabel="J&E"
                className="h-6 w-auto object-contain bg-light-surface-container-lowest px-2 py-0.5 rounded-full"
              />
              <span className="font-label text-label-sm text-light-secondary-container">
                CONTACT US
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-brand-pine text-balance">
              Get in Touch with 7 Bite
            </h2>
            <p className="font-body text-body-md text-light-secondary-container text-pretty">
              Have questions about monthly breakfast subscriptions, bulk office orders, or
              7 Bite? Send us a message and our Bangalore team will reply shortly.
            </p>
          </div>

          <ul className="flex flex-col gap-gutter-md">
            <li className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-light-secondary-container"
                aria-hidden="true"
              >
                location_on
              </span>
              <span className="font-body text-body-md text-on-brand-pine">
                Bangalore, Karnataka
              </span>
            </li>
            <li className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-light-secondary-container"
                aria-hidden="true"
              >
                schedule
              </span>
              <span className="font-body text-body-md text-on-brand-pine">
                Fresh morning drops from 6:30 AM
              </span>
            </li>
            <li className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-light-secondary-container"
                aria-hidden="true"
              >
                eco
              </span>
              <span className="font-body text-body-md text-on-brand-pine">
                100% natural, coconut-milk-based bowls
              </span>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-white/15">
            <a
              href="https://www.instagram.com/jogandeat/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Jog & Eat on Instagram"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-on-brand-pine border border-white/20 font-label text-label-lg transition-colors duration-state-change"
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
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-on-brand-pine border border-white/20 font-label text-label-lg transition-colors duration-state-change"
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

        {/* Right Glass Enquiry Form */}
        <div className="lg:col-span-7 glass-panel rounded-xl p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <h3 className="font-headline text-headline-md text-light-on-surface">
            Send Us a Message
          </h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  Your Phone
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98450 00000"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  Your Email
                </span>
                <div className="relative flex items-center">
                  <span
                    className="absolute left-3.5 text-light-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-title-md">mail</span>
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  Select subject
                </span>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                >
                  <option value="Monthly Breakfast Subscription">
                    Monthly Breakfast Subscription
                  </option>
                  <option value="Bulk / Office Catering">Bulk / Office Catering</option>
                  <option value="Residential Society Plan">
                    Residential Society Plan
                  </option>
                  <option value="7 Bite Early Access">7 Bite Early Access</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Your Message
              </span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us your neighborhood, preferred morning slot, or any dietary notes..."
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                No payment needed now • Free tasting box available
              </span>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span>Send Message</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            {submittedInfo && (
              <div className="rounded-lg bg-light-secondary-container text-light-on-secondary-container p-gutter-md flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  check_circle
                </span>
                <p className="font-body text-body-md">
                  Thanks, {submittedInfo.name}! We have received your message regarding
                  &ldquo;{submittedInfo.subject}&rdquo;.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
