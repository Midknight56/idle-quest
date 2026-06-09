import { TICK_MS } from '../utils/constants';

type TickCallback = (deltaMs: number) => void;

let intervalId: ReturnType<typeof setInterval> | null = null;
let lastTickAt: number = 0;
const listeners: Set<TickCallback> = new Set();

export function startLoop(): void {
  if (intervalId !== null) return;
  lastTickAt = Date.now();
  intervalId = setInterval(() => {
    const now = Date.now();
    const delta = now - lastTickAt;
    lastTickAt = now;
    for (const cb of listeners) cb(delta);
  }, TICK_MS);
}

export function stopLoop(): void {
  if (intervalId === null) return;
  clearInterval(intervalId);
  intervalId = null;
}

export function addTickListener(cb: TickCallback): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
