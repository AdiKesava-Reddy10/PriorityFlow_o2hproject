const AuthService = require('../services/authService');
const UserModel = require('../models/userModel');

class AuthController {
  // Register User
  static async register(req, res, next) {
    try {
      const { username, email, password, role } = req.body;
      const result = await AuthService.register({ username, email, password, role });
      
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: result
      });
    } catch (err) {
      err.statusCode = 400;
      next(err);
    }
  }

  // Login User
  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login({ email, password });

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: result
      });
    } catch (err) {
      err.statusCode = 401;
      next(err);
    }
  }

  // Get User Profile
  static async getProfile(req, res, next) {
    try {
      const userId = req.user.id;
      const user = await UserModel.findById(userId);
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      res.status(200).json({
        success: true,
        data: user
      });
    } catch (err) {
      next(err);
    }
  }

  // Update Profile
  static async updateProfile(req, res, next) {
    try {
      const userId = req.user.id;
      const { username, email } = req.body;
      
      const updatedUser = await UserModel.update(userId, { username, email });
      
      res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: updatedUser
      });
    } catch (err) {
      next(err);
    }
  }

  // Get all users (new, for SaaS assignment lists)
  static async getUsers(req, res, next) {
    try {
      const users = await UserModel.findAll();
      res.status(200).json({
        success: true,
        data: users
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = AuthController;
