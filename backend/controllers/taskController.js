const TaskService = require('../services/taskService');
const CommentModel = require('../models/commentModel');

class TaskController {
  // Create Task (SaaS version)
  static async createTask(req, res, next) {
    try {
      const { title, description, status, priority, project_id, assigned_to, progress, due_date } = req.body;
      const newTask = await TaskService.createTask(
        { title, description, status, priority, project_id, assigned_to, progress, due_date },
        req.user
      );

      res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: newTask
      });
    } catch (err) {
      next(err);
    }
  }

  // Get Tasks (with SaaS filtering options, search, sorting, pagination)
  static async getTasks(req, res, next) {
    try {
      const { status, priority, search, project_id, assigned_to, sortBy, order, limit = 10, offset = 0 } = req.query;
      
      const result = await TaskService.getTasks(
        { status, priority, search, project_id, assigned_to, sortBy, order, limit, offset },
        req.user
      );

      res.status(200).json({
        success: true,
        data: result.tasks,
        pagination: result.pagination
      });
    } catch (err) {
      next(err);
    }
  }

  // Get Task by ID
  static async getTaskById(req, res, next) {
    try {
      const taskId = req.params.id;
      const task = await TaskService.getTaskById(taskId, req.user);

      res.status(200).json({
        success: true,
        data: task
      });
    } catch (err) {
      next(err);
    }
  }

  // Update Task (SaaS version)
  static async updateTask(req, res, next) {
    try {
      const taskId = req.params.id;
      const { title, description, status, priority, project_id, assigned_to, progress, due_date } = req.body;
      
      const updatedTask = await TaskService.updateTask(
        taskId,
        { title, description, status, priority, project_id, assigned_to, progress, due_date },
        req.user
      );

      res.status(200).json({
        success: true,
        message: 'Task updated successfully',
        data: updatedTask
      });
    } catch (err) {
      next(err);
    }
  }

  // Delete Task
  static async deleteTask(req, res, next) {
    try {
      const taskId = req.params.id;
      const result = await TaskService.deleteTask(taskId, req.user);

      res.status(200).json({
        success: true,
        message: result.message
      });
    } catch (err) {
      next(err);
    }
  }

  // Get Dashboard Statistics
  static async getStats(req, res, next) {
    try {
      const stats = await TaskService.getDashboardStats(req.user);
      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (err) {
      next(err);
    }
  }

  // Get User Activity Logs
  static async getActivityLogs(req, res, next) {
    try {
      const { limit = 20, offset = 0 } = req.query;
      const logs = await TaskService.getActivityHistory({ limit, offset }, req.user);
      
      res.status(200).json({
        success: true,
        data: logs
      });
    } catch (err) {
      next(err);
    }
  }

  // Task Comments: Add Comment
  static async createComment(req, res, next) {
    try {
      const { comment } = req.body;
      const taskId = req.params.id;
      
      const newComment = await CommentModel.create({
        task_id: taskId,
        user_id: req.user.id,
        comment
      });

      res.status(201).json({
        success: true,
        data: newComment
      });
    } catch (err) {
      next(err);
    }
  }

  // Task Comments: Get Comments for Task
  static async getComments(req, res, next) {
    try {
      const taskId = req.params.id;
      const comments = await CommentModel.findByTaskId(taskId);
      
      res.status(200).json({
        success: true,
        data: comments
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = TaskController;
