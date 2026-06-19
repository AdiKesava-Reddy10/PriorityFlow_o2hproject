import React from 'react';
import { ClipboardList, Plus } from 'lucide-react';

const EmptyState = ({ title = 'No tasks found', message = 'Create a task to get started!', onActionClick }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white border border-dashed border-slate-200 rounded-2xl shadow-sm transition-all dark:bg-slate-900/50 dark:border-slate-800">
      <div className="p-4 bg-brand-50 rounded-full text-brand-500 mb-4 dark:bg-brand-950/30 dark:text-brand-400">
        <ClipboardList size={36} className="animate-pulse" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="text-sm text-slate-500 text-center max-w-xs mt-1 mb-6 dark:text-slate-400">
        {message}
      </p>
      {onActionClick && (
        <button
          onClick={onActionClick}
          className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-medium px-4 py-2 rounded-xl transition-all shadow-md shadow-brand-500/20 active:scale-95"
        >
          <Plus size={16} />
          Create Task
        </button>
      )}
    </div>
  );
};

export default EmptyState;
