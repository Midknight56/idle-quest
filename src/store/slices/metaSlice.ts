import type { StateCreator } from 'zustand';
import type { MetaState, Notification } from '../../types/game';
import { SAVE_VERSION } from '../../utils/constants';

function defaultMetaState(): MetaState {
  return {
    activeTab: 'woodcutting',
    lastSavedAt: 0,
    version: SAVE_VERSION,
    notifications: [],
  };
}

export interface MetaSlice {
  meta: MetaState;
  setActiveTab: (tab: string) => void;
  setLastSavedAt: (ts: number) => void;
  pushNotification: (notif: Omit<Notification, 'id' | 'timestamp'>) => void;
  dismissNotification: (id: string) => void;
  loadMetaState: (state: MetaState) => void;
}

let notifCounter = 0;

export const createMetaSlice: StateCreator<MetaSlice, [], [], MetaSlice> = (set) => ({
  meta: defaultMetaState(),

  setActiveTab(tab) {
    set(s => ({ meta: { ...s.meta, activeTab: tab } }));
  },

  setLastSavedAt(ts) {
    set(s => ({ meta: { ...s.meta, lastSavedAt: ts } }));
  },

  pushNotification(notif) {
    const id = `notif_${++notifCounter}`;
    set(s => ({
      meta: {
        ...s.meta,
        notifications: [{ ...notif, id, timestamp: Date.now() }, ...s.meta.notifications].slice(0, 10),
      },
    }));
  },

  dismissNotification(id) {
    set(s => ({
      meta: {
        ...s.meta,
        notifications: s.meta.notifications.filter(n => n.id !== id),
      },
    }));
  },

  loadMetaState(state) {
    set({ meta: { ...state, activeTab: 'woodcutting', notifications: [] } });
  },
});
