import React, { useEffect, useMemo, useState } from 'react';
import {
  BRAND_LOGO_URL,
  FILTER_OPTIONS,
  MENU_DISHES,
  type MenuDish,
  type MenuFilter,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

interface FullMenuModalProps {
  open: boolean;
  initialFilter: MenuFilter;
  onClose: () => void;
  onAddToTracker: (dish: MenuDish, qty: number) => void;
}

export const FullMenuModal: React.FC<FullMenuModalProps> = ({
  open,
  initialFilter,
  onClose,
  onAddToTracker,
}) => {
  const [filter, setFilter] = useState<MenuFilter>(initialFilter);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    if (filter === 'all') return MENU_DISHES;
    return MENU_DISHES.filter((d) => d.category === filter);
  }, [filter]);

  const cartSummary = useMemo(() => {
    const items = MENU_DISHES.filter((d) => (cart[d.id] || 0) > 0).map((d) => ({
      dish: d,
      qty: cart[d.id],
    }));
    const count = items.reduce((s, i) => s + i.qty, 0);
    const totalPrice = items.reduce((s, i) => s + i.dish.price * i.qty, 0);
    const totalKcal = items.reduce((s, i) => s + i.dish.kcal * i.qty, 0);
    const totalProtein = items.reduce((s, i) => s + i.dish.protein * i.qty, 0);
    return { items, count, totalPrice, totalKcal, totalProtein };
  }, [cart]);

  if (!open) return null;

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      if (next === 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return { ...prev, [id]: next };
    });
  };

  const orderMessage =
    cartSummary.items.length > 0
      ? [
          'Hi Jog & Eat! I would like to order:',
          ...cartSummary.items.map(
            (i) => `• ${i.qty}x ${i.dish.name} (₹${i.dish.price * i.qty})`
          ),
          '',
          `Total: ₹${cartSummary.totalPrice} (${cartSummary.totalKcal} kcal, ${cartSummary.totalProtein}g protein)`,
          'Includes complimentary nut-stuffed dates.',
        ].join('\n')
      : 'Hi Jog & Eat! I would like to enquire about your morning breakfast menu in Bangalore.';

  const whatsappUrl = `https://wa.me/919845000000?text=${encodeURIComponent(orderMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSendToTracker = () => {
    cartSummary.items.forEach(({ dish, qty }) => onAddToTracker(dish, qty));
    onClose();
    document.getElementById('tracker')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="full-menu-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-sm sm:p-gutter-md bg-brand-pine/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] flex flex-col bg-light-surface rounded-xl shadow-2xl border border-light-outline-variant/40 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-light-primary via-light-secondary to-brand-pine text-white px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md shrink-0">
          <div className="flex items-center gap-gutter-sm">
            <SafeImage
              src={BRAND_LOGO_URL}
              alt="Jog & Eat"
              fallbackLabel="J&E"
              className="h-8 w-auto bg-white px-2 py-0.5 rounded-lg"
            />
            <div>
              <h2 id="full-menu-modal-title" className="font-headline text-title-md">
                Full Menu &amp; WhatsApp Order
              </h2>
              <p className="font-label text-label-sm text-white/85">
                Fresh morning delivery in Bangalore · Free nut-stuffed dates included
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close full menu"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-gutter-lg py-gutter-sm border-b border-light-outline-variant/40 bg-light-surface-container-low flex flex-wrap items-center gap-2 shrink-0">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFilter(opt.value)}
              className={
                filter === opt.value
                  ? 'px-4 py-1.5 rounded-full bg-brand-pine text-on-brand-pine font-label text-label-sm cursor-pointer'
                  : 'px-4 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-high font-label text-label-sm border border-light-outline-variant/40 cursor-pointer'
              }
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Dish Grid */}
        <div className="flex-1 overflow-y-auto p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {filtered.map((dish) => {
            const qty = cart[dish.id] || 0;
            return (
              <div
                key={dish.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-md flex gap-gutter-md items-center"
              >
                <div className="w-24 h-24 rounded-md overflow-hidden bg-light-surface-container shrink-0">
                  <SafeImage
                    src={dish.image}
                    alt={dish.name}
                    fallbackLabel={dish.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-headline text-label-lg text-light-on-surface truncate">
                      {dish.name}
                    </h3>
                    <span className="font-mono text-label-lg text-brand-pine tabular-nums shrink-0">
                      ₹{dish.price}
                    </span>
                  </div>
                  <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {dish.protein}g protein · {dish.kcal} kcal · {dish.fiber}g fiber
                  </p>
                  <p className="font-body text-label-sm text-light-on-surface-variant line-clamp-2">
                    {dish.description}
                  </p>

                  <div className="flex items-center justify-end mt-1">
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateQty(dish.id, 1)}
                        className="px-4 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-brand-pine transition-colors cursor-pointer"
                      >
                        Add
                      </button>
                    ) : (
                      <div className="inline-flex items-center rounded-full bg-light-secondary-container text-brand-pine">
                        <button
                          type="button"
                          aria-label={`Remove one ${dish.name}`}
                          onClick={() => updateQty(dish.id, -1)}
                          className="w-7 h-7 flex items-center justify-center rounded-l-full hover:bg-light-primary-container cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                            remove
                          </span>
                        </button>
                        <span className="px-2.5 font-mono text-mono-sm tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Add one more ${dish.name}`}
                          onClick={() => updateQty(dish.id, 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-r-full hover:bg-light-primary-container cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                            add
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky Order Footer */}
        <div className="px-gutter-lg py-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant/50 flex flex-wrap items-center justify-between gap-gutter-md shrink-0">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                {cartSummary.count} {cartSummary.count === 1 ? 'item' : 'items'} · ₹
                {cartSummary.totalPrice}
              </span>
              {cartSummary.count > 0 && (
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {cartSummary.totalKcal} kcal · {cartSummary.totalProtein}g protein
                </span>
              )}
            </div>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              Complimentary nut-stuffed dates added to every box.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {cartSummary.count > 0 && (
              <button
                type="button"
                onClick={handleSendToTracker}
                className="px-4 py-2.5 rounded-full bg-light-secondary-container text-brand-pine font-label text-label-sm hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
              >
                Log in Tracker
              </button>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2.5 rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? 'Copied!' : 'Copy Summary'}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-gutter-lg py-2.5 rounded-full bg-brand-pine text-on-brand-pine font-label text-label-lg hover:bg-light-primary transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
