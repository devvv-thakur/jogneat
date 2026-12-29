import React, { useState } from 'react';
import { BRAND_LOGO_URL, FAQ_ITEMS } from '../data/catalog';
import { SafeImage } from './SafeImage';

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="faq"
      className="reveal-section max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-section"
    >
      <div className="glass-panel rounded-xl p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <div className="inline-flex items-center gap-gutter-sm">
            <SafeImage
              src={BRAND_LOGO_URL}
              alt="Jog & Eat"
              fallbackLabel="J&E"
              className="h-6 w-auto object-contain bg-light-surface-container-lowest px-2 py-0.5 rounded-full"
            />
            <span className="font-label text-label-sm text-light-primary">
              FREQUENTLY ASKED QUESTIONS
            </span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Questions, answered clearly
          </h2>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {FAQ_ITEMS.map((item) => {
            const expanded = openIds.includes(item.id);
            return (
              <div key={item.id} className="glass-panel-warm rounded-lg overflow-hidden">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => toggle(item.id)}
                  className="w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-left cursor-pointer"
                >
                  <span className="font-headline text-title-md text-light-on-surface">
                    {item.question}
                  </span>
                  <span
                    className={`material-symbols-outlined text-light-secondary transition-transform duration-state-change shrink-0 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {expanded && (
                  <div className="px-gutter-lg pb-gutter-md">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
