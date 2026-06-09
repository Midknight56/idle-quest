import type { StateCreator } from 'zustand';
import type { SkillsState, SkillId } from '../../types/game';
import { SKILLS } from '../../data/skills';
import { levelFromXp } from '../../data/xpTable';

const ALL_SKILL_IDS = SKILLS.map(s => s.id);

function defaultSkillsState(): SkillsState {
  return {
    active: Object.fromEntries(ALL_SKILL_IDS.map(id => [id, null])),
    progress: {},
    xp: Object.fromEntries(ALL_SKILL_IDS.map(id => [id, 0])) as Record<SkillId, number>,
    masteryXp: {},
  };
}

export interface SkillsSlice {
  skills: SkillsState;
  startSkillAction: (skillId: SkillId, actionId: string, intervalMs: number) => void;
  stopSkillAction: (skillId: SkillId) => void;
  tickSkillProgress: (skillId: SkillId, deltaElapsed: number) => void;
  completeSkillAction: (skillId: SkillId, xpGained: number, newElapsed: number, intervalMs: number) => void;
  addSkillXp: (skillId: SkillId, xp: number) => void;
  loadSkillsState: (state: SkillsState) => void;
  getSkillLevel: (skillId: SkillId) => number;
}

export const createSkillsSlice: StateCreator<SkillsSlice, [], [], SkillsSlice> = (set, get) => ({
  skills: defaultSkillsState(),

  startSkillAction(skillId, actionId, intervalMs) {
    set(s => ({
      skills: {
        ...s.skills,
        active: { ...s.skills.active, [skillId]: actionId },
        progress: { ...s.skills.progress, [skillId]: { elapsed: 0, total: intervalMs } },
      },
    }));
  },

  stopSkillAction(skillId) {
    set(s => ({
      skills: {
        ...s.skills,
        active: { ...s.skills.active, [skillId]: null },
        progress: { ...s.skills.progress, [skillId]: { elapsed: 0, total: 0 } },
      },
    }));
  },

  tickSkillProgress(skillId, deltaElapsed) {
    set(s => {
      const prog = s.skills.progress[skillId];
      if (!prog) return s;
      return {
        skills: {
          ...s.skills,
          progress: { ...s.skills.progress, [skillId]: { ...prog, elapsed: deltaElapsed } },
        },
      };
    });
  },

  completeSkillAction(skillId, xpGained, newElapsed, intervalMs) {
    set(s => ({
      skills: {
        ...s.skills,
        xp: { ...s.skills.xp, [skillId]: (s.skills.xp[skillId] ?? 0) + xpGained },
        progress: { ...s.skills.progress, [skillId]: { elapsed: newElapsed, total: intervalMs } },
      },
    }));
  },

  addSkillXp(skillId, xp) {
    set(s => ({
      skills: {
        ...s.skills,
        xp: { ...s.skills.xp, [skillId]: (s.skills.xp[skillId] ?? 0) + xp },
      },
    }));
  },

  loadSkillsState(state) {
    set({ skills: state });
  },

  getSkillLevel(skillId) {
    return levelFromXp(get().skills.xp[skillId] ?? 0);
  },
});
