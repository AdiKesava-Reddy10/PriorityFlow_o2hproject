const db = require('../config/db');

class ActivityModel {
  // Create log entry
  static async create({ user_id, task_id = null, action, details }) {
    const query = 'INSERT INTO activity_logs (user_id, task_id, action, details) VALUES (?, ?, ?, ?)';
    const [result] = await db.execute(query, [user_id, task_id, action, details]);
    return { id: result.insertId, user_id, task_id, action, details };
  }

  // Find logs with role scoping
  static async findByUser({ user, limit = 20, offset = 0 }) {
    let query = `
      SELECT a.*, u.username, t.title as task_title 
      FROM activity_logs a 
      JOIN users u ON a.user_id = u.id 
      LEFT JOIN tasks t ON a.task_id = t.id
    `;
    const params = [];

    if (user.role !== 'admin') {
      query += ' WHERE a.user_id = ?';
      params.push(user.id);
    }

    query += ` ORDER BY a.created_at DESC LIMIT ${Number(limit)} OFFSET ${Number(offset)}`;

    const [rows] = await db.execute(query, params);
    return rows;
  }
}

module.exports = ActivityModel;
