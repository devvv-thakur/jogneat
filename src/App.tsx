import { useEffect, useMemo, useRef, useState } from 'react';
import { EnquirySection } from './components/EnquirySection';
import { FaqSection } from './components/FaqSection';
import { FullMenuModal } from './components/FullMenuModal';
import { GreenGlassCursor } from './components/GreenGlassCursor';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { MenuCoverflowSection } from './components/MenuCoverflowSection';
import { NutritionTrackerSection } from './components/NutritionTrackerSection';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { SevenBiteSection } from './components/SevenBiteSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { WhyChooseUsShowcase } from './components/WhyChooseUsShowcase';
import type { LoggedEntry, MenuDish, MenuFilter } from './data/catalog';

const STORAGE_KEY = 'jog_and_eat_tracker_v1';

const DEFAULT_ENTRIES: LoggedEntry[] = [
  {
    uid: 1,
    dishId: 'chocolate-oats',
    name: 'Chocolate Oats',
    kcal: 410,
    protein: 24,
    price: 249,
    qty: 1,
  },
];

interface PersistedState {
  goalKcal: number;
  goalProtein: number;
  entries: LoggedEntry[];
}

function loadInitialTracker(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (
        typeof parsed.goalKcal === 'number' &&
        typeof parsed.goalProtein === 'number' &&
        Array.isArray(parsed.entries)
      ) {
        return {
          goalKcal: parsed.goalKcal,
          goalProtein: parsed.goalProtein,
          entries: parsed.entries,
        };
      }
    }
  } catch {
    // Fallback to defaults if storage unavailable
  }
  return {
    goalKcal: 2000,
    goalProtein: 80,
    entries: DEFAULT_ENTRIES,
  };
}

export default function App() {
  const initial = useMemo(() => loadInitialTracker(), []);
  const [goalKcal, setGoalKcal] = useState(initial.goalKcal);
  const [goalProtein, setGoalProtein] = useState(initial.goalProtein);
  const [loggedEntries, setLoggedEntries] = useState<LoggedEntry[]>(initial.entries);

  const nextUidRef = useRef(
    initial.entries.reduce((max, e) => Math.max(max, e.uid), 1) + 1
  );

  const [detailDish, setDetailDish] = useState<MenuDish | null>(null);
  const [fullMenuOpen, setFullMenuOpen] = useState(false);
  const [fullMenuFilter, setFullMenuFilter] = useState<MenuFilter>('all');

  const [prefilledMessage, setPrefilledMessage] = useState('');
  const [prefilledSubject, setPrefilledSubject] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    try {
      const payload: PersistedState = {
        goalKcal,
        goalProtein,
        entries: loggedEntries,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [goalKcal, goalProtein, loggedEntries]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const els = document.querySelectorAll('.reveal-section');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-animate');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const activeDishIds = useMemo(() => {
    const ids = new Set<string>();
    loggedEntries.forEach((entry) => {
      if (entry.dishId) ids.add(entry.dishId);
    });
    return Array.from(ids);
  }, [loggedEntries]);

  const handleToggleDish = (dish: MenuDish) => {
    setLoggedEntries((prev) => {
      const exists = prev.some((e) => e.dishId === dish.id);
      if (exists) {
        return prev.filter((e) => e.dishId !== dish.id);
      }
      const uid = nextUidRef.current++;
      return [
        ...prev,
        {
          uid,
          dishId: dish.id,
          name: dish.name,
          kcal: dish.kcal,
          protein: dish.protein,
          price: dish.price,
          qty: 1,
        },
      ];
    });
  };

  const handleAddDish = (dish: MenuDish, qty: number) => {
    const uid = nextUidRef.current++;
    setLoggedEntries((prev) => [
      ...prev,
      {
        uid,
        dishId: dish.id,
        name: dish.name,
        kcal: dish.kcal,
        protein: dish.protein,
        price: dish.price,
        qty,
      },
    ]);
  };

  const handleAddCustom = (name: string, kcal: number, protein: number) => {
    const uid = nextUidRef.current++;
    setLoggedEntries((prev) => [
      ...prev,
      {
        uid,
        dishId: null,
        name,
        kcal,
        protein,
        price: 0,
        qty: 1,
      },
    ]);
  };

  const handleRemoveEntry = (uid: number) => {
    setLoggedEntries((prev) => prev.filter((e) => e.uid !== uid));
  };

  const handleClearDay = () => {
    setLoggedEntries([]);
  };

  const handleOpenFullMenu = (filter: MenuFilter = 'all') => {
    setFullMenuFilter(filter);
    setFullMenuOpen(true);
  };

  const handleSubscribeWithPlan = () => {
    if (loggedEntries.length > 0) {
      const lines = loggedEntries.map(
        (e) =>
          `${e.qty > 1 ? `${e.qty}x ` : ''}${e.name} (${e.kcal * e.qty} kcal, ${e.protein * e.qty}g protein)`
      );
      const total = loggedEntries.reduce((s, e) => s + (e.price || 0) * e.qty, 0);
      setPrefilledMessage(
        `Hi! I would like to subscribe to this daily breakfast plan (₹${total}/day):\n• ${lines.join('\n• ')}\nTarget: ${goalKcal} kcal, ${goalProtein}g protein.`
      );
    } else {
      setPrefilledMessage(
        `Hi! I would like to start a monthly breakfast subscription aligned with ${goalKcal} kcal and ${goalProtein}g protein.`
      );
    }
    setPrefilledSubject('Monthly Breakfast Subscription');
    document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <GreenGlassCursor />

      <IntroSection />

      <SiteHeader />

      <main id="top" className="flex-1">
        <HeroSection />

        <WhyChooseUsShowcase />

        <MenuCoverflowSection
          activeDishIds={activeDishIds}
          onToggleDish={handleToggleDish}
          onOpenDetails={(dish) => setDetailDish(dish)}
          onOpenFullMenu={handleOpenFullMenu}
        />

        <NutritionTrackerSection
          goalKcal={goalKcal}
          goalProtein={goalProtein}
          loggedEntries={loggedEntries}
          onGoalKcalChange={setGoalKcal}
          onGoalProteinChange={setGoalProtein}
          onAddDish={handleAddDish}
          onAddCustom={handleAddCustom}
          onRemoveEntry={handleRemoveEntry}
          onClearDay={handleClearDay}
          onSubscribeWithPlan={handleSubscribeWithPlan}
        />

        <SevenBiteSection />

        <FaqSection />

        <EnquirySection
          prefilledMessage={prefilledMessage}
          prefilledSubject={prefilledSubject}
        />
      </main>

      <SiteFooter onOpenMenuCategory={handleOpenFullMenu} />

      <ProductDetailsModal
        dish={detailDish}
        isAdded={detailDish ? activeDishIds.includes(detailDish.id) : false}
        onClose={() => setDetailDish(null)}
        onAddToPlan={handleAddDish}
      />

      <FullMenuModal
        open={fullMenuOpen}
        initialFilter={fullMenuFilter}
        onClose={() => setFullMenuOpen(false)}
        onAddToTracker={handleAddDish}
      />
    </div>
  );
}
