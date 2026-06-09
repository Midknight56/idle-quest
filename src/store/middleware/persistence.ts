import type { SaveEnvelope } from '../../types/game';
import { SAVE_KEY } from '../../utils/constants';

export interface StorageAdapter {
  save(envelope: SaveEnvelope): Promise<void>;
  load(): Promise<SaveEnvelope | null>;
  clear(): Promise<void>;
}

const localStorageAdapter: StorageAdapter = {
  async save(envelope) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(envelope));
    } catch {
      // Storage full or unavailable
    }
  },
  async load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? (JSON.parse(raw) as SaveEnvelope) : null;
    } catch {
      return null;
    }
  },
  async clear() {
    localStorage.removeItem(SAVE_KEY);
  },
};

export let activeAdapter: StorageAdapter = localStorageAdapter;

// To swap in a backend: activeAdapter = backendAdapter;
