# PriorityFlow | Advanced Task Management Portal

A COMPLETE, production-ready Full-Stack Task Management Application built using the **MEVN/MERN (MySQL, Express, React, Node.js)** architecture. This project showcases industry-standard folder structures, SOLID principles, clean code patterns, validation layers, dark mode toggle, role-based database queries, and automatic audit logging.

---

## 🏗️ Project Architecture

```mermaid
graph TD
    Client[React SPA Frontend] <-->|HTTP Requests / JWT Bearer| APIGateway[Express Router & Controllers]
    APIGateway <-->|Services & Models| MySQLPool[(MySQL Database)]
    
    subgraph Frontend [React.js SPA]
        Client
        AuthCtx[Auth Context]
        ThemeCtx[Theme Context]
        AxiosClient[Axios API Client]
        Client --> AuthCtx
        Client --> ThemeCtx
        Client --> AxiosClient
    end
    
    subgraph Backend [Node.js / Express MVC]
        APIGateway
        AuthMiddleware[JWT Auth Middleware]
        ValMiddleware[Validation Layer]
        TaskController[Task & Audit Controllers]
        TaskService[Task & Auth Services]
        TaskModel[Raw SQL Models]
        
        APIGateway --> AuthMiddleware
        APIGateway --> ValMiddleware
        APIGateway --> TaskController
        TaskController --> TaskService
        TaskService --> TaskModel
    end
```

---

## 📁 Repository Folder Structure

```
o2h_project/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection pool setup
│   ├── controllers/
│   │   ├── authController.js     # User registration/login router handlers
│   │   └── taskController.js     # Task CRUD & stats query handlers
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT & Role validation filters
│   │   ├── errorMiddleware.js    # Global exception and 404 handlers
│   │   └── validationMiddleware.js # Input sanitizers (express-validator)
│   ├── models/
│   │   ├── userModel.js          # MySQL SQL user operations
│   │   ├── taskModel.js          # MySQL SQL task operations
│   │   └── activityModel.js      # MySQL SQL audit trail operations
│   ├── routes/
│   │   ├── authRoutes.js         # Endpoint definitions for /api/auth
│   │   └── taskRoutes.js         # Endpoint definitions for /api/tasks
│   ├── services/
│   │   ├── authService.js        # Auth logic and token creation
│   │   └── taskService.js        # Task logic and audit log generation
│   ├── .env                      # Environment config keys
│   ├── app.js                    # Express app instantiation
│   ├── package.json              # Backend dependencies
│   ├── schema.sql                # MySQL DDL query table creation
│   └── server.js                 # Backend listener entry point
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ActivityLog.jsx   # List of audit trails
    │   │   ├── EmptyState.jsx    # Null result banner
    │   │   ├── Navbar.jsx        # Branding and profile dropdowns
    │   │   ├── Sidebar.jsx       # Workspace navigation menu
    │   │   ├── Spinner.jsx       # Loading indicators
    │   │   ├── StatsCard.jsx     # Dashboard metric widgets
    │   │   ├── TaskCard.jsx      # Task item displays & action triggers
    │   │   ├── TaskModal.jsx     # Add/Edit task form
    │   │   ├── ThemeToggle.jsx   # Sun/Moon light switch
    │   │   └── Toast.jsx         # Flash pop-ups
    │   ├── context/
    │   │   ├── AuthContext.jsx   # Auth state provider
    │   │   └── ThemeContext.jsx  # Dark mode state provider
    │   ├── pages/
    │   │   ├── ActivitiesPage.jsx # Full page log audits
    │   │   ├── Dashboard.jsx     # Stats, breakdown progress, and PDF downloads
    │   │   ├── Login.jsx         # Authentication entry form
    │   │   ├── Profile.jsx       # Details editor
    │   │   ├── Register.jsx      # New account generator
    │   │   └── Tasks.jsx         # Task search, sorting, and pagination
    │   ├── services/
    │   │   └── api.js            # Axios client with JWT interceptor
    │   ├── App.jsx               # Application routes & layout wrapper
    │   ├── index.css             # Tailwind style imports & configurations
    │   └── main.jsx              # React DOM mounting bootstrap
    ├── index.html                # App template importing Outfit & Inter
    ├── package.json              # Frontend dependencies
    ├── postcss.config.js         # PostCSS config
    ├── tailwind.config.js        # Tailwind custom brands & dark settings
    └── vite.config.js            # Vite bundler configurations
```

---

## ⚡ Installation and Execution Steps

### 1. Database Setup (MySQL)
1. Open your MySQL Command Line or tool (e.g., MySQL Workbench, phpMyAdmin).
2. Execute the table creations defined in `backend/schema.sql`:
   ```sql
   SOURCE backend/schema.sql;
   ```
   *This initializes the `task_manager_db` database and the `users`, `tasks`, and `activity_logs` tables with optimal indexes.*

### 3. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure the `.env` file with your MySQL access credentials:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=task_manager_db
   JWT_SECRET=super_secret_jwt_key_for_task_portal_2026
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server starts on http://localhost:5000.*

### 4. Frontend Setup
1. Open a second terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the React development server:
   ```bash
   npm run dev
   ```
   *The application will boot up at http://localhost:3000.*

---

## 📝 Git Commit History Examples

Ensure you follow the conventional commits standard:
* `feat(auth): add JWT login controller and authorization guard middleware`
* `feat(tasks): implement search, status filtering, and paginated queries`
* `fix(db): correct task cascade constraint on user deletion`
* `style(ui): add glassmorphic styling andOutfit typography defaults`
* `docs(readme): create step-by-step setup walkthrough`
