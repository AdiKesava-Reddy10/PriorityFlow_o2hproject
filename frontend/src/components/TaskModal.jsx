import React, { useState, useEffect } from 'react';
import { projectAPI, authAPI } from '../services/api';
import { X, Calendar, AlertCircle } from 'lucide-react';

const TaskModal = ({ task = null, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [priority, setPriority] = useState('medium');
  const [projectId, setProjectId] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [progress, setProgress] = useState(0);
  const [dueDate, setDueDate] = useState('');
  
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Load lists for project & member selectors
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
        console.error('Failed to load modal dropdowns', err);
      }
    };
    loadSelectors();
  }, []);

  // Set values if editing
  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setStatus(task.status || 'pending');
      setPriority(task.priority || 'medium');
      setProjectId(task.project_id || '');
      setAssignedTo(task.assigned_to || '');
      setProgress(task.progress || 0);
      setDueDate(task.due_date ? task.due_date.split('T')[0] : '');
    }
  }, [task]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Task Title is required');
      return;
    }
    if (description.trim().length < 20) {
      setError('Description must be at least 20 characters long');
      return;
    }

    try {
      setSubmitting(true);
      await onSave({
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
        project_id: projectId ? Number(projectId) : null,
        assigned_to: assignedTo ? Number(assignedTo) : null,
        progress: Number(progress),
        due_date: dueDate || null
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save task details');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-100 dark:bg-slate-900 dark:border-slate-805 rounded-3xl max-w-xl w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200 overflow-y-auto max-h-[90vh] scrollbar-none">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-50 pb-4 mb-4 dark:border-slate-800/80">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            {task ? 'Edit Task Settings' : 'Create SaaS Task'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-50 text-slate-400 hover:text-slate-650 rounded-xl transition-all dark:hover:bg-slate-850"
          >
            <X size={18} />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 text-rose-800 dark:bg-rose-955/20 dark:border-rose-900/30 dark:text-rose-405 text-xs font-medium">
            <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-wider mb-2">
              Task Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Write integration test suites"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[10px] font-semibold text-slate-455 uppercase tracking-wider mb-2">
              Task Description (Min 20 characters)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail the scope of work, technical requirements, and completion metrics..."
              rows={4}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm resize-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
              required
            />
            <p className="text-[10px] text-slate-400 mt-1.5 text-right font-semibold">
              Length: {description.trim().length} chars
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Status */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-455 uppercase tracking-wider mb-2">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-455 uppercase tracking-wider mb-2">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {/* Project */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-455 uppercase tracking-wider mb-2">
                Project Board Link
              </label>
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
              >
                <option value="">-- No Project --</option>
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            {/* Assignee */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-455 uppercase tracking-wider mb-2">
                Assignee (Team Member)
              </label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
              >
                <option value="">-- Unassigned --</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>{u.username} ({u.role})</option>
                ))}
              </select>
            </div>

            {/* Due date */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-455 uppercase tracking-wider mb-2">
                Due Date
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                  <Calendar size={14} />
                </span>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
                />
              </div>
            </div>

            {/* Progress Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[10px] font-semibold text-slate-455 uppercase tracking-wider">
                  Progress Percentage
                </label>
                <span className="text-xs font-bold text-brand-650 dark:text-brand-405">{progress}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(e.target.value)}
                className="w-full accent-brand-500 h-1.5 bg-slate-100 rounded-lg cursor-pointer dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-50 dark:border-slate-800/80 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-550 hover:bg-slate-50 transition-all dark:border-slate-800 dark:hover:bg-slate-950 dark:text-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-brand-500/20 text-xs disabled:opacity-50"
            >
              {submitting ? 'Saving...' : 'Save Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
