import { useEffect, useRef } from 'react';
import { useStore } from '../store';
import { addTickListener } from '../engine/gameLoop';
import { tickSkill } from '../engine/tickSkill';
import { SKILLS_MAP } from '../data/skills';
import { levelFromXp } from '../data/xpTable';
import type { SkillId } from '../types/game';

export function useSkillLoop(): void {
  // Keep a ref to the latest store state to avoid stale closures in the tick listener
  const storeRef = useRef(useStore.getState());

  useEffect(() => {
    const unsub = useStore.subscribe(state => { storeRef.current = state; });

    const removeTick = addTickListener((deltaMs) => {
      const state = storeRef.current;
      const { skills, inventory } = state;

      for (const skillId of Object.keys(skills.active) as SkillId[]) {
        const actionId = skills.active[skillId];
        if (!actionId) continue;

        const skillDef = SKILLS_MAP[skillId];
        if (!skillDef) continue;

        const actionDef = skillDef.actions.find(a => a.id === actionId);
        if (!actionDef) continue;

        const playerLevel = levelFromXp(skills.xp[skillId] ?? 0);
        if (playerLevel < actionDef.levelRequired) {
          state.stopSkillAction(skillId);
          continue;
        }

        const progress = skills.progress[skillId];
        const elapsed = progress?.elapsed ?? 0;

        const result = tickSkill(elapsed, inventory.bank, deltaMs, actionDef);

        if (result.shouldStop) {
          state.stopSkillAction(skillId);
          state.pushNotification({ message: `${skillDef.name} stopped: out of materials.`, type: 'warning' });
          continue;
        }

        if (result.completed) {
          const prevLevel = levelFromXp(skills.xp[skillId] ?? 0);
          state.completeSkillAction(skillId, result.xpGained, result.newElapsed, actionDef.intervalMs);
          state.addItems(result.itemsGained);

          const newLevel = levelFromXp((skills.xp[skillId] ?? 0) + result.xpGained);
          if (newLevel > prevLevel) {
            state.pushNotification({ message: `${skillDef.name} level up! Level ${newLevel}`, type: 'levelup' });
          }
        } else {
          state.tickSkillProgress(skillId, result.newElapsed);
        }
      }
    });

    return () => {
      removeTick();
      unsub();
    };
  }, []);
}
