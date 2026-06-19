const TaskModel = require('../models/taskModel');
const ActivityModel = require('../models/activityModel');

class TaskService {
  // Create a new task
  static async createTask(taskData, currentUser) {
    const newTask = await TaskModel.create({
      user_id: currentUser.id,
      title: taskData.title,
      description: taskData.description,
      status: taskData.status,
      priority: taskData.priority,
      project_id: taskData.project_id,
      assigned_to: taskData.assigned_to,
      progress: taskData.progress,
      due_date: taskData.due_date
    });

    // Audit log
    await ActivityModel.create({
      user_id: currentUser.id,
      task_id: newTask.id,
      action: 'TASK_CREATE',
      details: `Created task: "${newTask.title}"`
    });

    return newTask;
  }

  // Get filtered/paginated tasks (SaaS version)
  static async getTasks(filters, currentUser) {
    const tasks = await TaskModel.findAll({
      user: currentUser,
      status: filters.status,
      priority: filters.priority,
      search: filters.search,
      project_id: filters.project_id,
      assigned_to: filters.assigned_to,
      sortBy: filters.sortBy,
      order: filters.order,
      limit: filters.limit,
      offset: filters.offset
    });

    const total = await TaskModel.count({
      user: currentUser,
      status: filters.status,
      priority: filters.priority,
      project_id: filters.project_id,
      assigned_to: filters.assigned_to,
      search: filters.search
    });

    return {
      tasks,
      pagination: {
        total,
        limit: Number(filters.limit),
        offset: Number(filters.offset),
        pages: Math.ceil(total / Number(filters.limit))
      }
    };
  }

  // Get task by ID with authorization checks
  static async getTaskById(taskId, currentUser) {
    const task = await TaskModel.findById(taskId);
    if (!task) {
      const error = new Error('Task not found');
      error.statusCode = 404;
      throw error;
    }

    // Auth check: normal user can only get authorized tasks
    if (currentUser.role !== 'admin' && task.user_id !== currentUser.id && task.assigned_to !== currentUser.id) {
      const error = new Error('Unauthorized access to this task');
      error.statusCode = 403;
      throw error;
    }

    return task;
  }

  // Update an existing task (SaaS version)
  static async updateTask(taskId, updateData, currentUser) {
    // Check if task exists and check authorization
    const task = await this.getTaskById(taskId, currentUser);

    const updatedTask = await TaskModel.update(taskId, {
      title: updateData.title || task.title,
      description: updateData.description || task.description,
      status: updateData.status || task.status,
      priority: updateData.priority || task.priority,
      project_id: updateData.project_id !== undefined ? updateData.project_id : task.project_id,
      assigned_to: updateData.assigned_to !== undefined ? updateData.assigned_to : task.assigned_to,
      progress: updateData.progress !== undefined ? updateData.progress : task.progress,
      due_date: updateData.due_date !== undefined ? updateData.due_date : task.due_date
    });

    // Audit log
    await ActivityModel.create({
      user_id: currentUser.id,
      task_id: taskId,
      action: 'TASK_UPDATE',
      details: `Updated task: "${updatedTask.title}"`
    });

    return updatedTask;
  }

  // Delete a task
  static async deleteTask(taskId, currentUser) {
    // Check if task exists and check authorization
    const task = await this.getTaskById(taskId, currentUser);

    const success = await TaskModel.delete(taskId);
    if (!success) {
      throw new Error('Task could not be deleted');
    }

    // Audit log
    await ActivityModel.create({
      user_id: currentUser.id,
      task_id: null,
      action: 'TASK_DELETE',
      details: `Deleted task: "${task.title}" (ID: ${taskId})`
    });

    return { message: 'Task deleted successfully' };
  }

  // Fetch metrics for the dashboard
  static async getDashboardStats(currentUser) {
    return await TaskModel.getStats(currentUser);
  }

  // Fetch activity history
  static async getActivityHistory(filters, currentUser) {
    const limit = filters.limit || 20;
    const offset = filters.offset || 0;
    const activities = await ActivityModel.findByUser({
      user: currentUser,
      limit,
      offset
    });
    return activities;
  }
}

module.exports = TaskService;
