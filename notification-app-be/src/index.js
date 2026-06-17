const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const notificationRoutes = require('./routes/notifications');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1/notifications', notificationRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('authenticate', (data, callback) => {
    if (data.token === process.env.ACCESS_TOKEN) {
      const userId = data.userId || 'user_001';
      socket.join(`user_${userId}`);
      socket.userId = userId;

      callback({
        type: 'connection.established',
        connectionId: socket.id,
        sessionId: `session_${Date.now()}`,
        protocolVersion: '1',
        serverTimestamp: new Date().toISOString(),
        data: {
          initialSync: {
            unreadCount: 2,
            lastUnreadId: 'notif_002',
            hasMore: true
          }
        }
      });
    } else {
      callback({
        type: 'connection.failed',
        errorCode: 'AUTH_EXPIRED',
        errorMessage: 'Invalid authentication token',
        reconnectAfter: 30000
      });
      socket.disconnect();
    }
  });

  socket.on('subscribe', (data) => {
    const { subscribedTypes, connectionId } = data;
    console.log(`User ${socket.userId} subscribed to:`, subscribedTypes);

    subscribedTypes.forEach(type => {
      socket.join(`type_${type}`);
    });

    io.to(socket.id).emit('subscription.confirmed', {
      type: 'subscription.confirmed',
      connectionId,
      subscribedTypes,
      timestamp: new Date().toISOString()
    });
  });

  socket.on('heartbeat.pong', (data) => {
    io.to(socket.id).emit('heartbeat.ping', {
      type: 'heartbeat.ping',
      timestamp: new Date().toISOString()
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    if (socket.userId) {
      socket.leave(`user_${socket.userId}`);
    }
  });
});

if (process.env.NODE_ENV !== 'test') {
  server.listen(process.env.PORT || 3001, () => {
    console.log(`Server running on port ${process.env.PORT || 3001}`);
    console.log(`WebSocket available at ws://localhost:${process.env.PORT || 3001}/api/v1/notifications`);
  });
}

module.exports = { app, io };
