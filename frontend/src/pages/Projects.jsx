import React, { useState, useEffect } from 'react';
import { projectAPI } from '../services/api';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';
import { Plus, Briefcase, Calendar, CheckSquare, Layers, Trash2 } from 'lucide-react';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('active');
  const [color, setColor] = useState('#1185df');
  const [submitting, setSubmitting] = useState(false);
  
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await projectAPI.getProjects();
      setProjects(res.data.data);
    } catch (err) {
      setToastType('error');
      setToastMsg('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      setSubmitting(true);
      await projectAPI.createProject({
        name: name.trim(),
        description: description.trim(),
        status,
        color
      });
      setToastType('success');
      setToastMsg('Project created successfully!');
      setName('');
      setDescription('');
      setColor('#1185df');
      setStatus('active');
      setModalOpen(false);
      fetchProjects();
    } catch (err) {
      setToastType('error');
      setToastMsg(err.message || 'Failed to create project');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project? All associated tasks will be removed.')) return;
    try {
      await projectAPI.deleteProject(id);
      setToastType('success');
      setToastMsg('Project deleted successfully');
      fetchProjects();
    } catch (err) {
      setToastType('error');
      setToastMsg(err.message || 'Failed to delete project');
    }
  };

  const colors = ['#1185df', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1'];

  return (
    <div className="space-y-6">
      {toastMsg && <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight dark:text-slate-100 font-sans">
            SaaS Projects
          </h1>
          <p className="text-sm text-slate-500 mt-1 dark:text-slate-400">
            Define project boards, track average task completion rates, and assign team owners.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-4.5 py-2.5 rounded-xl transition-all shadow-md shadow-brand-500/20 active:scale-95 text-sm"
        >
          <Plus size={16} />
          Create Project
        </button>
      </div>

      {loading ? (
        <Spinner size="large" />
      ) : projects.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <Briefcase className="mx-auto text-slate-300 dark:text-slate-700 mb-4" size={40} />
          <h3 className="text-lg font-bold text-slate-750 dark:text-slate-200">No projects found</h3>
          <p className="text-slate-400 text-sm mt-1 max-w-sm mx-auto dark:text-slate-500">
            Create a project board to begin organizing and grouping tasks with your team.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="mt-5 bg-slate-900 hover:bg-slate-805 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all dark:bg-brand-500 dark:hover:bg-brand-600"
          >
            Create Your First Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => {
            const avgProgress = Math.round(Number(proj.average_progress || 0));
            return (
              <div
                key={proj.id}
                className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col justify-between hover:shadow-md transition-all relative overflow-hidden group"
              >
                {/* Visual Color Border */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ backgroundColor: proj.color }}
                ></div>

                <div>
                  <div className="flex items-center justify-between mb-4 mt-2">
                    <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-slate-50 text-slate-500 border border-slate-100 dark:bg-slate-850 dark:border-slate-800 dark:text-slate-400">
                      {proj.status}
                    </span>
                    <button
                      onClick={() => handleDelete(proj.id)}
                      className="text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all p-1.5 hover:bg-slate-50 rounded-xl dark:hover:bg-slate-800"
                      title="Delete project"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-2">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: proj.color }}></span>
                    {proj.name}
                  </h3>
                  
                  <p className="text-slate-450 text-xs leading-relaxed line-clamp-3 dark:text-slate-400 mb-6">
                    {proj.description || 'No description provided for this board.'}
                  </p>
                </div>

                <div className="border-t border-slate-50 dark:border-slate-800/80 pt-4 space-y-4">
                  {/* Task counts */}
                  <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Layers size={14} className="text-slate-400" />
                      {proj.task_count} Tasks
                    </span>
                    <span className="font-semibold text-slate-600 dark:text-slate-400">
                      {avgProgress}% Progress
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden dark:bg-slate-800">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${avgProgress}%`,
                        backgroundColor: proj.color
                      }}
                    ></div>
                  </div>

                  {/* Creator */}
                  <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1">
                    <span>Creator: <span className="font-semibold text-slate-600 dark:text-slate-400">{proj.creator_name}</span></span>
                    <span className="flex items-center gap-1">
                      <Calendar size={10} />
                      {new Date(proj.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Project Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-100 dark:bg-slate-900 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Create Project</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 dark:text-slate-400">
                  Project Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mobile Redesign"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 dark:text-slate-400">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summarize the core objectives..."
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm resize-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 dark:text-slate-400">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
                  >
                    <option value="planning">Planning</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="on_hold">On Hold</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 dark:text-slate-400">
                    Accent Color
                  </label>
                  <div className="flex gap-1.5 flex-wrap items-center h-[42px]">
                    {colors.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setColor(c)}
                        className={`w-6 h-6 rounded-full border transition-all ${color === c ? 'scale-125 border-slate-400 ring-2 ring-brand-500/20' : 'border-transparent'}`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-50 dark:border-slate-800/80 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-550 hover:bg-slate-50 transition-all dark:border-slate-800 dark:hover:bg-slate-950 dark:text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || !name.trim()}
                  className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-4 py-2 rounded-xl transition-all shadow-md shadow-brand-500/20 text-xs disabled:opacity-50"
                >
                  {submitting ? 'Creating...' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
