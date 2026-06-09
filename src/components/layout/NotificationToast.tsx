import { useEffect } from 'react';
import { useStore } from '../../store';
import { useShallow } from 'zustand/react/shallow';

const TYPE_STYLES = {
  info: 'bg-blue-700 border-blue-500',
  success: 'bg-green-700 border-green-500',
  warning: 'bg-orange-700 border-orange-500',
  levelup: 'bg-yellow-600 border-yellow-400',
};

export default function NotificationToast() {
  const { notifications, dismissNotification } = useStore(useShallow(s => ({
    notifications: s.meta.notifications,
    dismissNotification: s.dismissNotification,
  })));

  useEffect(() => {
    if (notifications.length === 0) return;
    const oldest = notifications[notifications.length - 1];
    const timer = setTimeout(() => dismissNotification(oldest.id), 3500);
    return () => clearTimeout(timer);
  }, [notifications, dismissNotification]);

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50 max-w-xs">
      {notifications.slice(0, 3).map(n => (
        <div
          key={n.id}
          onClick={() => dismissNotification(n.id)}
          className={`${TYPE_STYLES[n.type]} border rounded px-3 py-2 text-sm text-white cursor-pointer shadow-lg`}
        >
          {n.type === 'levelup' ? '⬆️ ' : ''}{n.message}
        </div>
      ))}
    </div>
  );
}
