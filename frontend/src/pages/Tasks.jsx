import React, { useState, useEffect } from 'react';
import { taskAPI, projectAPI, authAPI } from '../services/api';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';
import { Search, Plus, Filter, Kanban, Table, Grid, ChevronLeft, ChevronRight, Calendar, User } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban', 'table', 'card'

  // Filter & Query parameters
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [projectId, setProjectId] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [order, setOrder] = useState('DESC');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Modal & Toast states
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');

  const limit = 9;

  // Load dropdown sources
  useEffect(() => {
    const loadSelectors = async () => {
      try {
        const [projRes, userRes] = await Promise.all([
          projectAPI.getProjects(),
          authAPI.getUsers()
        ]);
        setProjects(projRes.data.data);
        setUsers(userRes.data.data);
      } catch (err) {
        console.error('Failed to load filter dropdowns', err);
      }
    };
    loadSelectors();
  }, []);

  // Fetch tasks when filters/page changes
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const offset = (currentPage - 1) * limit;
      const res = await taskAPI.getTasks({
        search: search.trim() || undefined,
        status: status || undefined,
        priority: priority || undefined,
        project_id: projectId || undefined,
        assigned_to: assignedTo || undefined,
        sortBy,
        order,
        limit,
        offset
      });
      setTasks(res.data.data);
      setTotalPages(res.data.pagination.pages || 1);
    } catch (err) {
      setToastType('error');
      setToastMsg('Failed to load tasks list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [search, status, priority, projectId, assignedTo, sortBy, order, currentPage]);

  const handleSaveTask = async (taskData) => {
    try {
      if (editingTask) {
        await taskAPI.updateTask(editingTask.id, taskData);
        setToastMsg('Task updated successfully!');
      } else {
        await taskAPI.createTask(taskData);
        setToastMsg('Task created successfully!');
      }
      setToastType('success');
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      setToastType('error');
      setToastMsg(err.message || 'Failed to save task');
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await taskAPI.deleteTask(id);
      setToastType('success');
      setToastMsg('Task deleted successfully');
      fetchTasks();
    } catch (err) {
      setToastType('error');
      setToastMsg(err.message || 'Failed to delete task');
    }
  };

  const handleStatusToggle = async (task) => {
    const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
    const nextProgress = nextStatus === 'completed' ? 100 : 50;
    try {
      await taskAPI.updateTask(task.id, {
        status: nextStatus,
        progress: nextProgress
      });
      setToastType('success');
      setToastMsg('Task status toggled');
      fetchTasks();
    } catch (err) {
      setToastType('error');
      setToastMsg('Failed to toggle status');
    }
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  // Helper: group tasks for Kanban Board columns
  const getKanbanTasks = (colStatus) => {
    return tasks.filter(t => t.status === colStatus);
  };

  return (
    <div className="space-y-6">
      {toastMsg && <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight dark:text-slate-100 font-sans">
            Workspace Tasks
          </h1>
          <p className="text-sm text-slate-500 mt-1 dark:text-slate-400">
            Organize task backlogs, switch views, and filter boards in real-time.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggles */}
          <div className="flex border border-slate-200 rounded-xl p-1 bg-white dark:bg-slate-900 dark:border-slate-800 shadow-sm">
            <button
              onClick={() => setViewMode('kanban')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'kanban' ? 'bg-brand-50 text-brand-650 dark:bg-brand-950/20 dark:text-brand-400' : 'text-slate-400 hover:text-slate-600'}`}
              title="Kanban Board View"
            >
              <Kanban size={16} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'table' ? 'bg-brand-50 text-brand-650 dark:bg-brand-950/20 dark:text-brand-400' : 'text-slate-400 hover:text-slate-600'}`}
              title="Table Grid View"
            >
              <Table size={16} />
            </button>
            <button
              onClick={() => setViewMode('card')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'card' ? 'bg-brand-50 text-brand-650 dark:bg-brand-950/20 dark:text-brand-400' : 'text-slate-400 hover:text-slate-600'}`}
              title="Card Grid View"
            >
              <Grid size={16} />
            </button>
          </div>

          <button
            onClick={() => { setEditingTask(null); setModalOpen(true); }}
            className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-brand-500/20 active:scale-95 text-xs"
          >
            <Plus size={14} />
            Add Task
          </button>
        </div>
      </div>

      {/* Filters Ribbon */}
      <div className="bg-white border border-slate-100 dark:bg-slate-900 dark:border-slate-805 rounded-3xl p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {/* Search bar */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
              <Search size={14} />
            </span>
            <input
              type="text"
              placeholder="Search title, description..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-xs dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
            />
          </div>

          {/* Project filter */}
          <select
            value={projectId}
            onChange={(e) => { setProjectId(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-xs dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
          >
            <option value="">-- All Projects --</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          {/* Assignee filter */}
          <select
            value={assignedTo}
            onChange={(e) => { setAssignedTo(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-xs dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
          >
            <option value="">-- All Assignees --</option>
            {users.map(u => (
              <option key={u.id} value={u.id}>{u.username}</option>
            ))}
          </select>

          {/* Status filter */}
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-xs dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
          >
            <option value="">-- All Statuses --</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          {/* Priority filter */}
          <select
            value={priority}
            onChange={(e) => { setPriority(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-xs dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
          >
            <option value="">-- All Priorities --</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Sorting ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-50 dark:border-slate-800/80">
          <div className="flex items-center gap-2.5 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
            <Filter size={12} />
            <span>Sorting Options:</span>
          </div>

          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-2 py-1 rounded-lg border border-slate-200 bg-white outline-none text-[10px] font-bold text-slate-500 dark:bg-slate-950 dark:border-slate-800"
            >
              <option value="created_at">Date Created</option>
              <option value="due_date">Due Date</option>
              <option value="progress">Progress %</option>
              <option value="title">Alphabetical</option>
            </select>

            <select
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              className="px-2 py-1 rounded-lg border border-slate-200 bg-white outline-none text-[10px] font-bold text-slate-500 dark:bg-slate-950 dark:border-slate-800"
            >
              <option value="DESC">Descending</option>
              <option value="ASC">Ascending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Boards View */}
      {loading ? (
        <Spinner size="large" />
      ) : tasks.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <p className="text-slate-400 text-sm">No tasks matched your query. Add a task to populate the board!</p>
        </div>
      ) : (
        <>
          {/* 1. Kanban Board View */}
          {viewMode === 'kanban' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {/* Columns */}
              {['pending', 'in_progress', 'completed'].map((colStatus) => {
                const colTasks = getKanbanTasks(colStatus);
                const titles = { pending: 'Backlog', in_progress: 'In Progress', completed: 'Completed' };
                const headerColors = { pending: 'bg-amber-500', in_progress: 'bg-brand-500', completed: 'bg-emerald-500' };

                return (
                  <div key={colStatus} className="space-y-4 bg-slate-50/50 p-4 rounded-3xl border border-slate-100/80 dark:bg-slate-900/30 dark:border-slate-850">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800/80">
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${headerColors[colStatus]}`} />
                        <h3 className="font-bold text-slate-800 dark:text-slate-150 text-sm">{titles[colStatus]}</h3>
                      </div>
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-lg dark:bg-slate-850 dark:text-slate-400">
                        {colTasks.length}
                      </span>
                    </div>

                    <div className="space-y-3 overflow-y-auto max-h-[70vh] pr-1">
                      {colTasks.length === 0 ? (
                        <p className="text-center text-slate-400 text-[10px] py-8 italic">Empty column</p>
                      ) : (
                        colTasks.map(task => (
                          <TaskCard
                            key={task.id}
                            task={task}
                            onEdit={openEditModal}
                            onDelete={handleDeleteTask}
                            onStatusToggle={handleStatusToggle}
                          />
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 2. Table Grid View */}
          {viewMode === 'table' && (
            <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm dark:bg-slate-900 dark:border-slate-850">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/55 dark:bg-slate-850/50 text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                      <th className="py-4 px-6">Task Title</th>
                      <th className="py-4 px-6">Project</th>
                      <th className="py-4 px-6">Priority</th>
                      <th className="py-4 px-6">Progress</th>
                      <th className="py-4 px-6">Due Date</th>
                      <th className="py-4 px-6">Assignee</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800/80 text-xs text-slate-700 dark:text-slate-300">
                    {tasks.map((task) => (
                      <tr key={task.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/20 transition-all">
                        <td className="py-4 px-6 font-bold flex items-center gap-2">
                          <button
                            onClick={() => handleStatusToggle(task)}
                            className={task.status === 'completed' ? 'text-emerald-500' : 'text-slate-300'}
                          >
                            <CheckCircle size={14} fill={task.status === 'completed' ? 'currentColor' : 'none'} />
                          </button>
                          <span className={task.status === 'completed' ? 'line-through text-slate-400' : ''}>
                            {task.title}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          {task.project_name ? (
                            <span
                              className="px-2 py-0.5 rounded text-[10px] text-white"
                              style={{ backgroundColor: task.project_color }}
                            >
                              {task.project_name}
                            </span>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <span className="uppercase font-semibold text-[10px]">{task.priority}</span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[10px] min-w-[28px]">{task.progress}%</span>
                            <div className="w-16 bg-slate-100 h-1 rounded-full overflow-hidden dark:bg-slate-800">
                              <div
                                className="h-full bg-brand-500 rounded-full"
                                style={{ width: `${task.progress}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'N/A'}
                        </td>
                        <td className="py-4 px-6">
                          {task.assignee_name || 'Unassigned'}
                        </td>
                        <td className="py-4 px-6 text-right space-x-1.5">
                          <button
                            onClick={() => openEditModal(task)}
                            className="text-brand-500 hover:text-brand-600 font-semibold"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteTask(task.id)}
                            className="text-rose-500 hover:text-rose-600 font-semibold"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. Card Grid View */}
          {viewMode === 'card' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={openEditModal}
                  onDelete={handleDeleteTask}
                  onStatusToggle={handleStatusToggle}
                />
              ))}
            </div>
          )}

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
              <span className="text-xs text-slate-400 dark:text-slate-500">
                Page <span className="font-bold">{currentPage}</span> of <span className="font-bold">{totalPages}</span>
              </span>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 transition-all dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-950 flex items-center gap-1"
                >
                  <ChevronLeft size={14} />
                  Prev
                </button>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 transition-all dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-950 flex items-center gap-1"
                >
                  Next
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Edit/Add Modal */}
      {modalOpen && (
        <TaskModal
          task={editingTask}
          onClose={() => setModalOpen(false)}
          onSave={handleSaveTask}
        />
      )}
    </div>
  );
};

export default Tasks;
