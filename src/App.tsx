import { useEffect, useState } from 'react';
import { useStore } from './store';
import { useSkillLoop } from './hooks/useSkillLoop';
import { useCombatLoop } from './hooks/useCombatLoop';
import { useOfflineProgress } from './hooks/useOfflineProgress';
import { activeAdapter } from './store/middleware/persistence';
import { AUTOSAVE_INTERVAL_MS, SAVE_VERSION } from './utils/constants';

import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import NotificationToast from './components/layout/NotificationToast';
import SkillPage from './components/skills/SkillPage';
import CombatPage from './components/combat/CombatPage';
import InventoryPage from './components/inventory/InventoryPage';
import ShopPage from './components/shop/ShopPage';
import OfflineModal from './components/OfflineModal';

import type { SkillId, OfflineProgressResult } from './types/game';
import { SKILLS } from './data/skills';

const SKILL_IDS = SKILLS.map(s => s.id) as string[];

export default function App() {
  // Only subscribe to the single primitive needed for routing
  const activeTab = useStore(s => s.meta.activeTab);

  const [offlineResult, setOfflineResult] = useState<OfflineProgressResult | null>(null);

  const { ready } = useOfflineProgress((result) => {
    setOfflineResult(result);
  });

  useSkillLoop();
  useCombatLoop();

  // Read store state at save-time, not at render-time, to avoid subscribing to the entire tree
  useEffect(() => {
    if (!ready) return;
    const interval = setInterval(async () => {
      const state = useStore.getState();
      const now = Date.now();
      await activeAdapter.save({
        version: SAVE_VERSION,
        savedAt: now,
        skills: state.skills,
        combat: state.combat,
        inventory: state.inventory,
        meta: state.meta,
      });
      state.setLastSavedAt(now);
    }, AUTOSAVE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [ready]);

  if (!ready) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-gray-400 text-sm">Loading...</div>
      </div>
    );
  }

  const renderPage = () => {
    if (SKILL_IDS.includes(activeTab)) {
      return <SkillPage skillId={activeTab as SkillId} />;
    }
    switch (activeTab) {
      case 'combat': return <CombatPage />;
      case 'inventory': return <InventoryPage />;
      case 'shop': return <ShopPage />;
      default: return <SkillPage skillId="woodcutting" />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-900 text-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
      <NotificationToast />
      {offlineResult && (
        <OfflineModal result={offlineResult} onClose={() => setOfflineResult(null)} />
      )}
    </div>
  );
}
