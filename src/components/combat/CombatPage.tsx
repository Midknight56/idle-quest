import { useStore } from '../../store';
import { useShallow } from 'zustand/react/shallow';
import { MONSTERS } from '../../data/monsters';
import { levelFromXp } from '../../data/xpTable';
import { formatNumber } from '../../utils/formatters';
import ProgressBar from '../skills/ProgressBar';

const LOG_TYPE_COLORS = {
  player_hit: 'text-green-400',
  monster_hit: 'text-red-400',
  player_miss: 'text-gray-500',
  monster_miss: 'text-gray-500',
  monster_death: 'text-yellow-400 font-semibold',
  player_death: 'text-red-600 font-semibold',
  info: 'text-blue-400',
};

export default function CombatPage() {
  const { combat, startCombat, stopCombat } = useStore(useShallow(s => ({
    combat: s.combat,
    startCombat: s.startCombat,
    stopCombat: s.stopCombat,
  })));

  const attackLevel = levelFromXp(combat.xp.attack);
  const strengthLevel = levelFromXp(combat.xp.strength);
  const defenceLevel = levelFromXp(combat.xp.defence);
  const hpLevel = levelFromXp(combat.xp.hitpoints);

  const hpPct = (combat.playerHp / combat.playerMaxHp) * 100;

  const currentMonster = MONSTERS.find(m => m.id === combat.monsterId);
  const monsterHpPct = currentMonster ? (combat.monsterHp / currentMonster.maxHp) * 100 : 0;

  return (
    <div className="p-6 max-w-3xl">
      <h2 className="text-xl font-bold text-white mb-4">⚔️ Combat</h2>

      {/* Player Stats */}
      <div className="mb-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
        <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">Player</h3>
        <div className="mb-3">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-300">❤️ Hitpoints</span>
            <span className="text-white">{combat.playerHp} / {combat.playerMaxHp}</span>
          </div>
          <ProgressBar pct={hpPct} color={hpPct > 50 ? 'bg-green-500' : hpPct > 25 ? 'bg-yellow-500' : 'bg-red-500'} />
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[['⚔️', 'Attack', attackLevel], ['💪', 'Strength', strengthLevel], ['🛡️', 'Defence', defenceLevel], ['❤️', 'HP', hpLevel]].map(([icon, name, level]) => (
            <div key={name as string} className="text-center">
              <div className="text-lg">{icon}</div>
              <div className="text-xs text-gray-400">{name}</div>
              <div className="text-white font-semibold">{level}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monster Selector */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">Choose Monster</h3>
          <div className="flex flex-col gap-2">
            {MONSTERS.map(monster => {
              const isSelected = combat.monsterId === monster.id;
              const isFighting = combat.active && isSelected;
              return (
                <div
                  key={monster.id}
                  className={`p-3 rounded border cursor-pointer transition-colors ${
                    isFighting
                      ? 'border-red-500/50 bg-red-500/10'
                      : isSelected
                      ? 'border-yellow-500/50 bg-yellow-500/10'
                      : 'border-gray-700 bg-gray-800 hover:border-gray-500'
                  }`}
                  onClick={() => {
                    if (isFighting) {
                      stopCombat();
                    } else {
                      startCombat(monster.id);
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{monster.icon}</span>
                      <div>
                        <div className="text-sm font-medium text-white">{monster.name}</div>
                        <div className="text-xs text-gray-400">Lv. {monster.combatLevel} · {monster.maxHp} HP</div>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                      isFighting ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-300'
                    }`}>
                      {isFighting ? 'Fighting' : 'Fight'}
                    </span>
                  </div>

                  {isFighting && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>{monster.name}</span>
                        <span>{combat.monsterHp} / {monster.maxHp}</span>
                      </div>
                      <ProgressBar pct={monsterHpPct} color="bg-red-500" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Combat Log */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">Combat Log</h3>
          <div className="bg-gray-900 rounded border border-gray-700 h-64 overflow-y-auto p-3 flex flex-col-reverse gap-0.5">
            {combat.log.length === 0 ? (
              <p className="text-gray-600 text-xs">Select a monster to begin fighting.</p>
            ) : (
              combat.log.map((entry, i) => (
                <div key={i} className={`text-xs ${LOG_TYPE_COLORS[entry.type] ?? 'text-gray-300'}`}>
                  {entry.text}
                </div>
              ))
            )}
          </div>
          {combat.active && currentMonster && (
            <div className="mt-2 text-xs text-gray-500">
              Your attack: {formatNumber(Math.max(1, Math.floor(1.3 + levelFromXp(combat.xp.strength) * 0.5)))} max · {currentMonster.attackSpeed / 1000}s monster speed
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
