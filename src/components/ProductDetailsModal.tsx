import React, { useEffect, useState } from 'react';
import type { MenuDish } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductDetailsModalProps {
  dish: MenuDish | null;
  isAdded: boolean;
  onClose: () => void;
  onAddToPlan: (dish: MenuDish, qty: number) => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  dish,
  isAdded,
  onClose,
  onAddToPlan,
}) => {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [dish?.id]);

  useEffect(() => {
    if (!dish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-brand-pine/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest rounded-xl shadow-2xl border border-light-outline-variant/40 grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-5 relative bg-light-surface-container min-h-[240px]">
          <SafeImage
            src={dish.image}
            alt={dish.name}
            fallbackLabel={dish.name}
            className="w-full h-full object-cover md:rounded-l-xl"
          />
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-light-surface-container-lowest/95 text-brand-pine font-label text-label-sm">
            {dish.categoryLabel}
          </span>
        </div>

        <div className="md:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-sm">
            <div>
              <h2
                id="product-modal-title"
                className="font-headline text-headline-md text-light-on-surface"
              >
                {dish.name}
              </h2>
              <p className="font-label text-label-lg text-light-primary mt-0.5">
                {dish.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="w-9 h-9 rounded-full bg-light-surface-container hover:bg-light-surface-container-high flex items-center justify-center text-light-on-surface transition-colors cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant">
            {dish.description}
          </p>

          {/* Macro Strip */}
          <div className="grid grid-cols-4 gap-2 py-gutter-sm border-y border-light-outline-variant/40 text-center">
            <div>
              <span className="block font-mono text-title-md text-brand-pine tabular-nums">
                {dish.protein}g
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Protein
              </span>
            </div>
            <div>
              <span className="block font-mono text-title-md text-brand-pine tabular-nums">
                {dish.kcal}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Calories
              </span>
            </div>
            <div>
              <span className="block font-mono text-title-md text-brand-pine tabular-nums">
                {dish.fiber}g
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Fiber
              </span>
            </div>
            <div>
              <span className="block font-mono text-title-md text-light-primary tabular-nums">
                ₹{dish.price}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Per bowl
              </span>
            </div>
          </div>

          {/* Ingredients */}
          <div className="flex flex-col gap-1.5">
            <h3 className="font-headline text-label-lg text-light-on-surface">
              Fresh Ingredients
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {dish.ingredients.join(' · ')}
            </p>
          </div>

          {/* Benefits */}
          <div className="flex flex-col gap-1.5">
            <h3 className="font-headline text-label-lg text-light-on-surface">
              Why You&apos;ll Love It
            </h3>
            <ul className="flex flex-col gap-1">
              {dish.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-2 font-body text-body-md text-light-on-surface-variant"
                >
                  <span
                    className="material-symbols-outlined text-light-primary text-label-lg"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="font-label text-label-sm text-light-on-surface-variant bg-light-surface-container-low rounded-lg px-3 py-2">
            {dish.servingNote}
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs mt-auto">
            <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container rounded-l-full cursor-pointer"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  remove
                </span>
              </button>
              <span className="px-3 font-mono text-mono-md tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                className="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container rounded-r-full cursor-pointer"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  add
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToPlan(dish, qty);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-gutter-lg py-2.5 rounded-full bg-brand-pine text-on-brand-pine font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                {isAdded
                  ? `Add ${qty} more (₹${dish.price * qty})`
                  : `Add to Plan · ₹${dish.price * qty}`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
