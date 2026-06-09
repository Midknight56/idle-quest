import { useStore } from '../../store';
import { useShallow } from 'zustand/react/shallow';
import { ITEMS } from '../../data/items';
import ProgressBar from './ProgressBar';
import type { SkillAction, SkillId } from '../../types/game';
import { levelFromXp } from '../../data/xpTable';

interface Props {
  skillId: SkillId;
  action: SkillAction;
}

export default function ActionCard({ skillId, action }: Props) {
  const { xp, active, progress, bank, startSkillAction, stopSkillAction } = useStore(useShallow(s => ({
    xp: s.skills.xp[skillId] ?? 0,
    active: s.skills.active[skillId],
    progress: s.skills.progress[skillId],
    bank: s.inventory.bank,
    startSkillAction: s.startSkillAction,
    stopSkillAction: s.stopSkillAction,
  })));

  const level = levelFromXp(xp);
  const isLocked = level < action.levelRequired;
  const isActive = active === action.id;

  const progressPct = isActive && progress
    ? Math.floor((progress.elapsed / progress.total) * 100)
    : 0;

  const canAfford = action.requirements.every(req => (bank[req.itemId] ?? 0) >= req.quantity);

  const handleClick = () => {
    if (isLocked) return;
    if (isActive) {
      stopSkillAction(skillId);
    } else {
      startSkillAction(skillId, action.id, action.intervalMs);
    }
  };

  return (
    <div
      className={`rounded-lg border p-3 transition-colors ${
        isLocked
          ? 'border-gray-700 bg-gray-800/50 opacity-50'
          : isActive
          ? 'border-yellow-500/50 bg-yellow-500/10 cursor-pointer'
          : 'border-gray-700 bg-gray-800 hover:border-gray-500 cursor-pointer'
      }`}
      onClick={handleClick}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{action.icon}</span>
          <div>
            <div className="text-sm font-medium text-white">{action.name}</div>
            <div className="text-xs text-gray-400">
              Lv. {action.levelRequired} · {action.xpReward} XP
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!canAfford && !isLocked && (
            <span className="text-xs text-red-400">No mats</span>
          )}
          <span className={`text-xs px-2 py-0.5 rounded font-medium ${
            isActive ? 'bg-yellow-500 text-black' : 'bg-gray-700 text-gray-300'
          }`}>
            {isActive ? 'Active' : isLocked ? `Lv ${action.levelRequired}` : 'Start'}
          </span>
        </div>
      </div>

      {isActive && <ProgressBar pct={progressPct} />}

      {action.requirements.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {action.requirements.map(req => (
            <span
              key={req.itemId}
              className={`text-xs px-1.5 py-0.5 rounded ${
                (bank[req.itemId] ?? 0) >= req.quantity
                  ? 'bg-gray-700 text-gray-300'
                  : 'bg-red-900/50 text-red-400'
              }`}
            >
              {req.quantity}x {ITEMS[req.itemId]?.name ?? req.itemId}
            </span>
          ))}
        </div>
      )}

      {action.products.length > 0 && (
        <div className="mt-1 text-xs text-gray-500">
          → {action.products.map(p => ITEMS[p.itemId]?.name ?? p.itemId).join(', ')}
        </div>
      )}
    </div>
  );
}
