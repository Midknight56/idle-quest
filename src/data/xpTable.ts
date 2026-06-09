// Precomputed XP thresholds for levels 1–99 using RuneScape-style formula.
// xpTable[level] = total XP needed to reach that level.

function computeTable(): number[] {
  const table: number[] = [0, 0]; // index 0 unused, level 1 = 0 xp
  let total = 0;
  for (let i = 1; i < 99; i++) {
    total += Math.floor(i + 300 * Math.pow(2, i / 7));
    table.push(Math.floor(total / 4));
  }
  return table;
}

export const XP_TABLE: number[] = computeTable();

export function levelFromXp(xp: number): number {
  let lo = 1;
  let hi = 99;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (XP_TABLE[mid] <= xp) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  if (level > 99) return XP_TABLE[99];
  return XP_TABLE[level];
}

export function xpToNextLevel(currentXp: number): number | null {
  const level = levelFromXp(currentXp);
  if (level >= 99) return null;
  return XP_TABLE[level + 1] - currentXp;
}
