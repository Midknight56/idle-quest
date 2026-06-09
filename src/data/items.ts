import type { ItemDefinition } from '../types/game';

export const ITEMS: Record<string, ItemDefinition> = {
  // ─── Logs ───────────────────────────────────────────────────────────────────
  logs: { id: 'logs', name: 'Logs', description: 'Basic logs from a normal tree.', category: 'log', sellPrice: 5, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🪵' },
  oak_logs: { id: 'oak_logs', name: 'Oak Logs', description: 'Logs from an oak tree.', category: 'log', sellPrice: 12, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🪵' },
  willow_logs: { id: 'willow_logs', name: 'Willow Logs', description: 'Logs from a willow tree.', category: 'log', sellPrice: 22, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🪵' },
  maple_logs: { id: 'maple_logs', name: 'Maple Logs', description: 'Logs from a maple tree.', category: 'log', sellPrice: 40, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🪵' },
  yew_logs: { id: 'yew_logs', name: 'Yew Logs', description: 'Logs from a yew tree.', category: 'log', sellPrice: 75, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🪵' },

  // ─── Ores ────────────────────────────────────────────────────────────────────
  copper_ore: { id: 'copper_ore', name: 'Copper Ore', description: 'A piece of copper ore.', category: 'ore', sellPrice: 6, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🪨' },
  tin_ore: { id: 'tin_ore', name: 'Tin Ore', description: 'A piece of tin ore.', category: 'ore', sellPrice: 6, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🪨' },
  iron_ore: { id: 'iron_ore', name: 'Iron Ore', description: 'A piece of iron ore.', category: 'ore', sellPrice: 15, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🪨' },
  coal_ore: { id: 'coal_ore', name: 'Coal', description: 'A lump of coal.', category: 'ore', sellPrice: 30, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🪨' },
  gold_ore: { id: 'gold_ore', name: 'Gold Ore', description: 'A chunk of gold ore.', category: 'ore', sellPrice: 50, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🪨' },
  mithril_ore: { id: 'mithril_ore', name: 'Mithril Ore', description: 'A chunk of mithril ore.', category: 'ore', sellPrice: 90, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🪨' },

  // ─── Bars ────────────────────────────────────────────────────────────────────
  bronze_bar: { id: 'bronze_bar', name: 'Bronze Bar', description: 'A bar of bronze metal.', category: 'bar', sellPrice: 20, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🔩' },
  iron_bar: { id: 'iron_bar', name: 'Iron Bar', description: 'A bar of iron metal.', category: 'bar', sellPrice: 40, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🔩' },
  gold_bar: { id: 'gold_bar', name: 'Gold Bar', description: 'A bar of gold metal.', category: 'bar', sellPrice: 120, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🔩' },
  mithril_bar: { id: 'mithril_bar', name: 'Mithril Bar', description: 'A bar of mithril metal.', category: 'bar', sellPrice: 220, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🔩' },

  // ─── Raw Fish ────────────────────────────────────────────────────────────────
  raw_shrimp: { id: 'raw_shrimp', name: 'Raw Shrimp', description: 'Fresh shrimp from the sea.', category: 'fish', sellPrice: 5, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🦐' },
  raw_trout: { id: 'raw_trout', name: 'Raw Trout', description: 'A raw trout.', category: 'fish', sellPrice: 20, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🐟' },
  raw_salmon: { id: 'raw_salmon', name: 'Raw Salmon', description: 'A raw salmon.', category: 'fish', sellPrice: 40, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🐟' },
  raw_lobster: { id: 'raw_lobster', name: 'Raw Lobster', description: 'A raw lobster.', category: 'fish', sellPrice: 60, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🦞' },
  raw_swordfish: { id: 'raw_swordfish', name: 'Raw Swordfish', description: 'A raw swordfish.', category: 'fish', sellPrice: 100, buyPrice: null, stackable: true, equipSlot: null, stats: null, icon: '🐡' },

  // ─── Cooked Food ─────────────────────────────────────────────────────────────
  shrimp: { id: 'shrimp', name: 'Shrimp', description: 'Cooked shrimp. Restores 3 HP.', category: 'food', sellPrice: 10, buyPrice: 15, stackable: true, equipSlot: null, stats: null, icon: '🍤' },
  trout: { id: 'trout', name: 'Trout', description: 'Cooked trout. Restores 8 HP.', category: 'food', sellPrice: 35, buyPrice: 50, stackable: true, equipSlot: null, stats: null, icon: '🍗' },
  salmon: { id: 'salmon', name: 'Salmon', description: 'Cooked salmon. Restores 14 HP.', category: 'food', sellPrice: 60, buyPrice: 85, stackable: true, equipSlot: null, stats: null, icon: '🍗' },
  lobster: { id: 'lobster', name: 'Lobster', description: 'Cooked lobster. Restores 22 HP.', category: 'food', sellPrice: 100, buyPrice: 140, stackable: true, equipSlot: null, stats: null, icon: '🍗' },
  swordfish: { id: 'swordfish', name: 'Swordfish', description: 'Cooked swordfish. Restores 32 HP.', category: 'food', sellPrice: 160, buyPrice: 220, stackable: true, equipSlot: null, stats: null, icon: '🍗' },

  // ─── Weapons ─────────────────────────────────────────────────────────────────
  bronze_sword: { id: 'bronze_sword', name: 'Bronze Sword', description: 'A basic bronze sword.', category: 'weapon', sellPrice: 30, buyPrice: 60, stackable: false, equipSlot: 'weapon', stats: { attackBonus: 4, strengthBonus: 3, defenceBonus: 0 }, icon: '⚔️' },
  iron_sword: { id: 'iron_sword', name: 'Iron Sword', description: 'A sturdy iron sword.', category: 'weapon', sellPrice: 100, buyPrice: 200, stackable: false, equipSlot: 'weapon', stats: { attackBonus: 8, strengthBonus: 7, defenceBonus: 0 }, icon: '⚔️' },
  mithril_sword: { id: 'mithril_sword', name: 'Mithril Sword', description: 'A sharp mithril sword.', category: 'weapon', sellPrice: 350, buyPrice: 700, stackable: false, equipSlot: 'weapon', stats: { attackBonus: 18, strengthBonus: 16, defenceBonus: 0 }, icon: '⚔️' },

  // ─── Armour ───────────────────────────────────────────────────────────────────
  bronze_helmet: { id: 'bronze_helmet', name: 'Bronze Helmet', description: 'A basic bronze helmet.', category: 'armour', sellPrice: 25, buyPrice: 50, stackable: false, equipSlot: 'helmet', stats: { attackBonus: 0, strengthBonus: 0, defenceBonus: 5 }, icon: '⛑️' },
  bronze_body: { id: 'bronze_body', name: 'Bronze Body', description: 'A basic bronze chestplate.', category: 'armour', sellPrice: 50, buyPrice: 100, stackable: false, equipSlot: 'body', stats: { attackBonus: 0, strengthBonus: 0, defenceBonus: 10 }, icon: '🛡️' },
  iron_helmet: { id: 'iron_helmet', name: 'Iron Helmet', description: 'An iron helmet.', category: 'armour', sellPrice: 80, buyPrice: 160, stackable: false, equipSlot: 'helmet', stats: { attackBonus: 0, strengthBonus: 0, defenceBonus: 10 }, icon: '⛑️' },
  iron_body: { id: 'iron_body', name: 'Iron Body', description: 'An iron chestplate.', category: 'armour', sellPrice: 150, buyPrice: 300, stackable: false, equipSlot: 'body', stats: { attackBonus: 0, strengthBonus: 0, defenceBonus: 20 }, icon: '🛡️' },
  mithril_body: { id: 'mithril_body', name: 'Mithril Body', description: 'A mithril chestplate.', category: 'armour', sellPrice: 500, buyPrice: 1000, stackable: false, equipSlot: 'body', stats: { attackBonus: 0, strengthBonus: 0, defenceBonus: 40 }, icon: '🛡️' },
};

export const FOOD_HEAL: Record<string, number> = {
  shrimp: 3,
  trout: 8,
  salmon: 14,
  lobster: 22,
  swordfish: 32,
};
