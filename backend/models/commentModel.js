const db = require('../config/db');

class CommentModel {
  static async create({ task_id, user_id, comment }) {
    const query = 'INSERT INTO task_comments (task_id, user_id, comment) VALUES (?, ?, ?)';
    const [result] = await db.execute(query, [task_id, user_id, comment]);
    return this.findById(result.insertId);
  }

  static async findById(id) {
    const query = `
      SELECT tc.*, u.username 
      FROM task_comments tc 
      JOIN users u ON tc.user_id = u.id 
      WHERE tc.id = ?
    `;
    const [rows] = await db.execute(query, [id]);
    return rows.length > 0 ? rows[0] : null;
  }

  static async findByTaskId(taskId) {
    const query = `
      SELECT tc.*, u.username 
      FROM task_comments tc 
      JOIN users u ON tc.user_id = u.id 
      WHERE tc.task_id = ? 
      ORDER BY tc.created_at ASC
    `;
    const [rows] = await db.execute(query, [taskId]);
    return rows;
  }
}

module.exports = CommentModel;
