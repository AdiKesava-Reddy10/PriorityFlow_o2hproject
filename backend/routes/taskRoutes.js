const express = require('express');
const router = express.Router();
const TaskController = require('../controllers/taskController');
const { authenticateToken } = require('../middleware/authMiddleware');
const { validateTask } = require('../middleware/validationMiddleware');

// All routes require authentication
router.use(authenticateToken);

// Dashboard and audit log (Must be declared before /:id parameter matching)
router.get('/stats', TaskController.getStats);
router.get('/activities', TaskController.getActivityLogs);

// Task CRUD
router.post('/', validateTask, TaskController.createTask);
router.get('/', TaskController.getTasks);
router.get('/:id', TaskController.getTaskById);
router.put('/:id', validateTask, TaskController.updateTask);
router.delete('/:id', TaskController.deleteTask);

// Task Comments
router.post('/:id/comments', TaskController.createComment);
router.get('/:id/comments', TaskController.getComments);

module.exports = router;
