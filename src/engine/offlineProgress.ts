import type { SkillsState, InventoryState, OfflineProgressResult, OfflineSkillResult, SkillId } from '../types/game';
import { SKILLS_MAP } from '../data/skills';
import { rollLootBatch } from './loot';
import { MAX_OFFLINE_MS } from '../utils/constants';

export function calculateOfflineProgress(
  skills: SkillsState,
  inventory: InventoryState,
  rawAwayMs: number,
): OfflineProgressResult {
  const awayMs = Math.min(rawAwayMs, MAX_OFFLINE_MS);
  const skillResults: OfflineSkillResult[] = [];
  const totalItems: Record<string, number> = {};

  const bank = { ...inventory.bank };

  for (const [skillId, actionId] of Object.entries(skills.active)) {
    if (!actionId) continue;

    const skillDef = SKILLS_MAP[skillId];
    if (!skillDef) continue;

    const actionDef = skillDef.actions.find(a => a.id === actionId);
    if (!actionDef) continue;

    const progress = skills.progress[skillId as SkillId];
    const elapsed = progress?.elapsed ?? 0;

    const totalMs = awayMs + elapsed;
    const completions = Math.floor(totalMs / actionDef.intervalMs);
    const newElapsed = totalMs % actionDef.intervalMs;

    if (completions === 0) continue;

    // For consuming skills, cap by available materials
    let effectiveCompletions = completions;
    for (const req of actionDef.requirements) {
      if (req.consume) {
        const available = bank[req.itemId] ?? 0;
        const possible = Math.floor(available / req.quantity);
        effectiveCompletions = Math.min(effectiveCompletions, possible);
      }
    }
    if (effectiveCompletions <= 0) continue;

    // Deduct consumed materials from the tracked bank
    for (const req of actionDef.requirements) {
      if (req.consume) {
        bank[req.itemId] = (bank[req.itemId] ?? 0) - req.quantity * effectiveCompletions;
      }
    }

    const itemsGained = rollLootBatch(actionDef.products, effectiveCompletions);
    for (const [id, qty] of Object.entries(itemsGained)) {
      totalItems[id] = (totalItems[id] ?? 0) + qty;
      bank[id] = (bank[id] ?? 0) + qty;
    }

    skillResults.push({
      skillId: skillId as SkillId,
      completions: effectiveCompletions,
      xpGained: actionDef.xpReward * effectiveCompletions,
      itemsGained,
      newElapsed,
    });
  }

  return { awayMs, skillResults, totalItems };
}
