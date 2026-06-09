import type { OfflineProgressResult } from '../types/game';
import { ITEMS } from '../data/items';
import { SKILLS_MAP } from '../data/skills';
import { formatTime, formatXp, formatNumber } from '../utils/formatters';

interface Props {
  result: OfflineProgressResult;
  onClose: () => void;
}

export default function OfflineModal({ result, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 border border-gray-600 rounded-xl p-6 max-w-md w-full shadow-2xl">
        <h2 className="text-xl font-bold text-white mb-1">Welcome back!</h2>
        <p className="text-gray-400 text-sm mb-4">
          You were away for <span className="text-yellow-400">{formatTime(result.awayMs)}</span>
        </p>

        {result.skillResults.length === 0 ? (
          <p className="text-gray-500 text-sm mb-4">No actions were running while you were away.</p>
        ) : (
          <div className="mb-4 space-y-2 max-h-64 overflow-y-auto">
            {result.skillResults.map(sr => {
              const skill = SKILLS_MAP[sr.skillId];
              return (
                <div key={sr.skillId} className="p-3 bg-gray-700 rounded">
                  <div className="flex items-center gap-2 mb-1">
                    <span>{skill?.icon}</span>
                    <span className="text-sm font-medium text-white">{skill?.name}</span>
                    <span className="text-xs text-blue-400 ml-auto">+{formatXp(sr.xpGained)} XP</span>
                  </div>
                  <div className="text-xs text-gray-300">
                    {sr.completions} completions
                  </div>
                  {Object.entries(sr.itemsGained).map(([itemId, qty]) => (
                    <div key={itemId} className="text-xs text-green-400">
                      +{formatNumber(qty)} {ITEMS[itemId]?.name ?? itemId}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded transition-colors"
        >
          Collect & Continue
        </button>
      </div>
    </div>
  );
}
