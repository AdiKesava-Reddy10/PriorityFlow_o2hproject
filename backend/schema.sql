-- Drop existing tables if they exist (in reverse dependency order)
DROP TABLE IF EXISTS activity_logs;
DROP TABLE IF EXISTS task_attachments;
DROP TABLE IF EXISTS task_comments;
DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS users;

-- Create Database if not exists
CREATE DATABASE IF NOT EXISTS task_manager_db;
USE task_manager_db;

-- 1. Users Table (Supports Admin/Member workspace roles)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user', -- 'admin', 'user', 'manager'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Projects Table (New)
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    status VARCHAR(20) DEFAULT 'planning', -- 'planning', 'active', 'completed', 'on_hold'
    color VARCHAR(7) DEFAULT '#1185df', -- Hex color tag
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_projects_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Tasks Table (Updated with Project reference, due date, progress, and assignee)
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL, -- Owner/Creator of the task
    project_id INT NULL, -- Link to SaaS project
    assigned_to INT NULL, -- Assigned developer/member
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'in_progress', 'completed', 'overdue'
    priority VARCHAR(20) DEFAULT 'medium', -- 'low', 'medium', 'high'
    progress INT DEFAULT 0, -- 0 to 100% completion progress
    due_date DATE NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_tasks_project (project_id),
    INDEX idx_tasks_status (status),
    INDEX idx_tasks_priority (priority),
    INDEX idx_tasks_due (due_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Task Comments Table (New)
CREATE TABLE task_comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    user_id INT NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_comments_task (task_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Task Attachments Table (New)
CREATE TABLE task_attachments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(512) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    INDEX idx_attachments_task (task_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Activity History Table (Audit Log)
CREATE TABLE activity_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    task_id INT NULL,
    action VARCHAR(255) NOT NULL, -- 'TASK_CREATE', 'TASK_STATUS_UPDATE', 'PROJECT_CREATE', etc.
    details TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_activity_user (user_id),
    INDEX idx_activity_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- SEED DATA (Pre-populated Workspace records)
-- Password for both users is: password123
-- ==========================================

-- Seed Users
INSERT INTO users (id, username, email, password, role) VALUES 
(1, 'alex_admin', 'admin@priorityflow.com', '$2a$10$vI8aWBnW3fID.1SpRv.5OeyU8IErr6vS.u85dJqX47p6UMbK1Sp5y', 'admin'),
(2, 'sarah_dev', 'sarah@priorityflow.com', '$2a$10$vI8aWBnW3fID.1SpRv.5OeyU8IErr6vS.u85dJqX47p6UMbK1Sp5y', 'user');

-- Seed Projects
INSERT INTO projects (id, name, description, status, color, created_by) VALUES 
(1, 'SaaS Landing Page', 'Marketing website layouts and checkout funnel configurations.', 'active', '#1185df', 1),
(2, 'Mobile Client Core', 'React Native client initialization and JWT token exchange flows.', 'active', '#10b981', 1);

-- Seed Tasks
INSERT INTO tasks (id, user_id, project_id, assigned_to, title, description, status, priority, progress, due_date) VALUES 
(1, 1, 1, 1, 'Setup JWT Token Auth Middleware', 'Implement stateless JWT authentication filters on the backend route gates to prevent unauthorized access.', 'in_progress', 'high', 50, DATE_ADD(CURDATE(), INTERVAL 2 DAY)),
(2, 1, 1, 2, 'Design Landing Page Grid', 'Create responsive layout cards showcasing pricing tiers, product features, and user testimonials on the landing page.', 'completed', 'medium', 100, DATE_SUB(CURDATE(), INTERVAL 1 DAY)),
(3, 1, 1, 2, 'Configure Database Connection Pooling', 'Update the mysql2 driver settings to create a concurrent pool size of 10 connections for optimal query speeds.', 'pending', 'high', 0, DATE_ADD(CURDATE(), INTERVAL 5 DAY)),
(4, 1, 2, 2, 'Setup Dark Mode Palette Styles', 'Add class-based dark mode toggles to Tailwind settings and map custom slate background variables for dark-mode screens.', 'completed', 'low', 100, CURDATE()),
(5, 1, 2, 1, 'Build jsPDF Report Exporter', 'Develop client-side PDF document generation service to output task list metrics and project summary sheets.', 'in_progress', 'medium', 75, DATE_ADD(CURDATE(), INTERVAL 3 DAY)),
(6, 1, 2, 2, 'Create Calendar UI Month Grid', 'Implement a 35-day grid calendar visualizer showing active tasks on each day cell dynamically in React.', 'pending', 'low', 0, DATE_ADD(CURDATE(), INTERVAL 6 DAY));

-- Seed Comments
INSERT INTO task_comments (task_id, user_id, comment) VALUES 
(1, 2, 'I started working on this yesterday. Will submit a PR today.'),
(1, 1, 'Looks good, make sure to add integration tests for verifyToken.'),
(5, 1, 'The PDF looks great, but let us verify landscape page margins.');

-- Seed Activity Logs
INSERT INTO activity_logs (user_id, task_id, action, details) VALUES 
(1, 1, 'TASK_CREATE', 'Created task: "Setup JWT Token Auth Middleware"'),
(1, 2, 'TASK_CREATE', 'Created task: "Design Landing Page Grid"'),
(1, 3, 'TASK_CREATE', 'Created task: "Configure Database Connection Pooling"');
