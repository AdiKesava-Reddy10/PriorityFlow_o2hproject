const db = require('../config/db');

class ProjectModel {
  // Create Project
  static async create({ name, description, status = 'active', color = '#1185df', created_by }) {
    const query = 'INSERT INTO projects (name, description, status, color, created_by) VALUES (?, ?, ?, ?, ?)';
    const [result] = await db.execute(query, [name, description, status, color, created_by]);
    return this.findById(result.insertId);
  }

  // Find single Project by ID
  static async findById(id) {
    const query = `
      SELECT p.*, u.username as creator_name 
      FROM projects p
      JOIN users u ON p.created_by = u.id
      WHERE p.id = ?
    `;
    const [rows] = await db.execute(query, [id]);
    return rows.length > 0 ? rows[0] : null;
  }

  // Find all projects
  static async findAll() {
    const query = `
      SELECT p.*, u.username as creator_name,
             (SELECT COUNT(*) FROM tasks t WHERE t.project_id = p.id) as task_count,
             (SELECT AVG(t.progress) FROM tasks t WHERE t.project_id = p.id) as average_progress
      FROM projects p
      JOIN users u ON p.created_by = u.id
      ORDER BY p.created_at DESC
    `;
    const [rows] = await db.execute(query);
    return rows;
  }

  // Update Project
  static async update(id, { name, description, status, color }) {
    const query = `
      UPDATE projects 
      SET name = ?, description = ?, status = ?, color = ? 
      WHERE id = ?
    `;
    await db.execute(query, [name, description, status, color, id]);
    return this.findById(id);
  }

  // Delete Project
  static async delete(id) {
    const query = 'DELETE FROM projects WHERE id = ?';
    const [result] = await db.execute(query, [id]);
    return result.affectedRows > 0;
  }
}

module.exports = ProjectModel;
