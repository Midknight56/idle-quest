import { useEffect, useRef } from 'react';
import { useStore } from '../store';
import { addTickListener } from '../engine/gameLoop';
import { tickCombat } from '../engine/tickCombat';
import { MONSTERS_MAP } from '../data/monsters';
import { ITEMS } from '../data/items';
import { rollLoot } from '../engine/loot';
import { levelFromXp } from '../data/xpTable';
import { PLAYER_BASE_ATTACK_SPEED } from '../utils/constants';

export function useCombatLoop(): void {
  const storeRef = useRef(useStore.getState());

  useEffect(() => {
    const unsub = useStore.subscribe(state => { storeRef.current = state; });

    const removeTick = addTickListener((deltaMs) => {
      const state = storeRef.current;
      const { combat, inventory } = state;

      if (!combat.active || !combat.monsterId) return;

      const monster = MONSTERS_MAP[combat.monsterId];
      if (!monster) return;

      const attackLevel = levelFromXp(combat.xp.attack);
      const strengthLevel = levelFromXp(combat.xp.strength);
      const defenceLevel = levelFromXp(combat.xp.defence);

      // Apply equipment bonuses
      let totalDefBonus = 0;
      for (const itemId of Object.values(inventory.equipped)) {
        if (!itemId) continue;
        const item = ITEMS[itemId];
        if (item?.stats) totalDefBonus += item.stats.defenceBonus;
      }

      const playerStats = {
        attackLevel: attackLevel + (inventory.equipped.weapon ? (ITEMS[inventory.equipped.weapon]?.stats?.attackBonus ?? 0) / 3 : 0),
        strengthLevel: strengthLevel + (inventory.equipped.weapon ? (ITEMS[inventory.equipped.weapon]?.stats?.strengthBonus ?? 0) / 3 : 0),
        defenceLevel: defenceLevel + totalDefBonus / 5,
        attackSpeedMs: PLAYER_BASE_ATTACK_SPEED,
      };

      const result = tickCombat(
        combat.monsterHp,
        combat.playerHp,
        combat.playerAttackTimer,
        combat.monsterAttackTimer,
        playerStats,
        monster,
        deltaMs,
      );

      state.setCombatState({
        monsterHp: result.monsterHp,
        playerHp: result.playerHp,
        playerAttackTimer: result.playerAttackTimer,
        monsterAttackTimer: result.monsterAttackTimer,
      });

      for (const event of result.events) {
        if (event.type === 'player_attack') {
          state.addCombatLog({ text: `You hit the ${monster.name} for ${event.damage} damage.`, type: 'player_hit' });
        } else if (event.type === 'player_miss') {
          state.addCombatLog({ text: `You missed the ${monster.name}.`, type: 'player_miss' });
        } else if (event.type === 'monster_attack') {
          state.addCombatLog({ text: `${monster.name} hits you for ${event.damage} damage.`, type: 'monster_hit' });
        } else if (event.type === 'monster_miss') {
          state.addCombatLog({ text: `${monster.name} missed you.`, type: 'monster_miss' });
        }
      }

      if (result.monsterDead) {
        state.addCombatLog({ text: `You defeated the ${monster.name}!`, type: 'monster_death' });
        state.addCombatXp(monster.xpReward);

        const loot = rollLoot(monster.lootTable);
        if (Object.keys(loot).length > 0) {
          state.addItems(loot);
          const lootDesc = Object.entries(loot).map(([id, qty]) => `${qty}x ${ITEMS[id]?.name ?? id}`).join(', ');
          state.addCombatLog({ text: `Loot: ${lootDesc}`, type: 'info' });
        }

        // Respawn the monster for auto-fight
        state.setCombatState({
          monsterHp: monster.maxHp,
          playerAttackTimer: 0,
          monsterAttackTimer: 0,
        });
      }

      if (result.playerDead) {
        state.addCombatLog({ text: 'You have been defeated!', type: 'player_death' });
        state.respawnPlayer();
      }
    });

    return () => {
      removeTick();
      unsub();
    };
  }, []);
}
