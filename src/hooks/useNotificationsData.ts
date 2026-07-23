import { useState, useEffect, useCallback } from 'react';

const API_BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/+$/, '')}/api`
  : '/api';

interface NotifItem {
  id: string;
  title: string;
  message: string;
  type: string;
  category: string;
  isRead: boolean;
  createdAt: string;
}

interface UseNotificationsReturn {
  unreadCount: number;
  notifications: NotifItem[];
  loading: boolean;
  refresh: () => void;
  markRead: (id: string) => Promise<void>;
  markAllRead: () => Promise<void>;
}

export function useNotificationsData(pollMs = 15000): UseNotificationsReturn {
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifications, setNotifications] = useState<NotifItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const [countRes, listRes] = await Promise.all([
        fetch(`${API_BASE}/notifications/unread-count`),
        fetch(`${API_BASE}/notifications`),
      ]);
      if (countRes.ok) {
        const { count } = await countRes.json();
        setUnreadCount(count ?? 0);
      }
      if (listRes.ok) {
        const data = await listRes.json();
        const items: NotifItem[] = (data.notifications ?? data ?? []).map((n: any) => ({
          id: n.id,
          title: n.title,
          message: n.message,
          type: n.type,
          category: n.category,
          isRead: n.isRead ?? n.is_read ?? false,
          createdAt: n.createdAt ?? n.created_at,
        }));
        setNotifications(items);
      }
    } catch {
      // silently ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, pollMs);
    return () => clearInterval(interval);
  }, [refresh, pollMs]);

  const markRead = async (id: string) => {
    await fetch(`${API_BASE}/notifications/${id}/read`, { method: 'PUT' });
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    setUnreadCount(c => Math.max(0, c - 1));
  };

  const markAllRead = async () => {
    await fetch(`${API_BASE}/notifications/read-all`, { method: 'PUT' });
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    setUnreadCount(0);
  };

  return { unreadCount, notifications, loading, refresh, markRead, markAllRead };
}
