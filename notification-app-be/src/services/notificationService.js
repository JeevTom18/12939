const db = require('../db/connection');

class NotificationService {
  async getAllNotifications(userId, filters = {}) {
    const { status = 'all', priority = 'all', type = 'all', page = 1, pageSize = 20 } = filters;
    const offset = (page - 1) * pageSize;

    let sql = `
      SELECT id, user_id, type, title, message, is_read, priority,
             created_at, updated_at, action_url, icon
      FROM notifications
      WHERE user_id = $1
    `;

    const conditions = [];
    const params = [userId];

    if (status !== 'all') {
      conditions.push(`is_read = ${status === 'read' ? 'true' : 'false'}`);
    }

    if (priority !== 'all') {
      conditions.push(`priority = $${params.length + 1}`);
      params.push(priority);
    }

    if (type !== 'all') {
      conditions.push(`type = $${params.length + 1}`);
      params.push(type);
    }

    if (conditions.length > 0) {
      sql += ' AND ' + conditions.join(' AND ');
    }

    sql += ' ORDER BY created_at DESC, id DESC LIMIT $1 OFFSET $2';
    sql += ` RETURNING count(*) OVER() as total_count`;

    const result = await db.query(sql, [userId, pageSize, offset]);
    const total = result.rows[0]?.total_count || 0;
    const notifications = result.rows;

    return { notifications, total, page, pageSize };
  }

  async getNotificationById(userId, notificationId) {
    const result = await db.query(
      'SELECT id, user_id, type, title, message, is_read, priority, created_at, updated_at, action_url, icon FROM notifications WHERE id = $1 AND user_id = $2',
      [notificationId, userId]
    );
    return result.rows[0] || null;
  }

  async markAsRead(userId, notificationId) {
    const result = await db.query(
      `UPDATE notifications
       SET is_read = true, updated_at = NOW()
       WHERE id = $1 AND user_id = $2
       RETURNING id, is_read, updated_at`,
      [notificationId, userId]
    );
    return result.rows[0];
  }

  async markAllAsRead(userId, filters = {}) {
    const { status = 'unread', types = [] } = filters;

    let sql = `UPDATE notifications SET is_read = true, updated_at = NOW() WHERE user_id = $1 AND is_read = false`;
    const params = [userId];

    if (types.length > 0) {
      sql += ` AND type = ANY($${params.length + 1})`;
      params.push(types);
    }

    const result = await db.query(sql, params);
    return { matchedCount: result.rowCount, updatedAt: new Date().toISOString() };
  }

  async deleteNotification(userId, notificationId) {
    const result = await db.query(
      'DELETE FROM notifications WHERE id = $1 AND user_id = $2 RETURNING id, created_at',
      [notificationId, userId]
    );
    return result.rows[0];
  }

  async getUnreadCount(userId) {
    const result = await db.query(
      'SELECT unread_count, updated_at FROM user_notification_counts WHERE user_id = $1',
      [userId]
    );

    if (result.rows.length > 0) {
      const countData = result.rows[0];

      const priorityBreakdown = await db.query(
        `SELECT priority, unread_count FROM user_notification_breakdowns
         WHERE user_id = $1 AND notification_type IN ('Placement', 'Result', 'Event')`,
        [userId]
      );

      const priorityMap = {};
      priorityBreakdown.rows.forEach(row => {
        priorityMap[row.priority] = row.unread_count;
      });

      const typeBreakdown = await db.query(
        `SELECT notification_type as type, unread_count FROM user_notification_breakdowns
         WHERE user_id = $1 AND priority IN ('high', 'normal', 'low')`,
        [userId]
      );

      const typeMap = {};
      typeBreakdown.rows.forEach(row => {
        typeMap[row.type] = row.unread_count;
      });

      return {
        unreadCount: countData.unread_count,
        byPriority: {
          low: priorityMap.low || 0,
          normal: priorityMap.normal || 0,
          high: priorityMap.high || 0
        },
        byType: typeMap,
        lastUpdated: countData.updated_at
      };
    }

    return {
      unreadCount: 0,
      byPriority: { low: 0, normal: 0, high: 0 },
      byType: {},
      lastUpdated: new Date().toISOString()
    };
  }
}

module.exports = new NotificationService();
