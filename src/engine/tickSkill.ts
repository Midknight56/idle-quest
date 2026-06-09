import type { SkillAction, SkillTickResult } from '../types/game';
import { rollLoot } from './loot';

export function tickSkill(
  elapsed: number,
  bank: Record<string, number>,
  deltaMs: number,
  actionDef: SkillAction,
): SkillTickResult {
  // Check that all consumed requirements are available
  for (const req of actionDef.requirements) {
    if (req.consume && (bank[req.itemId] ?? 0) < req.quantity) {
      return { completed: false, shouldStop: true, stopReason: `out_of_${req.itemId}`, xpGained: 0, itemsGained: {}, newElapsed: elapsed };
    }
  }

  const newElapsed = elapsed + deltaMs;
  if (newElapsed < actionDef.intervalMs) {
    return { completed: false, shouldStop: false, xpGained: 0, itemsGained: {}, newElapsed };
  }

  const itemsGained = rollLoot(actionDef.products);
  return {
    completed: true,
    shouldStop: false,
    xpGained: actionDef.xpReward,
    itemsGained,
    newElapsed: newElapsed - actionDef.intervalMs,
  };
}
