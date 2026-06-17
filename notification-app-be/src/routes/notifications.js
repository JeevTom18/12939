const express = require('express');
const router = express.Router();
const notificationService = require('../services/notificationService');

// GET /api/v1/notifications
router.get('/', async (req, res) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required'
        }
      });
    }

    const filters = {
      status: req.query.status || 'all',
      priority: req.query.priority || 'all',
      type: req.query.type || 'all',
      page: parseInt(req.query.page) || 1,
      pageSize: Math.min(parseInt(req.query.pageSize) || 20, 100)
    };

    const result = await notificationService.getAllNotifications(userId, filters);
    const totalPages = Math.ceil(result.total / result.pageSize);

    res.json({
      data: result.notifications,
      pagination: {
        page: result.page,
        pageSize: result.pageSize,
        totalItems: result.total,
        totalPages: totalPages,
        hasNextPage: result.page < totalPages,
        hasPrevPage: result.page > 1
      },
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Failed to fetch notifications'
      },
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  }
});

// GET /api/v1/notifications/:id
router.get('/:id', async (req, res) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required'
        }
      });
    }

    const notification = await notificationService.getNotificationById(
      userId,
      req.params.id
    );

    if (!notification) {
      return res.status(404).json({
        error: {
          code: 'NOT_FOUND',
          message: 'Notification not found'
        },
        meta: {
          requestId: `req_${Date.now()}`,
          timestamp: new Date().toISOString()
        }
      });
    }

    res.json({
      data: notification,
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error fetching notification:', error);
    res.status(500).json({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Failed to fetch notification'
      },
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  }
});

// PATCH /api/v1/notifications/:id/read
router.patch('/:id/read', async (req, res) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required'
        }
      });
    }

    const result = await notificationService.markAsRead(
      userId,
      req.params.id
    );

    if (!result) {
      return res.status(404).json({
        error: {
          code: 'NOT_FOUND',
          message: 'Notification not found'
        },
        meta: {
          requestId: `req_${Date.now()}`,
          timestamp: new Date().toISOString()
        }
      });
    }

    res.json({
      data: result,
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error marking notification as read:', error);
    res.status(500).json({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Failed to mark notification as read'
      },
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  }
});

// PATCH /api/v1/notifications/read-all
router.patch('/read-all', async (req, res) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required'
        }
      });
    }

    const filter = req.body.filter || {};
    const result = await notificationService.markAllAsRead(userId, filter);

    res.json({
      data: result,
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error marking all as read:', error);
    res.status(500).json({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Failed to mark all notifications as read'
      },
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  }
});

// DELETE /api/v1/notifications/:id
router.delete('/:id', async (req, res) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required'
        }
      });
    }

    const result = await notificationService.deleteNotification(
      userId,
      req.params.id
    );

    if (!result) {
      return res.status(404).json({
        error: {
          code: 'NOT_FOUND',
          message: 'Notification not found'
        },
        meta: {
          requestId: `req_${Date.now()}`,
          timestamp: new Date().toISOString()
        }
      });
    }

    res.json({
      data: {
        id: result.id,
        deleted: true,
        deletedAt: new Date().toISOString()
      },
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error deleting notification:', error);
    res.status(500).json({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Failed to delete notification'
      },
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  }
});

// GET /api/v1/notifications/unread/count
router.get('/unread/count', async (req, res) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required'
        }
      });
    }

    const countData = await notificationService.getUnreadCount(userId);

    res.json({
      data: countData,
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error fetching unread count:', error);
    res.status(500).json({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Failed to fetch unread count'
      },
      meta: {
        requestId: `req_${Date.now()}`,
        timestamp: new Date().toISOString()
      }
    });
  }
});

module.exports = router;
