import React from 'react';
import { PlusCircle, RotateCw, Trash2, ShieldAlert } from 'lucide-react';

const ActivityLog = ({ logs }) => {
  const getActionIcon = (action) => {
    switch (action) {
      case 'TASK_CREATE':
        return (
          <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg dark:bg-emerald-950/30 dark:text-emerald-400">
            <PlusCircle size={15} />
          </div>
        );
      case 'TASK_UPDATE':
        return (
          <div className="p-1.5 bg-brand-50 text-brand-650 rounded-lg dark:bg-brand-950/30 dark:text-brand-400">
            <RotateCw size={15} />
          </div>
        );
      case 'TASK_DELETE':
        return (
          <div className="p-1.5 bg-rose-55/10 text-rose-600 rounded-lg dark:bg-rose-950/30 dark:text-rose-400">
            <Trash2 size={15} />
          </div>
        );
      default:
        return (
          <div className="p-1.5 bg-slate-100 text-slate-500 rounded-lg dark:bg-slate-800 dark:text-slate-400">
            <ShieldAlert size={15} />
          </div>
        );
    }
  };

  const formatTime = (timeStr) => {
    const date = new Date(timeStr);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!logs || logs.length === 0) {
    return (
      <div className="text-center py-6 text-sm text-slate-400 dark:text-slate-500">
        No recent activities logged.
      </div>
    );
  }

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {logs.map((log, logIdx) => (
          <li key={log.id}>
            <div className="relative pb-8">
              {logIdx !== logs.length - 1 ? (
                <span
                  className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-100 dark:bg-slate-800"
                  aria-hidden="true"
                />
              ) : null}
              <div className="relative flex space-x-3">
                <div>{getActionIcon(log.action)}</div>
                <div className="flex-1 min-w-0 pt-0.5 flex justify-between space-x-4">
                  <div>
                    <p className="text-sm text-slate-650 dark:text-slate-350">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {log.username}
                      </span>{' '}
                      {log.details}
                    </p>
                  </div>
                  <div className="text-right text-xs whitespace-nowrap text-slate-400 dark:text-slate-500 font-medium">
                    {formatTime(log.created_at)}
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityLog;
