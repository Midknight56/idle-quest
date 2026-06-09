import type { SkillDefinition } from '../types/game';

export const SKILLS: SkillDefinition[] = [
  {
    id: 'woodcutting',
    name: 'Woodcutting',
    icon: '🪓',
    actions: [
      { id: 'chop_normal', name: 'Normal Tree', levelRequired: 1, intervalMs: 3000, xpReward: 25, icon: '🌳', products: [{ itemId: 'logs', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'chop_oak', name: 'Oak Tree', levelRequired: 15, intervalMs: 4000, xpReward: 37, icon: '🌳', products: [{ itemId: 'oak_logs', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'chop_willow', name: 'Willow Tree', levelRequired: 30, intervalMs: 5000, xpReward: 67, icon: '🌳', products: [{ itemId: 'willow_logs', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'chop_maple', name: 'Maple Tree', levelRequired: 45, intervalMs: 6000, xpReward: 100, icon: '🌳', products: [{ itemId: 'maple_logs', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'chop_yew', name: 'Yew Tree', levelRequired: 60, intervalMs: 7000, xpReward: 175, icon: '🌲', products: [{ itemId: 'yew_logs', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
    ],
  },
  {
    id: 'mining',
    name: 'Mining',
    icon: '⛏️',
    actions: [
      { id: 'mine_copper', name: 'Copper Rock', levelRequired: 1, intervalMs: 3000, xpReward: 17, icon: '🪨', products: [{ itemId: 'copper_ore', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'mine_tin', name: 'Tin Rock', levelRequired: 1, intervalMs: 3000, xpReward: 17, icon: '🪨', products: [{ itemId: 'tin_ore', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'mine_iron', name: 'Iron Rock', levelRequired: 15, intervalMs: 4000, xpReward: 35, icon: '🪨', products: [{ itemId: 'iron_ore', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'mine_coal', name: 'Coal Rock', levelRequired: 30, intervalMs: 4500, xpReward: 50, icon: '🪨', products: [{ itemId: 'coal_ore', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'mine_gold', name: 'Gold Rock', levelRequired: 40, intervalMs: 5000, xpReward: 65, icon: '🪨', products: [{ itemId: 'gold_ore', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'mine_mithril', name: 'Mithril Rock', levelRequired: 55, intervalMs: 6000, xpReward: 80, icon: '🪨', products: [{ itemId: 'mithril_ore', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
    ],
  },
  {
    id: 'fishing',
    name: 'Fishing',
    icon: '🎣',
    actions: [
      { id: 'fish_shrimp', name: 'Shrimp', levelRequired: 1, intervalMs: 3000, xpReward: 10, icon: '🦐', products: [{ itemId: 'raw_shrimp', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'fish_trout', name: 'Trout', levelRequired: 20, intervalMs: 4000, xpReward: 50, icon: '🐟', products: [{ itemId: 'raw_trout', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'fish_salmon', name: 'Salmon', levelRequired: 30, intervalMs: 5000, xpReward: 70, icon: '🐟', products: [{ itemId: 'raw_salmon', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'fish_lobster', name: 'Lobster', levelRequired: 40, intervalMs: 6000, xpReward: 90, icon: '🦞', products: [{ itemId: 'raw_lobster', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
      { id: 'fish_swordfish', name: 'Swordfish', levelRequired: 50, intervalMs: 7000, xpReward: 100, icon: '🐡', products: [{ itemId: 'raw_swordfish', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [] },
    ],
  },
  {
    id: 'cooking',
    name: 'Cooking',
    icon: '🍳',
    actions: [
      { id: 'cook_shrimp', name: 'Cook Shrimp', levelRequired: 1, intervalMs: 2500, xpReward: 30, icon: '🍤', products: [{ itemId: 'shrimp', quantityMin: 1, quantityMax: 1, chance: 0.9 }], requirements: [{ type: 'item', itemId: 'raw_shrimp', quantity: 1, consume: true }] },
      { id: 'cook_trout', name: 'Cook Trout', levelRequired: 15, intervalMs: 3000, xpReward: 70, icon: '🍗', products: [{ itemId: 'trout', quantityMin: 1, quantityMax: 1, chance: 0.85 }], requirements: [{ type: 'item', itemId: 'raw_trout', quantity: 1, consume: true }] },
      { id: 'cook_salmon', name: 'Cook Salmon', levelRequired: 25, intervalMs: 3500, xpReward: 90, icon: '🍗', products: [{ itemId: 'salmon', quantityMin: 1, quantityMax: 1, chance: 0.8 }], requirements: [{ type: 'item', itemId: 'raw_salmon', quantity: 1, consume: true }] },
      { id: 'cook_lobster', name: 'Cook Lobster', levelRequired: 40, intervalMs: 4000, xpReward: 120, icon: '🍗', products: [{ itemId: 'lobster', quantityMin: 1, quantityMax: 1, chance: 0.75 }], requirements: [{ type: 'item', itemId: 'raw_lobster', quantity: 1, consume: true }] },
      { id: 'cook_swordfish', name: 'Cook Swordfish', levelRequired: 45, intervalMs: 4500, xpReward: 140, icon: '🍗', products: [{ itemId: 'swordfish', quantityMin: 1, quantityMax: 1, chance: 0.7 }], requirements: [{ type: 'item', itemId: 'raw_swordfish', quantity: 1, consume: true }] },
    ],
  },
  {
    id: 'smithing',
    name: 'Smithing',
    icon: '🔨',
    actions: [
      { id: 'smelt_bronze', name: 'Bronze Bar', levelRequired: 1, intervalMs: 3000, xpReward: 12, icon: '🔩', products: [{ itemId: 'bronze_bar', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [{ type: 'item', itemId: 'copper_ore', quantity: 1, consume: true }, { type: 'item', itemId: 'tin_ore', quantity: 1, consume: true }] },
      { id: 'smelt_iron', name: 'Iron Bar', levelRequired: 15, intervalMs: 4000, xpReward: 25, icon: '🔩', products: [{ itemId: 'iron_bar', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [{ type: 'item', itemId: 'iron_ore', quantity: 1, consume: true }] },
      { id: 'smelt_gold', name: 'Gold Bar', levelRequired: 40, intervalMs: 4500, xpReward: 55, icon: '🔩', products: [{ itemId: 'gold_bar', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [{ type: 'item', itemId: 'gold_ore', quantity: 1, consume: true }] },
      { id: 'smelt_mithril', name: 'Mithril Bar', levelRequired: 50, intervalMs: 5000, xpReward: 80, icon: '🔩', products: [{ itemId: 'mithril_bar', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [{ type: 'item', itemId: 'mithril_ore', quantity: 2, consume: true }, { type: 'item', itemId: 'coal_ore', quantity: 4, consume: true }] },
      { id: 'forge_bronze_sword', name: 'Bronze Sword', levelRequired: 5, intervalMs: 5000, xpReward: 40, icon: '⚔️', products: [{ itemId: 'bronze_sword', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [{ type: 'item', itemId: 'bronze_bar', quantity: 2, consume: true }] },
      { id: 'forge_iron_sword', name: 'Iron Sword', levelRequired: 25, intervalMs: 6000, xpReward: 80, icon: '⚔️', products: [{ itemId: 'iron_sword', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [{ type: 'item', itemId: 'iron_bar', quantity: 3, consume: true }] },
      { id: 'forge_mithril_sword', name: 'Mithril Sword', levelRequired: 55, intervalMs: 7000, xpReward: 150, icon: '⚔️', products: [{ itemId: 'mithril_sword', quantityMin: 1, quantityMax: 1, chance: 1 }], requirements: [{ type: 'item', itemId: 'mithril_bar', quantity: 4, consume: true }] },
    ],
  },
];

export const SKILLS_MAP: Record<string, SkillDefinition> = Object.fromEntries(SKILLS.map(s => [s.id, s]));
