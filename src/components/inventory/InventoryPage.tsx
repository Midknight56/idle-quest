import { useStore } from '../../store';
import { useShallow } from 'zustand/react/shallow';
import { ITEMS } from '../../data/items';
import { formatNumber } from '../../utils/formatters';
import ItemCell from './ItemCell';

const SLOTS = ['weapon', 'helmet', 'body', 'shield', 'legs'] as const;
const SLOT_LABELS: Record<string, string> = {
  weapon: '⚔️ Weapon',
  helmet: '⛑️ Helmet',
  body: '🛡️ Body',
  shield: '🔰 Shield',
  legs: '👖 Legs',
};

export default function InventoryPage() {
  const { bank, equipped, gold, unequipItem } = useStore(useShallow(s => ({
    bank: s.inventory.bank,
    equipped: s.inventory.equipped,
    gold: s.inventory.gold,
    unequipItem: s.unequipItem,
  })));

  const bankEntries = Object.entries(bank).filter(([, qty]) => qty > 0);

  return (
    <div className="p-6 max-w-3xl">
      <h2 className="text-xl font-bold text-white mb-4">Inventory</h2>

      {/* Equipment */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">Equipment</h3>
        <div className="grid grid-cols-5 gap-2">
          {SLOTS.map(slot => {
            const itemId = equipped[slot];
            const item = itemId ? ITEMS[itemId] : null;
            return (
              <div
                key={slot}
                className="flex flex-col items-center justify-center p-3 rounded border border-gray-700 bg-gray-800 min-h-[80px]"
              >
                <div className="text-xs text-gray-500 mb-1">{SLOT_LABELS[slot]}</div>
                {item ? (
                  <button
                    onClick={() => unequipItem(slot)}
                    className="flex flex-col items-center gap-1 hover:opacity-80"
                    title={`Unequip ${item.name}`}
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-xs text-yellow-400">{item.name}</span>
                  </button>
                ) : (
                  <span className="text-gray-600 text-2xl">—</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Gold */}
      <div className="mb-4 flex items-center gap-2">
        <span className="text-yellow-400 font-bold text-lg">💰 {formatNumber(gold)} Gold</span>
      </div>

      {/* Bank */}
      <div>
        <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">Bank ({bankEntries.length} items)</h3>
        {bankEntries.length === 0 ? (
          <p className="text-gray-500 text-sm">Your bank is empty. Go gather some resources!</p>
        ) : (
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
            {bankEntries.map(([itemId, qty]) => (
              <ItemCell key={itemId} itemId={itemId} qty={qty} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
