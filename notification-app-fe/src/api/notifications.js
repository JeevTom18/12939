const API_BASE_URL = 'http://localhost:3001/api/v1';

export async function fetchNotifications(page = 1, pageSize = 10, filters = {}) {
  const queryParams = new URLSearchParams({
    page: page.toString(),
    pageSize: pageSize.toString(),
    status: filters.status || 'all',
    priority: filters.priority || 'all',
    type: filters.type || 'all'
  });

  const response = await fetch(`${API_BASE_URL}/notifications?${queryParams}`);

  if (!response.ok) {
    throw new Error('Failed to fetch notifications');
  }

  return response.json();
}

export async function fetchNotificationById(id) {
  const response = await fetch(`${API_BASE_URL}/notifications/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch notification');
  }

  return response.json();
}

export async function markAsRead(notificationId) {
  const response = await fetch(`${API_BASE_URL}/notifications/${notificationId}/read`, {
    method: 'PATCH'
  });

  if (!response.ok) {
    throw new Error('Failed to mark notification as read');
  }

  return response.json();
}

export async function markAllAsRead(filters = {}) {
  const response = await fetch(`${API_BASE_URL}/notifications/read-all`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ filter: filters })
  });

  if (!response.ok) {
    throw new Error('Failed to mark all notifications as read');
  }

  return response.json();
}

export async function deleteNotification(notificationId) {
  const response = await fetch(`${API_BASE_URL}/notifications/${notificationId}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    throw new Error('Failed to delete notification');
  }

  return response.json();
}

export async function getUnreadCount() {
  const response = await fetch(`${API_BASE_URL}/notifications/unread/count`);

  if (!response.ok) {
    throw new Error('Failed to fetch unread count');
  }

  return response.json();
}
