import { useState } from 'react';
import { useStore } from '../../store';
import { useShallow } from 'zustand/react/shallow';
import { SHOP_ITEMS } from '../../data/shop';
import { ITEMS } from '../../data/items';
import { formatNumber } from '../../utils/formatters';

type Tab = 'buy' | 'sell';

export default function ShopPage() {
  const [tab, setTab] = useState<Tab>('buy');

  const { gold, bank, addGold, spendGold, addItems, removeItem, pushNotification } = useStore(useShallow(s => ({
    gold: s.inventory.gold,
    bank: s.inventory.bank,
    addGold: s.addGold,
    spendGold: s.spendGold,
    addItems: s.addItems,
    removeItem: s.removeItem,
    pushNotification: s.pushNotification,
  })));

  const handleBuy = (itemId: string, price: number) => {
    if (gold < price) {
      pushNotification({ message: 'Not enough gold!', type: 'warning' });
      return;
    }
    if (spendGold(price)) {
      addItems({ [itemId]: 1 });
      pushNotification({ message: `Bought 1x ${ITEMS[itemId]?.name}`, type: 'success' });
    }
  };

  const handleSell = (itemId: string) => {
    const item = ITEMS[itemId];
    if (!item) return;
    const qty = bank[itemId] ?? 0;
    if (qty <= 0) return;
    if (removeItem(itemId, 1)) {
      addGold(item.sellPrice);
      pushNotification({ message: `Sold 1x ${item.name} for ${item.sellPrice}g`, type: 'success' });
    }
  };

  const handleSellAll = (itemId: string) => {
    const item = ITEMS[itemId];
    if (!item) return;
    const qty = bank[itemId] ?? 0;
    if (qty <= 0) return;
    if (removeItem(itemId, qty)) {
      const total = item.sellPrice * qty;
      addGold(total);
      pushNotification({ message: `Sold ${qty}x ${item.name} for ${formatNumber(total)}g`, type: 'success' });
    }
  };

  const sellableItems = Object.entries(bank)
    .filter(([itemId, qty]) => qty > 0 && ITEMS[itemId]?.sellPrice)
    .map(([itemId, qty]) => ({ itemId, qty, item: ITEMS[itemId] }))
    .filter(x => x.item);

  return (
    <div className="p-6 max-w-2xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">🏪 Shop</h2>
        <span className="text-yellow-400 font-bold">💰 {formatNumber(gold)} Gold</span>
      </div>

      <div className="flex gap-2 mb-4">
        {(['buy', 'sell'] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded text-sm font-medium capitalize transition-colors ${
              tab === t
                ? 'bg-yellow-500 text-black'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'buy' ? (
        <div className="flex flex-col gap-2">
          {SHOP_ITEMS.map(({ itemId, price }) => {
            const item = ITEMS[itemId];
            if (!item) return null;
            const canAfford = gold >= price;
            return (
              <div key={itemId} className="flex items-center gap-3 p-3 bg-gray-800 rounded border border-gray-700">
                <span className="text-2xl">{item.icon}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">{item.name}</div>
                  <div className="text-xs text-gray-400">{item.description}</div>
                  {item.stats && (
                    <div className="text-xs text-blue-400 mt-0.5">
                      Atk+{item.stats.attackBonus} Str+{item.stats.strengthBonus} Def+{item.stats.defenceBonus}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-semibold ${canAfford ? 'text-yellow-400' : 'text-gray-500'}`}>
                    💰 {formatNumber(price)}
                  </span>
                  <button
                    onClick={() => handleBuy(itemId, price)}
                    disabled={!canAfford}
                    className="px-3 py-1.5 text-xs rounded font-medium bg-green-700 hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed text-white"
                  >
                    Buy
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {sellableItems.length === 0 ? (
            <p className="text-gray-500 text-sm">No items to sell.</p>
          ) : (
            sellableItems.map(({ itemId, qty, item }) => (
              <div key={itemId} className="flex items-center gap-3 p-3 bg-gray-800 rounded border border-gray-700">
                <span className="text-2xl">{item!.icon}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">{item!.name}</div>
                  <div className="text-xs text-gray-400">×{formatNumber(qty)} in bank</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-yellow-400">💰 {formatNumber(item!.sellPrice)} ea</span>
                  <button
                    onClick={() => handleSell(itemId)}
                    className="px-2 py-1.5 text-xs rounded font-medium bg-blue-700 hover:bg-blue-600 text-white"
                  >
                    Sell 1
                  </button>
                  <button
                    onClick={() => handleSellAll(itemId)}
                    className="px-2 py-1.5 text-xs rounded font-medium bg-blue-900 hover:bg-blue-800 text-white"
                  >
                    All
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
