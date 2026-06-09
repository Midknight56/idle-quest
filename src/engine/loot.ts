import type { LootEntry } from '../types/game';

export function rollLoot(products: LootEntry[]): Record<string, number> {
  const result: Record<string, number> = {};
  for (const entry of products) {
    if (Math.random() < entry.chance) {
      const qty = entry.quantityMin === entry.quantityMax
        ? entry.quantityMin
        : entry.quantityMin + Math.floor(Math.random() * (entry.quantityMax - entry.quantityMin + 1));
      result[entry.itemId] = (result[entry.itemId] ?? 0) + qty;
    }
  }
  return result;
}

export function rollLootBatch(products: LootEntry[], times: number): Record<string, number> {
  const result: Record<string, number> = {};
  for (let i = 0; i < times; i++) {
    const roll = rollLoot(products);
    for (const [itemId, qty] of Object.entries(roll)) {
      result[itemId] = (result[itemId] ?? 0) + qty;
    }
  }
  return result;
}
