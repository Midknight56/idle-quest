import { useStore } from '../../store';
import { useShallow } from 'zustand/react/shallow';
import { SKILLS } from '../../data/skills';
import { levelFromXp } from '../../data/xpTable';
import { formatNumber } from '../../utils/formatters';

export default function TopBar() {
  const { gold, skills, meta } = useStore(useShallow(s => ({
    gold: s.inventory.gold,
    skills: s.skills,
    meta: s.meta,
  })));

  const totalLevel = SKILLS.reduce((sum, s) => sum + levelFromXp(skills.xp[s.id] ?? 0), 0);

  return (
    <header className="h-12 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <span className="text-gray-400 text-sm">
          Total Level: <span className="text-white font-semibold">{totalLevel}</span>
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-yellow-400 font-bold">💰 {formatNumber(gold)}</span>
        {meta.lastSavedAt > 0 && (
          <span className="text-gray-500 text-xs">
            Saved {new Date(meta.lastSavedAt).toLocaleTimeString()}
          </span>
        )}
      </div>
    </header>
  );
}
