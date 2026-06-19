const ProjectModel = require('../models/projectModel');
const ActivityModel = require('../models/activityModel');

class ProjectController {
  // Create Project
  static async createProject(req, res, next) {
    try {
      const { name, description, status, color } = req.body;
      const project = await ProjectModel.create({
        name,
        description,
        status,
        color,
        created_by: req.user.id
      });

      // Audit Log
      await ActivityModel.create({
        user_id: req.user.id,
        action: 'PROJECT_CREATE',
        details: `Created project: "${project.name}"`
      });

      res.status(201).json({
        success: true,
        data: project
      });
    } catch (err) {
      next(err);
    }
  }

  // Get Projects
  static async getProjects(req, res, next) {
    try {
      const projects = await ProjectModel.findAll();
      res.status(200).json({
        success: true,
        data: projects
      });
    } catch (err) {
      next(err);
    }
  }

  // Get Project by ID
  static async getProjectById(req, res, next) {
    try {
      const project = await ProjectModel.findById(req.params.id);
      if (!project) {
        return res.status(404).json({
          success: false,
          message: 'Project not found'
        });
      }
      res.status(200).json({
        success: true,
        data: project
      });
    } catch (err) {
      next(err);
    }
  }

  // Update Project
  static async updateProject(req, res, next) {
    try {
      const { name, description, status, color } = req.body;
      const project = await ProjectModel.update(req.params.id, { name, description, status, color });

      await ActivityModel.create({
        user_id: req.user.id,
        action: 'PROJECT_UPDATE',
        details: `Updated project settings for: "${project.name}"`
      });

      res.status(200).json({
        success: true,
        data: project
      });
    } catch (err) {
      next(err);
    }
  }

  // Delete Project
  static async deleteProject(req, res, next) {
    try {
      const project = await ProjectModel.findById(req.params.id);
      if (!project) {
        return res.status(404).json({
          success: false,
          message: 'Project not found'
        });
      }
      await ProjectModel.delete(req.params.id);

      await ActivityModel.create({
        user_id: req.user.id,
        action: 'PROJECT_DELETE',
        details: `Deleted project: "${project.name}"`
      });

      res.status(200).json({
        success: true,
        message: 'Project deleted successfully'
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = ProjectController;
