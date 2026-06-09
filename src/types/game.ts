// ─── Enums ────────────────────────────────────────────────────────────────────

export type SkillId = 'woodcutting' | 'mining' | 'fishing' | 'cooking' | 'smithing';
export type CombatSkillId = 'attack' | 'strength' | 'defence' | 'hitpoints';
export type ItemCategory = 'resource' | 'food' | 'weapon' | 'armour' | 'bar' | 'ore' | 'log' | 'fish';
export type EquipSlot = 'weapon' | 'shield' | 'helmet' | 'body' | 'legs';

// ─── Items ────────────────────────────────────────────────────────────────────

export interface CombatStats {
  attackBonus: number;
  strengthBonus: number;
  defenceBonus: number;
}

export interface ItemDefinition {
  id: string;
  name: string;
  description: string;
  category: ItemCategory;
  sellPrice: number;
  buyPrice: number | null;
  stackable: boolean;
  equipSlot: EquipSlot | null;
  stats: CombatStats | null;
  icon: string;
}

// ─── Skill Actions ────────────────────────────────────────────────────────────

export interface LootEntry {
  itemId: string;
  quantityMin: number;
  quantityMax: number;
  chance: number;
}

export interface ActionRequirement {
  type: 'item';
  itemId: string;
  quantity: number;
  consume: boolean;
}

export interface SkillAction {
  id: string;
  name: string;
  levelRequired: number;
  intervalMs: number;
  xpReward: number;
  products: LootEntry[];
  requirements: ActionRequirement[];
  icon: string;
}

export interface SkillDefinition {
  id: SkillId;
  name: string;
  icon: string;
  actions: SkillAction[];
}

// ─── Monsters ─────────────────────────────────────────────────────────────────

export interface MonsterDefinition {
  id: string;
  name: string;
  icon: string;
  combatLevel: number;
  hp: number;
  maxHp: number;
  attackSpeed: number;
  maxHit: number;
  attackLevel: number;
  defenceLevel: number;
  lootTable: LootEntry[];
  xpReward: Record<CombatSkillId, number>;
}

// ─── Shop ─────────────────────────────────────────────────────────────────────

export interface ShopItem {
  itemId: string;
  price: number;
  stock: number | null;
}

// ─── Store State ──────────────────────────────────────────────────────────────

export interface SkillProgress {
  elapsed: number;
  total: number;
}

export interface SkillsState {
  active: Partial<Record<SkillId, string | null>>;
  progress: Partial<Record<SkillId, SkillProgress>>;
  xp: Record<SkillId, number>;
  masteryXp: Partial<Record<SkillId, Record<string, number>>>;
}

export interface CombatState {
  active: boolean;
  monsterId: string | null;
  monsterHp: number;
  playerHp: number;
  playerMaxHp: number;
  playerAttackTimer: number;
  monsterAttackTimer: number;
  log: CombatLogEntry[];
  xp: Record<CombatSkillId, number>;
}

export interface CombatLogEntry {
  text: string;
  timestamp: number;
  type: 'player_hit' | 'monster_hit' | 'player_miss' | 'monster_miss' | 'monster_death' | 'player_death' | 'info';
}

export interface InventoryState {
  bank: Record<string, number>;
  equipped: Record<EquipSlot, string | null>;
  gold: number;
  bankCapacity: number;
}

export interface MetaState {
  activeTab: string;
  lastSavedAt: number;
  version: number;
  notifications: Notification[];
}

export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'levelup';
  timestamp: number;
}

// ─── Save System ──────────────────────────────────────────────────────────────

export interface SaveEnvelope {
  version: number;
  savedAt: number;
  skills: SkillsState;
  combat: CombatState;
  inventory: InventoryState;
  meta: MetaState;
}

// ─── Engine Results ───────────────────────────────────────────────────────────

export interface SkillTickResult {
  completed: boolean;
  shouldStop: boolean;
  stopReason?: string;
  xpGained: number;
  itemsGained: Record<string, number>;
  newElapsed: number;
}

export interface CombatTickResult {
  monsterHp: number;
  playerHp: number;
  playerAttackTimer: number;
  monsterAttackTimer: number;
  events: CombatTickEvent[];
  monsterDead: boolean;
  playerDead: boolean;
}

export interface CombatTickEvent {
  type: 'player_attack' | 'monster_attack' | 'player_miss' | 'monster_miss';
  damage: number;
}

export interface OfflineSkillResult {
  skillId: SkillId;
  completions: number;
  xpGained: number;
  itemsGained: Record<string, number>;
  newElapsed: number;
}

export interface OfflineProgressResult {
  awayMs: number;
  skillResults: OfflineSkillResult[];
  totalItems: Record<string, number>;
}
