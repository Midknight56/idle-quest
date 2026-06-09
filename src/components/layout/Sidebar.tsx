import { useStore } from '../../store';
import { useShallow } from 'zustand/react/shallow';
import { SKILLS } from '../../data/skills';
import { levelFromXp } from '../../data/xpTable';

const NAV_ITEMS = [
  ...SKILLS.map(s => ({ id: s.id, label: s.name, icon: s.icon })),
  { id: 'combat', label: 'Combat', icon: '⚔️' },
  { id: 'inventory', label: 'Inventory', icon: '🎒' },
  { id: 'shop', label: 'Shop', icon: '🏪' },
];

export default function Sidebar() {
  const { meta, setActiveTab, skills } = useStore(useShallow(s => ({
    meta: s.meta,
    setActiveTab: s.setActiveTab,
    skills: s.skills,
  })));

  return (
    <aside className="w-52 min-h-screen bg-gray-800 border-r border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-yellow-400 font-bold text-lg tracking-wide">⚡ Idle Quest</h1>
      </div>
      <nav className="flex-1 overflow-y-auto py-2">
        {NAV_ITEMS.map(item => {
          const isActive = meta.activeTab === item.id;
          const skillDef = SKILLS.find(s => s.id === item.id);
          const level = skillDef ? levelFromXp(skills.xp[item.id as keyof typeof skills.xp] ?? 0) : null;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                isActive
                  ? 'bg-yellow-500/20 text-yellow-400 border-r-2 border-yellow-400'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="flex-1 text-sm font-medium">{item.label}</span>
              {level !== null && (
                <span className="text-xs text-gray-400 bg-gray-700 px-1.5 py-0.5 rounded">
                  {level}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
