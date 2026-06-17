import React, { useState } from 'react';
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Pagination,
  Stack,
  Typography,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';

import { NotificationCard } from '../components/NotificationCard';
import { NotificationFilter } from '../components/NotificationFilter';
import { useNotifications } from '../hooks/useNotifications';

export function NotificationsPage() {
  const [filterType, setFilterType] = useState('All');
  const {
    notifications,
    totalPages,
    loading,
    error,
    unreadCount,
    page,
    setPage,
    handleRead,
    loadNotifications
  } = useNotifications();

  const handleFilterChange = (_, newFilter) => {
    if (newFilter) {
      setFilterType(newFilter);
      setPage(1);
      loadNotifications(1);
    }
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
    loadNotifications(newPage);
  };

  const handleCardClick = (notification) => {
    if (!notification.isRead) {
      handleRead(notification.id);
    }
  };

  const filteredNotifications = filterType === 'All'
    ? notifications
    : notifications.filter(n => n.type === filterType);

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto', px: 2, py: 4 }}>
      <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
        <Badge badgeContent={unreadCount} color="primary" max={99}>
          <NotificationsIcon sx={{ fontSize: 28 }} />
        </Badge>
        <Typography variant="h5" fontWeight={700}>
          Notifications
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ marginBottom: 3 }}>
        <NotificationFilter
          value={filterType}
          onChange={handleFilterChange}
        />
      </Box>

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">Failed to load notifications: {error}</Alert>
      )}

      {!loading && !error && filteredNotifications.length === 0 && (
        <Alert severity="info">No notifications found</Alert>
      )}

      {loading && !error && notifications.length > 0 && (
        <Stack spacing={1.5}>
          {filteredNotifications.map((n) => (
            <NotificationCard
              key={n.id}
              notification={n}
              onRead={handleRead}
              onClick={handleCardClick}
            />
          ))}
        </Stack>
      )}

      {!loading && !error && filteredNotifications.length > 0 && (
        <Stack spacing={1.5}>
          {filteredNotifications.map((n) => (
            <NotificationCard
              key={n.id}
              notification={n}
              onRead={handleRead}
              onClick={handleCardClick}
            />
          ))}
        </Stack>
      )}

      {!loading && totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
}
