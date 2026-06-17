# Notification App Frontend

React frontend for the notification system using Material-UI.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

The app will run on `http://localhost:5173`.

## Features

- **Filter notifications** by type (Placement, Result, Event)
- **Pagination** for browsing notification history
- **Mark as read** with one click
- **Real-time updates** via WebSocket (implementation coming)
- **Badge counter** showing unread notification count

## Pages

- `NotificationsPage` - Main notification list view

## Components

- `NotificationCard` - Individual notification display
- `NotificationFilter` - Type filter toggle buttons

## Dependencies

- React 19
- Material-UI (MUI) for components
- Vite for bundling

## API Integration

Frontend connects to the backend at `http://localhost:3001/api/v1`.
