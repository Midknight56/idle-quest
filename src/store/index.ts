import { create } from 'zustand';
import { createSkillsSlice, type SkillsSlice } from './slices/skillsSlice';
import { createCombatSlice, type CombatSlice } from './slices/combatSlice';
import { createInventorySlice, type InventorySlice } from './slices/inventorySlice';
import { createMetaSlice, type MetaSlice } from './slices/metaSlice';

export type GameStore = SkillsSlice & CombatSlice & InventorySlice & MetaSlice;

export const useStore = create<GameStore>((...args) => ({
  ...createSkillsSlice(...args),
  ...createCombatSlice(...args),
  ...createInventorySlice(...args),
  ...createMetaSlice(...args),
}));
