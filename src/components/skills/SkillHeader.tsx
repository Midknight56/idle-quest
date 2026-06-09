import { levelFromXp, xpForLevel, xpToNextLevel } from '../../data/xpTable';
import { formatXp } from '../../utils/formatters';
import ProgressBar from './ProgressBar';
import type { SkillId } from '../../types/game';
import { useStore } from '../../store';

interface Props {
  skillId: SkillId;
  skillName: string;
  skillIcon: string;
}

export default function SkillHeader({ skillId, skillName, skillIcon }: Props) {
  const xp = useStore(s => s.skills.xp[skillId] ?? 0);
  const level = levelFromXp(xp);
  const toNext = xpToNextLevel(xp);
  const levelXp = xpForLevel(level);
  const nextXp = level < 99 ? xpForLevel(level + 1) : xpForLevel(99);
  const pct = level >= 99 ? 100 : ((xp - levelXp) / (nextXp - levelXp)) * 100;

  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-4xl">{skillIcon}</span>
        <div>
          <h2 className="text-xl font-bold text-white">{skillName}</h2>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-yellow-400 font-semibold">Level {level}</span>
            <span className="text-gray-400">{formatXp(xp)} XP</span>
            {toNext !== null && <span className="text-gray-500">{formatXp(toNext)} to next</span>}
          </div>
        </div>
      </div>
      <ProgressBar pct={pct} color="bg-blue-500" />
    </div>
  );
}
