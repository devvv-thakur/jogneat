import React, { useState } from 'react';
import {
  BRAND_LOGO_URL,
  MENU_DISHES,
  type LoggedEntry,
  type MenuDish,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

interface NutritionTrackerSectionProps {
  goalKcal: number;
  goalProtein: number;
  loggedEntries: LoggedEntry[];
  onGoalKcalChange: (val: number) => void;
  onGoalProteinChange: (val: number) => void;
  onAddDish: (dish: MenuDish, qty: number) => void;
  onAddCustom: (name: string, kcal: number, protein: number) => void;
  onRemoveEntry: (uid: number) => void;
  onClearDay: () => void;
  onSubscribeWithPlan: () => void;
}

export const NutritionTrackerSection: React.FC<NutritionTrackerSectionProps> = ({
  goalKcal,
  goalProtein,
  loggedEntries,
  onGoalKcalChange,
  onGoalProteinChange,
  onAddDish,
  onAddCustom,
  onRemoveEntry,
  onClearDay,
  onSubscribeWithPlan,
}) => {
  const [selectedDishId, setSelectedDishId] = useState('chocolate-oats');
  const [menuQty, setMenuQty] = useState(1);

  const [customName, setCustomName] = useState('');
  const [customKcal, setCustomKcal] = useState('');
  const [customProtein, setCustomProtein] = useState('');

  const safeGoalKcal = Math.max(1, goalKcal || 2000);
  const safeGoalProtein = Math.max(1, goalProtein || 80);

  const totalKcal = loggedEntries.reduce((s, e) => s + e.kcal * e.qty, 0);
  const totalProtein = loggedEntries.reduce((s, e) => s + e.protein * e.qty, 0);
  const totalPrice = loggedEntries.reduce((s, e) => s + (e.price || 0) * e.qty, 0);

  const kcalLeft = Math.max(0, safeGoalKcal - totalKcal);
  const proteinLeft = Math.max(0, safeGoalProtein - totalProtein);
  const kcalPct = Math.min(100, Math.round((totalKcal / safeGoalKcal) * 100));
  const proteinPct = Math.min(100, Math.round((totalProtein / safeGoalProtein) * 100));

  const handleAddFromMenu = () => {
    const dish = MENU_DISHES.find((d) => d.id === selectedDishId);
    if (!dish) return;
    onAddDish(dish, Math.max(1, menuQty || 1));
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customName.trim();
    if (!trimmed) return;
    const kcal = Math.max(0, parseInt(customKcal, 10) || 0);
    const protein = Math.max(0, parseInt(customProtein, 10) || 0);
    onAddCustom(trimmed, kcal, protein);
    setCustomName('');
    setCustomKcal('');
    setCustomProtein('');
  };

  return (
    <section
      id="tracker"
      className="reveal-section max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-section"
    >
      <div className="glass-panel rounded-xl p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <div className="inline-flex items-center gap-gutter-sm">
              <SafeImage
                src={BRAND_LOGO_URL}
                alt="Jog & Eat"
                fallbackLabel="J&E"
                className="h-6 w-auto object-contain bg-light-surface-container-lowest px-2 py-0.5 rounded-full"
              />
              <span className="font-label text-label-sm text-light-primary">
                CALORIE &amp; PROTEIN TRACKER
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Track your daily nutrition
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Set your daily calorie and protein targets, log dishes from our menu, or add
            custom meals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Controls (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Today's Goal */}
            <div className="glass-panel-warm rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-headline text-title-md text-light-on-surface">
                Today&apos;s goal
              </span>
              <div className="grid grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Calories (kcal)
                  </span>
                  <input
                    id="goal-kcal"
                    type="number"
                    min={500}
                    max={6000}
                    value={goalKcal}
                    onChange={(e) =>
                      onGoalKcalChange(Math.max(1, parseInt(e.target.value, 10) || 2000))
                    }
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-mono text-mono-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Protein (g)
                  </span>
                  <input
                    id="goal-protein"
                    type="number"
                    min={20}
                    max={300}
                    value={goalProtein}
                    onChange={(e) =>
                      onGoalProteinChange(Math.max(1, parseInt(e.target.value, 10) || 80))
                    }
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-mono text-mono-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  />
                </label>
              </div>
            </div>

            {/* Add from our menu */}
            <div className="glass-panel-warm rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-headline text-title-md text-light-on-surface">
                Add from our menu
              </span>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
                <select
                  aria-label="Select menu dish"
                  value={selectedDishId}
                  onChange={(e) => setSelectedDishId(e.target.value)}
                  className="flex-1 min-w-0 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                >
                  {MENU_DISHES.map((dish) => (
                    <option key={dish.id} value={dish.id}>
                      {dish.name} ({dish.kcal} kcal • {dish.protein}g)
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={menuQty}
                  onChange={(e) =>
                    setMenuQty(Math.max(1, parseInt(e.target.value, 10) || 1))
                  }
                  aria-label="Quantity"
                  className="w-20 min-w-0 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2.5 font-mono text-mono-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddFromMenu}
                  className="px-gutter-md py-2.5 rounded-full bg-brand-pine text-on-brand-pine font-label text-label-lg hover:bg-light-secondary transition-colors whitespace-nowrap cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Or something else */}
            <form
              onSubmit={handleCustomSubmit}
              className="glass-panel-warm rounded-xl p-gutter-lg flex flex-col gap-gutter-md"
            >
              <span className="font-headline text-title-md text-light-on-surface">
                Or something else
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm">
                <input
                  type="text"
                  required
                  placeholder="Food item"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="sm:col-span-5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
                <input
                  type="number"
                  min={0}
                  required
                  placeholder="kcal"
                  value={customKcal}
                  onChange={(e) => setCustomKcal(e.target.value)}
                  className="sm:col-span-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2.5 font-mono text-mono-md text-light-on-surface placeholder:text-light-on-surface-variant tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
                <input
                  type="number"
                  min={0}
                  required
                  placeholder="Protein g"
                  value={customProtein}
                  onChange={(e) => setCustomProtein(e.target.value)}
                  className="sm:col-span-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2.5 font-mono text-mono-md text-light-on-surface placeholder:text-light-on-surface-variant tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 px-3 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  Add
                </button>
              </div>
            </form>
          </div>

          {/* Right Progress & Logged Today (7 cols) */}
          <div className="lg:col-span-7 glass-panel-warm rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              {/* Calories Progress */}
              <div className="glass-panel rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-headline text-title-md text-light-on-surface">
                    Calories
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {totalKcal} kcal of {safeGoalKcal}, {kcalLeft} left
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-light-primary transition-all duration-surface-enter"
                    style={{ width: `${kcalPct}%` }}
                  />
                </div>
              </div>

              {/* Protein Progress */}
              <div className="glass-panel rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-headline text-title-md text-light-on-surface">
                    Protein
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {totalProtein} g of {safeGoalProtein} g, {proteinLeft} g to go
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-brand-pine transition-all duration-surface-enter"
                    style={{ width: `${proteinPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Logged Today */}
            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/50">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-headline text-title-md text-light-on-surface">
                  Logged today
                </span>
                <button
                  type="button"
                  onClick={onClearDay}
                  className="font-label text-label-sm text-light-primary hover:underline cursor-pointer"
                >
                  Clear day
                </button>
              </div>

              <div className="flex flex-wrap gap-gutter-sm min-h-[36px]">
                {loggedEntries.length === 0 ? (
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    No foods logged today — add from our menu or enter a custom item.
                  </span>
                ) : (
                  loggedEntries.map((entry) => (
                    <span
                      key={entry.uid}
                      className="inline-flex items-center gap-gutter-sm pl-3.5 pr-2 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg"
                    >
                      <span>
                        {entry.qty > 1 ? `${entry.qty}× ` : ''}
                        {entry.name} ({entry.kcal * entry.qty} kcal)
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove ${entry.name}`}
                        onClick={() => onRemoveEntry(entry.uid)}
                        className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-light-surface-container-lowest/40 transition-colors cursor-pointer"
                      >
                        <span
                          className="material-symbols-outlined text-label-lg"
                          aria-hidden="true"
                        >
                          close
                        </span>
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/50">
              <div className="flex items-baseline gap-gutter-sm">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Daily box total:
                </span>
                <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
                  ₹{totalPrice}
                </span>
              </div>
              <button
                type="button"
                onClick={onSubscribeWithPlan}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-brand-pine text-on-brand-pine font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  bolt
                </span>
                <span>Subscribe with This Plan</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
