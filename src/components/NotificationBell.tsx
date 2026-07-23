import { useRef, useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNotificationsData } from '@/hooks/useNotificationsData';
import type { View } from '@/App';

interface NotificationBellProps {
  onNavigate: (view: View) => void;
}

export function NotificationBell({ onNavigate }: NotificationBellProps) {
  const { unreadCount, notifications, refresh, markRead, markAllRead } = useNotificationsData();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const recent = notifications.slice(0, 5);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => { setOpen(!open); if (!open) refresh(); }}
        className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all duration-200"
        title="Notifications"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 text-[9px] font-bold text-white bg-red-500 rounded-full ring-2 ring-white dark:ring-slate-950">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-50">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-[11px] font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-72 overflow-y-auto">
            {recent.length === 0 ? (
              <p className="px-4 py-8 text-center text-xs text-slate-400">No notifications yet</p>
            ) : (
              recent.map(n => (
                <button
                  key={n.id}
                  onClick={() => { if (!n.isRead) markRead(n.id); }}
                  className={cn(
                    'w-full text-left px-4 py-3 border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors',
                    !n.isRead && 'bg-emerald-50/50 dark:bg-emerald-950/20'
                  )}
                >
                  <div className="flex items-start gap-2.5">
                    {!n.isRead && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                    )}
                    <div className={cn('flex-1 min-w-0', n.isRead && 'ml-4')}>
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{n.title}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">{n.message}</p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>

          {notifications.length > 5 && (
            <button
              onClick={() => { setOpen(false); onNavigate('notifications'); }}
              className="w-full px-4 py-2.5 text-xs font-medium text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors border-t border-slate-100 dark:border-slate-800"
            >
              View all notifications
            </button>
          )}
        </div>
      )}
    </div>
  );
}
