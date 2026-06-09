import type { StateCreator } from 'zustand';
import type { InventoryState, EquipSlot } from '../../types/game';
import { ITEMS } from '../../data/items';

function defaultInventoryState(): InventoryState {
  return {
    bank: {},
    equipped: { weapon: null, shield: null, helmet: null, body: null, legs: null },
    gold: 0,
    bankCapacity: 200,
  };
}

export interface InventorySlice {
  inventory: InventoryState;
  addItems: (items: Record<string, number>) => void;
  removeItem: (itemId: string, qty: number) => boolean;
  addGold: (amount: number) => void;
  spendGold: (amount: number) => boolean;
  equipItem: (itemId: string) => void;
  unequipItem: (slot: EquipSlot) => void;
  loadInventoryState: (state: InventoryState) => void;
}

export const createInventorySlice: StateCreator<InventorySlice, [], [], InventorySlice> = (set, get) => ({
  inventory: defaultInventoryState(),

  addItems(items) {
    set(s => {
      const bank = { ...s.inventory.bank };
      for (const [id, qty] of Object.entries(items)) {
        bank[id] = (bank[id] ?? 0) + qty;
      }
      return { inventory: { ...s.inventory, bank } };
    });
  },

  removeItem(itemId, qty) {
    const current = get().inventory.bank[itemId] ?? 0;
    if (current < qty) return false;
    set(s => {
      const bank = { ...s.inventory.bank };
      bank[itemId] = current - qty;
      if (bank[itemId] <= 0) delete bank[itemId];
      return { inventory: { ...s.inventory, bank } };
    });
    return true;
  },

  addGold(amount) {
    set(s => ({ inventory: { ...s.inventory, gold: s.inventory.gold + amount } }));
  },

  spendGold(amount) {
    const gold = get().inventory.gold;
    if (gold < amount) return false;
    set(s => ({ inventory: { ...s.inventory, gold: s.inventory.gold - amount } }));
    return true;
  },

  equipItem(itemId) {
    const item = ITEMS[itemId];
    if (!item?.equipSlot) return;
    const slot = item.equipSlot;
    set(s => {
      const bank = { ...s.inventory.bank };
      const qty = bank[itemId] ?? 0;
      if (qty <= 0) return s;

      // Return currently equipped item to bank
      const currently = s.inventory.equipped[slot];
      if (currently) bank[currently] = (bank[currently] ?? 0) + 1;

      // Remove new item from bank
      if (qty > 1) bank[itemId] = qty - 1;
      else delete bank[itemId];

      return {
        inventory: {
          ...s.inventory,
          bank,
          equipped: { ...s.inventory.equipped, [slot]: itemId },
        },
      };
    });
  },

  unequipItem(slot) {
    set(s => {
      const itemId = s.inventory.equipped[slot];
      if (!itemId) return s;
      const bank = { ...s.inventory.bank };
      bank[itemId] = (bank[itemId] ?? 0) + 1;
      return {
        inventory: {
          ...s.inventory,
          bank,
          equipped: { ...s.inventory.equipped, [slot]: null },
        },
      };
    });
  },

  loadInventoryState(state) {
    set({ inventory: state });
  },
});
