import { useEffect, useState } from 'react';
import { useStore } from '../store';
import { activeAdapter } from '../store/middleware/persistence';
import { calculateOfflineProgress } from '../engine/offlineProgress';
import { startLoop } from '../engine/gameLoop';
import { SKILLS } from '../data/skills';
import { levelFromXp } from '../data/xpTable';
import type { OfflineProgressResult } from '../types/game';

export function useOfflineProgress(onResult: (result: OfflineProgressResult) => void): { ready: boolean } {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    activeAdapter.load().then(save => {
      if (cancelled) return;

      const store = useStore.getState();

      if (save) {
        // Apply saved state
        store.loadSkillsState(save.skills);
        store.loadCombatState(save.combat);
        store.loadInventoryState(save.inventory);
        store.loadMetaState(save.meta);

        const awayMs = Date.now() - save.savedAt;
        if (awayMs > 5000) {
          const result = calculateOfflineProgress(save.skills, save.inventory, awayMs);

          // Apply offline skill gains
          for (const sr of result.skillResults) {
            const skillDef = SKILLS.find(s => s.id === sr.skillId);
            const actionId = save.skills.active[sr.skillId];
            const actionDef = skillDef?.actions.find(a => a.id === actionId);

            const prevLevel = levelFromXp(save.skills.xp[sr.skillId] ?? 0);
            store.addSkillXp(sr.skillId, sr.xpGained);
            store.addItems(sr.itemsGained);

            if (actionDef) {
              store.tickSkillProgress(sr.skillId, sr.newElapsed);
            }

            const newLevel = levelFromXp((save.skills.xp[sr.skillId] ?? 0) + sr.xpGained);
            if (newLevel > prevLevel) {
              store.pushNotification({ message: `${skillDef?.name} levelled up to ${newLevel}!`, type: 'levelup' });
            }
          }

          if (result.skillResults.length > 0) {
            onResult(result);
          }
        }
      }

      startLoop();
      setReady(true);
    }).catch(() => {
      if (!cancelled) {
        startLoop();
        setReady(true);
      }
    });

    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ready };
}
