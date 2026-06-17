import { useState, useEffect, useCallback } from 'react';
import { fetchNotifications, markAsRead, getUnreadCount } from '../api/notifications';

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);

  const loadNotifications = useCallback(async (currentPage = page) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchNotifications(currentPage, pageSize, {});
      setNotifications(response.data || []);
      setTotal(response.pagination?.totalItems || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  const loadUnreadCount = useCallback(async () => {
    try {
      const response = await getUnreadCount();
      setUnreadCount(response.data?.unreadCount || 0);
    } catch (err) {
      console.error('Failed to load unread count:', err);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
    loadUnreadCount();
  }, [loadNotifications, loadUnreadCount]);

  const handleRead = async (notificationId) => {
    try {
      await markAsRead(notificationId);
      setNotifications(prev => prev.map(n =>
        n.id === notificationId ? { ...n, isRead: true } : n
      ));
      loadUnreadCount();
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
  };

  const totalPages = Math.ceil(total / pageSize);

  return {
    notifications,
    total,
    page,
    setPage,
    totalPages,
    loading,
    error,
    unreadCount,
    handleRead,
    loadNotifications
  };
}
