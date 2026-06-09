import { SKILLS_MAP } from '../../data/skills';
import { levelFromXp } from '../../data/xpTable';
import { useStore } from '../../store';
import type { SkillId } from '../../types/game';
import ActionCard from './ActionCard';
import SkillHeader from './SkillHeader';

interface Props {
  skillId: SkillId;
}

export default function SkillPage({ skillId }: Props) {
  const xp = useStore(s => s.skills.xp[skillId] ?? 0);
  const skillDef = SKILLS_MAP[skillId];
  if (!skillDef) return <div className="text-red-400">Unknown skill: {skillId}</div>;

  const level = levelFromXp(xp);

  return (
    <div className="p-6 max-w-2xl">
      <SkillHeader skillId={skillId} skillName={skillDef.name} skillIcon={skillDef.icon} />
      <div className="flex flex-col gap-3">
        {skillDef.actions.map(action => (
          <ActionCard key={action.id} skillId={skillId} action={action} />
        ))}
      </div>
      {level < skillDef.actions[skillDef.actions.length - 1].levelRequired && (
        <p className="mt-4 text-xs text-gray-500">
          Locked actions require higher levels.
        </p>
      )}
    </div>
  );
}
