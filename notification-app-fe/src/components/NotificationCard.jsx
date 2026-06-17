import React from 'react';
import { Card, CardContent, Typography, Stack, IconButton, Box } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CircleIcon from '@mui/icons-material/Circle';
import PlaceIcon from '@mui/icons-material/Place';
import EventIcon from '@mui/icons-material/Event';
import AssessmentIcon from '@mui/icons-material/Assessment';

const typeIcons = {
  Placement: PlaceIcon,
  Result: AssessmentIcon,
  Event: EventIcon
};

const priorityColors = {
  high: '#f44336',
  normal: '#2196f3',
  low: '#4caf50'
};

export function NotificationCard({ notification, onRead, onClick }) {
  const IconComponent = typeIcons[notification.type] || AssessmentIcon;
  const priorityColor = priorityColors[notification.priority] || priorityColors.normal;

  return (
    <Card
      onClick={() => onClick?.(notification)}
      sx={{
        cursor: 'pointer',
        bgcolor: notification.isRead ? 'white' : '#e3f2fd',
        '&:hover': {
          bgcolor: '#f5f5f5'
        }
      }}
    >
      <CardContent>
        <Stack direction="row" spacing={2}>
          <Box sx={{ mt: 1 }}>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onRead?.(notification.id);
              }}
            >
              {notification.isRead ? (
                <CheckCircleIcon sx={{ color: 'success.main' }} />
              ) : (
                <CircleIcon sx={{ color: priorityColor }} />
              )}
            </IconButton>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
              <IconComponent sx={{ fontSize: 18 }} />
              <Typography
                variant="subtitle2"
                fontWeight={600}
                color={notification.isRead ? 'text.secondary' : 'primary'}
              >
                {notification.title}
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {notification.message}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              {new Date(notification.created_at).toLocaleString()}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
