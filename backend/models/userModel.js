const db = require('../config/db');

class UserModel {
  // Create user
  static async create({ username, email, password, role = 'user' }) {
    const query = 'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)';
    const [result] = await db.execute(query, [username, email, password, role]);
    return { id: result.insertId, username, email, role };
  }

  // Find by Email
  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await db.execute(query, [email]);
    return rows.length > 0 ? rows[0] : null;
  }

  // Find by ID
  static async findById(id) {
    const query = 'SELECT id, username, email, role, created_at, updated_at FROM users WHERE id = ?';
    const [rows] = await db.execute(query, [id]);
    return rows.length > 0 ? rows[0] : null;
  }

  // Check username exists
  static async findByUsername(username) {
    const query = 'SELECT * FROM users WHERE username = ?';
    const [rows] = await db.execute(query, [username]);
    return rows.length > 0 ? rows[0] : null;
  }

  // Update profile
  static async update(id, { username, email }) {
    const query = 'UPDATE users SET username = ?, email = ? WHERE id = ?';
    await db.execute(query, [username, email, id]);
    return this.findById(id);
  }

  // Find all users (for assigning tasks/project teams)
  static async findAll() {
    const query = 'SELECT id, username, email, role, created_at FROM users ORDER BY username ASC';
    const [rows] = await db.execute(query);
    return rows;
  }
}

module.exports = UserModel;
