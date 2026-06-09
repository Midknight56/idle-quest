import type { StateCreator } from 'zustand';
import type { CombatState, CombatLogEntry, CombatSkillId } from '../../types/game';
import { MONSTERS_MAP } from '../../data/monsters';
import { MAX_COMBAT_LOG, PLAYER_BASE_HP } from '../../utils/constants';
import { levelFromXp } from '../../data/xpTable';

function defaultCombatState(): CombatState {
  return {
    active: false,
    monsterId: null,
    monsterHp: 0,
    playerHp: PLAYER_BASE_HP,
    playerMaxHp: PLAYER_BASE_HP,
    playerAttackTimer: 0,
    monsterAttackTimer: 0,
    log: [],
    xp: { attack: 0, strength: 0, defence: 0, hitpoints: 0 },
  };
}

export interface CombatSlice {
  combat: CombatState;
  startCombat: (monsterId: string) => void;
  stopCombat: () => void;
  setCombatState: (partial: Partial<CombatState>) => void;
  addCombatLog: (entry: Omit<CombatLogEntry, 'timestamp'>) => void;
  addCombatXp: (xp: Partial<Record<CombatSkillId, number>>) => void;
  respawnPlayer: () => void;
  loadCombatState: (state: CombatState) => void;
  getCombatLevel: (skill: CombatSkillId) => number;
  getPlayerMaxHp: () => number;
}

export const createCombatSlice: StateCreator<CombatSlice, [], [], CombatSlice> = (set, get) => ({
  combat: defaultCombatState(),

  startCombat(monsterId) {
    const monster = MONSTERS_MAP[monsterId];
    if (!monster) return;
    set(s => ({
      combat: {
        ...s.combat,
        active: true,
        monsterId,
        monsterHp: monster.maxHp,
        playerAttackTimer: 0,
        monsterAttackTimer: 0,
      },
    }));
  },

  stopCombat() {
    set(s => ({ combat: { ...s.combat, active: false } }));
  },

  setCombatState(partial) {
    set(s => ({ combat: { ...s.combat, ...partial } }));
  },

  addCombatLog(entry) {
    set(s => {
      const log = [{ ...entry, timestamp: Date.now() }, ...s.combat.log].slice(0, MAX_COMBAT_LOG);
      return { combat: { ...s.combat, log } };
    });
  },

  addCombatXp(xp) {
    set(s => {
      const newXp = { ...s.combat.xp };
      for (const [skill, amount] of Object.entries(xp) as [CombatSkillId, number][]) {
        newXp[skill] = (newXp[skill] ?? 0) + amount;
      }
      const newMaxHp = Math.floor(10 + levelFromXp(newXp.hitpoints) * 1.5);
      return {
        combat: {
          ...s.combat,
          xp: newXp,
          playerMaxHp: newMaxHp,
        },
      };
    });
  },

  respawnPlayer() {
    set(s => ({
      combat: {
        ...s.combat,
        active: false,
        playerHp: s.combat.playerMaxHp,
        playerAttackTimer: 0,
        monsterAttackTimer: 0,
      },
    }));
  },

  loadCombatState(state) {
    set({ combat: { ...state, active: false } });
  },

  getCombatLevel(skill) {
    return levelFromXp(get().combat.xp[skill] ?? 0);
  },

  getPlayerMaxHp() {
    return get().combat.playerMaxHp;
  },
});
