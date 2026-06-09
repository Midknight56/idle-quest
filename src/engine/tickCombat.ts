import type { CombatTickResult, CombatTickEvent, MonsterDefinition } from '../types/game';

export interface PlayerCombatStats {
  attackLevel: number;
  strengthLevel: number;
  defenceLevel: number;
  attackSpeedMs: number;
}

function rollPlayerHit(player: PlayerCombatStats, monster: MonsterDefinition): number {
  const maxHit = Math.max(1, Math.floor(1.3 + player.strengthLevel * 0.5));
  const accuracy = player.attackLevel * 2;
  const defence = monster.defenceLevel * 2;
  const hitChance = Math.min(0.95, accuracy / (accuracy + defence));
  if (Math.random() > hitChance) return 0;
  return Math.ceil(Math.random() * maxHit);
}

function rollMonsterHit(monster: MonsterDefinition, player: PlayerCombatStats): number {
  const accuracy = monster.attackLevel * 2;
  const defence = player.defenceLevel * 2;
  const hitChance = Math.min(0.95, accuracy / (accuracy + defence));
  if (Math.random() > hitChance) return 0;
  return Math.ceil(Math.random() * monster.maxHit);
}

export function tickCombat(
  monsterHp: number,
  playerHp: number,
  playerAttackTimer: number,
  monsterAttackTimer: number,
  player: PlayerCombatStats,
  monster: MonsterDefinition,
  deltaMs: number,
): CombatTickResult {
  const events: CombatTickEvent[] = [];

  let pAt = playerAttackTimer + deltaMs;
  let mAt = monsterAttackTimer + deltaMs;
  let mHp = monsterHp;
  let pHp = playerHp;

  if (pAt >= player.attackSpeedMs) {
    const damage = rollPlayerHit(player, monster);
    mHp = Math.max(0, mHp - damage);
    pAt -= player.attackSpeedMs;
    events.push({ type: damage > 0 ? 'player_attack' : 'player_miss', damage });
  }

  if (mAt >= monster.attackSpeed && mHp > 0) {
    const damage = rollMonsterHit(monster, player);
    pHp = Math.max(0, pHp - damage);
    mAt -= monster.attackSpeed;
    events.push({ type: damage > 0 ? 'monster_attack' : 'monster_miss', damage });
  }

  return {
    monsterHp: mHp,
    playerHp: pHp,
    playerAttackTimer: pAt,
    monsterAttackTimer: mAt,
    events,
    monsterDead: mHp <= 0,
    playerDead: pHp <= 0,
  };
}
