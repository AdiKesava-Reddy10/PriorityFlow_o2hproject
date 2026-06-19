const db = require('../config/db');

class TaskModel {
  // Create task
  static async create({ user_id, title, description, status = 'pending', priority = 'medium', project_id = null, assigned_to = null, progress = 0, due_date = null }) {
    const query = `
      INSERT INTO tasks (user_id, project_id, assigned_to, title, description, status, priority, progress, due_date) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(query, [
      user_id, 
      project_id || null, 
      assigned_to || null, 
      title, 
      description, 
      status, 
      priority, 
      progress, 
      due_date || null
    ]);
    return this.findById(result.insertId);
  }

  // Find single task by ID
  static async findById(id) {
    const query = `
      SELECT t.*, u.username as owner_name, 
             assignee.username as assignee_name,
             p.name as project_name, p.color as project_color
      FROM tasks t 
      JOIN users u ON t.user_id = u.id 
      LEFT JOIN users assignee ON t.assigned_to = assignee.id
      LEFT JOIN projects p ON t.project_id = p.id
      WHERE t.id = ?
    `;
    const [rows] = await db.execute(query, [id]);
    return rows.length > 0 ? rows[0] : null;
  }

  // Find all tasks with filter, search, pagination, and sorting
  static async findAll({ user, status, priority, search, project_id, assigned_to, sortBy = 'created_at', order = 'DESC', limit = 10, offset = 0 }) {
    let query = `
      SELECT t.*, u.username as owner_name,
             assignee.username as assignee_name,
             p.name as project_name, p.color as project_color
      FROM tasks t 
      JOIN users u ON t.user_id = u.id
      LEFT JOIN users assignee ON t.assigned_to = assignee.id
      LEFT JOIN projects p ON t.project_id = p.id
    `;
    const params = [];
    const conditions = [];

    // Role-based access: Users see tasks related to them or their assigned projects, Admins see all
    if (user.role !== 'admin') {
      conditions.push('(t.user_id = ? OR t.assigned_to = ? OR t.project_id IN (SELECT id FROM projects WHERE created_by = ?))');
      params.push(user.id, user.id, user.id);
    }

    // Filters
    if (status) {
      conditions.push('t.status = ?');
      params.push(status);
    }
    if (priority) {
      conditions.push('t.priority = ?');
      params.push(priority);
    }
    if (project_id) {
      conditions.push('t.project_id = ?');
      params.push(project_id);
    }
    if (assigned_to) {
      conditions.push('t.assigned_to = ?');
      params.push(assigned_to);
    }

    // Search (title or description)
    if (search) {
      conditions.push('(t.title LIKE ? OR t.description LIKE ?)');
      const wildCardSearch = `%${search}%`;
      params.push(wildCardSearch, wildCardSearch);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    // Sorting (whitelisting keys)
    const allowedSortBy = ['created_at', 'updated_at', 'title', 'priority', 'status', 'due_date', 'progress'];
    const allowedOrder = ['ASC', 'DESC'];
    const finalSortBy = allowedSortBy.includes(sortBy) ? sortBy : 'created_at';
    const finalOrder = allowedOrder.includes(order.toUpperCase()) ? order.toUpperCase() : 'DESC';

    query += ` ORDER BY t.${finalSortBy} ${finalOrder}`;

    // Pagination
    query += ` LIMIT ${Number(limit)} OFFSET ${Number(offset)}`;

    const [rows] = await db.execute(query, params);
    return rows;
  }

  // Count total tasks matching the criteria (for pagination)
  static async count({ user, status, priority, search, project_id, assigned_to }) {
    let query = 'SELECT COUNT(*) as total FROM tasks t';
    const params = [];
    const conditions = [];

    if (user.role !== 'admin') {
      conditions.push('(t.user_id = ? OR t.assigned_to = ?)');
      params.push(user.id, user.id);
    }

    if (status) {
      conditions.push('t.status = ?');
      params.push(status);
    }
    if (priority) {
      conditions.push('t.priority = ?');
      params.push(priority);
    }
    if (project_id) {
      conditions.push('t.project_id = ?');
      params.push(project_id);
    }
    if (assigned_to) {
      conditions.push('t.assigned_to = ?');
      params.push(assigned_to);
    }

    if (search) {
      conditions.push('(t.title LIKE ? OR t.description LIKE ?)');
      const wildCardSearch = `%${search}%`;
      params.push(wildCardSearch, wildCardSearch);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    const [rows] = await db.execute(query, params);
    return rows[0].total;
  }

  // Update task
  static async update(id, { title, description, status, priority, project_id, assigned_to, progress, due_date }) {
    const query = `
      UPDATE tasks 
      SET title = ?, description = ?, status = ?, priority = ?, project_id = ?, assigned_to = ?, progress = ?, due_date = ? 
      WHERE id = ?
    `;
    await db.execute(query, [
      title, 
      description, 
      status, 
      priority, 
      project_id || null, 
      assigned_to || null, 
      progress || 0, 
      due_date || null,
      id
    ]);
    return this.findById(id);
  }

  // Delete task
  static async delete(id) {
    const query = 'DELETE FROM tasks WHERE id = ?';
    const [result] = await db.execute(query, [id]);
    return result.affectedRows > 0;
  }

  // Get statistics for the dashboard
  static async getStats(user) {
    let conditions = '';
    const params = [];

    if (user.role !== 'admin') {
      conditions = 'WHERE user_id = ? OR assigned_to = ?';
      params.push(user.id, user.id);
    }

    // Status counts
    const statusQuery = `
      SELECT status, COUNT(*) as count 
      FROM tasks 
      ${conditions} 
      GROUP BY status
    `;

    // Priority counts
    const priorityQuery = `
      SELECT priority, COUNT(*) as count 
      FROM tasks 
      ${conditions} 
      GROUP BY priority
    `;

    // Trend analysis (tasks created over time)
    const trendQuery = `
      SELECT DATE_FORMAT(created_at, '%Y-%m-%d') as date, COUNT(*) as count 
      FROM tasks 
      ${conditions} 
      GROUP BY date 
      ORDER BY date ASC 
      LIMIT 15
    `;

    // Overdue task counter
    const overdueQuery = `
      SELECT COUNT(*) as count 
      FROM tasks 
      ${conditions ? conditions + ' AND' : 'WHERE'} due_date < CURDATE() AND status != 'completed'
    `;
    const overdueParams = [...params];

    const [statusRows] = await db.execute(statusQuery, params);
    const [priorityRows] = await db.execute(priorityQuery, params);
    const [trendRows] = await db.execute(trendQuery, params);
    const [overdueRows] = await db.execute(overdueQuery, overdueParams);

    return {
      statusStats: statusRows,
      priorityStats: priorityRows,
      trendStats: trendRows,
      overdueCount: overdueRows[0]?.count || 0
    };
  }
}

module.exports = TaskModel;
