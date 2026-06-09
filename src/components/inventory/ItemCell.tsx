import { useStore } from '../../store';
import { useShallow } from 'zustand/react/shallow';
import { ITEMS } from '../../data/items';
import { formatNumber } from '../../utils/formatters';
import type { EquipSlot } from '../../types/game';

interface Props {
  itemId: string;
  qty: number;
}

export default function ItemCell({ itemId, qty }: Props) {
  const { equipped, equipItem, unequipItem } = useStore(useShallow(s => ({
    equipped: s.inventory.equipped,
    equipItem: s.equipItem,
    unequipItem: s.unequipItem,
  })));

  const item = ITEMS[itemId];
  if (!item) return null;

  const isEquipped = item.equipSlot && equipped[item.equipSlot] === itemId;

  const handleClick = () => {
    if (!item.equipSlot) return;
    if (isEquipped) unequipItem(item.equipSlot as EquipSlot);
    else equipItem(itemId);
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-center p-2 rounded border text-center ${
        isEquipped
          ? 'border-yellow-500 bg-yellow-500/10 cursor-pointer'
          : item.equipSlot
          ? 'border-gray-600 bg-gray-800 hover:border-gray-400 cursor-pointer'
          : 'border-gray-700 bg-gray-800'
      }`}
      onClick={handleClick}
      title={`${item.name}\n${item.description}${item.stats ? `\nAtk: ${item.stats.attackBonus} Str: ${item.stats.strengthBonus} Def: ${item.stats.defenceBonus}` : ''}`}
    >
      <span className="text-2xl">{item.icon}</span>
      <span className="text-xs text-gray-300 mt-1 truncate w-full">{item.name}</span>
      <span className="text-xs text-gray-400 font-mono">{formatNumber(qty)}</span>
      {isEquipped && (
        <span className="absolute top-0.5 right-0.5 text-[10px] text-yellow-400">E</span>
      )}
    </div>
  );
}
