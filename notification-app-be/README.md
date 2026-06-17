# Notification App Backend

Node.js/Express backend for the notification system with PostgreSQL and WebSocket support.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
# Edit .env with your database credentials
```

3. Initialize the database:

```bash
psql -U postgres -d notification_db -f src/db/schema.sql
```

4. Start the server:

```bash
npm run dev
```

The server will run on `http://localhost:3001`.

## Database Schema

The backend uses the following tables:

- `notifications` - Main notification storage
- `user_notification_counts` - Cached unread counts per user
- `user_notification_breakdowns` - Unread counts by priority and type

## API Endpoints

- `GET /api/v1/notifications` - List notifications
- `GET /api/v1/notifications/:id` - Get single notification
- `PATCH /api/v1/notifications/:id/read` - Mark as read
- `PATCH /api/v1/notifications/read-all` - Mark all as read
- `DELETE /api/v1/notifications/:id` - Delete notification
- `GET /api/v1/notifications/unread/count` - Get unread count

## WebSocket

Connect to WebSocket at `ws://localhost:3001/api/v1/notifications` with:

```javascript
socket.emit('authenticate', { token: 'your_access_token', userId: 'user_001' });
```
