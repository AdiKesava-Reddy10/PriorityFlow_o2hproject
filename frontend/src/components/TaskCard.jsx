import React, { useState, useEffect } from 'react';
import { taskAPI } from '../services/api';
import { Calendar, User, MessageSquare, AlertCircle, Send, CheckCircle, Trash2, Edit } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, onStatusToggle }) => {
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [commentsCount, setCommentsCount] = useState(0);

  // Load comments count on card mount
  useEffect(() => {
    const fetchCommentsCount = async () => {
      try {
        const res = await taskAPI.getComments(task.id);
        setComments(res.data.data);
        setCommentsCount(res.data.data.length);
      } catch (err) {
        console.error('Failed to load comments', err);
      }
    };
    fetchCommentsCount();
  }, [task.id]);

  const handleToggleComments = async () => {
    setShowComments(!showComments);
    if (!showComments) {
      try {
        const res = await taskAPI.getComments(task.id);
        setComments(res.data.data);
        setCommentsCount(res.data.data.length);
      } catch (err) {
        console.error('Failed to refresh comments list', err);
      }
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const res = await taskAPI.addComment(task.id, newComment.trim());
      setComments([...comments, res.data.data]);
      setCommentsCount(prev => prev + 1);
      setNewComment('');
    } catch (err) {
      console.error('Failed to post comment', err);
    }
  };

  const isOverdue = task.due_date && new Date(task.due_date) < new Date() && task.status !== 'completed';

  const priorityColors = {
    low: 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30',
    medium: 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-955/20 dark:text-amber-400 dark:border-amber-900/30',
    high: 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-955/20 dark:text-rose-455 dark:border-rose-900/30'
  };

  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all dark:bg-slate-900 dark:border-slate-800 space-y-4">
      {/* 1. Header Metadata */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          {/* Project tag color */}
          {task.project_name && (
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded-lg border text-white"
              style={{ backgroundColor: task.project_color || '#1185df', borderColor: task.project_color }}
            >
              {task.project_name}
            </span>
          )}
          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg border uppercase tracking-wider ${priorityColors[task.priority]}`}>
            {task.priority}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 hover:bg-slate-50 text-slate-400 hover:text-brand-500 rounded-xl transition-all dark:hover:bg-slate-850"
            title="Edit task"
          >
            <Edit size={14} />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 hover:bg-slate-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all dark:hover:bg-slate-850"
            title="Delete task"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* 2. Title & Description */}
      <div>
        <h4 className={`font-bold text-slate-805 dark:text-slate-150 text-base leading-snug flex items-start gap-2 ${task.status === 'completed' ? 'line-through text-slate-400 dark:text-slate-550' : ''}`}>
          <button
            onClick={() => onStatusToggle(task)}
            className={`mt-1 flex-shrink-0 transition-all ${task.status === 'completed' ? 'text-emerald-500' : 'text-slate-300 hover:text-brand-500'}`}
          >
            <CheckCircle size={16} fill={task.status === 'completed' ? 'currentColor' : 'none'} />
          </button>
          <span>{task.title}</span>
        </h4>
        <p className="text-slate-450 text-xs mt-2 leading-relaxed line-clamp-3 dark:text-slate-400 font-sans">
          {task.description}
        </p>
      </div>

      {/* 3. Metrics (Progress Bar) */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center text-[10px] text-slate-450">
          <span>Task Progress</span>
          <span className="font-semibold text-slate-700 dark:text-slate-355">{task.progress}%</span>
        </div>
        <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden dark:bg-slate-800">
          <div
            className="h-full bg-brand-500 rounded-full transition-all duration-300"
            style={{ width: `${task.progress}%` }}
          />
        </div>
      </div>

      {/* 4. Footer info */}
      <div className="border-t border-slate-50 dark:border-slate-800/80 pt-3 flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500">
        {/* Assignee */}
        <span className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-850 px-2 py-1 rounded-lg border border-slate-100 dark:border-slate-800">
          <User size={11} className="text-brand-500" />
          <span className="font-semibold truncate max-w-[80px]">{task.assignee_name || 'Unassigned'}</span>
        </span>

        {/* Due date */}
        {task.due_date ? (
          <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded ${isOverdue ? 'text-rose-500 font-bold bg-rose-500/5' : ''}`}>
            {isOverdue && <AlertCircle size={10} />}
            <Calendar size={10} />
            {new Date(task.due_date).toLocaleDateString()}
          </span>
        ) : (
          <span>No due date</span>
        )}

        {/* Comments clicker */}
        <button
          onClick={handleToggleComments}
          className="flex items-center gap-1 hover:text-brand-500 transition-all font-semibold"
        >
          <MessageSquare size={11} />
          <span>{commentsCount}</span>
        </button>
      </div>

      {/* 5. Collapsible Comments Section */}
      {showComments && (
        <div className="border-t border-slate-50 dark:border-slate-800/80 pt-3 mt-2 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <h5 className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">Comments Activity</h5>
          
          <div className="space-y-2 max-h-40 overflow-y-auto pr-1 text-[11px] scrollbar-thin">
            {comments.length === 0 ? (
              <p className="text-slate-400 italic text-center py-1">No comments posted yet.</p>
            ) : (
              comments.map((c) => (
                <div key={c.id} className="bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-100 dark:border-slate-850">
                  <div className="flex justify-between items-center text-[9px] text-slate-400 mb-1">
                    <span className="font-bold text-slate-655 dark:text-slate-350">{c.username}</span>
                    <span>{new Date(c.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-normal font-sans">{c.comment}</p>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleAddComment} className="flex gap-2">
            <input
              type="text"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-[11px] focus:border-brand-500 dark:bg-slate-955 dark:border-slate-800 dark:text-slate-200"
            />
            <button
              type="submit"
              className="p-2 bg-brand-500 hover:bg-brand-600 text-white rounded-xl transition-all active:scale-95 flex items-center justify-center"
            >
              <Send size={11} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
