const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key_for_task_portal_2026';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

class AuthService {
  // Register user service
  static async register({ username, email, password, role }) {
    // Check if email already registered
    const existingEmail = await UserModel.findByEmail(email);
    if (existingEmail) {
      throw new Error('Email is already registered');
    }

    // Check if username already exists
    const existingUsername = await UserModel.findByUsername(username);
    if (existingUsername) {
      throw new Error('Username is already taken');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const newUser = await UserModel.create({
      username,
      email,
      password: hashedPassword,
      role
    });

    // Generate Token
    const token = this.generateToken(newUser);

    return { user: newUser, token };
  }

  // Login service
  static async login({ email, password }) {
    // Find user
    const user = await UserModel.findByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid email or password');
    }

    // Prepare profile info without password
    const userProfile = {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    };

    // Generate token
    const token = this.generateToken(userProfile);

    return { user: userProfile, token };
  }

  // Token generator utility
  static generateToken(user) {
    return jwt.sign(
      { id: user.id, username: user.username, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );
  }
}

module.exports = AuthService;
