import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 4000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onClose) onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const typeConfig = {
    success: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/90 border-emerald-200 dark:border-emerald-900',
      text: 'text-emerald-800 dark:text-emerald-200',
      icon: <CheckCircle2 className="text-emerald-500" size={18} />
    },
    error: {
      bg: 'bg-rose-50 dark:bg-rose-950/90 border-rose-200 dark:border-rose-900',
      text: 'text-rose-800 dark:text-rose-200',
      icon: <AlertCircle className="text-rose-500" size={18} />
    },
    info: {
      bg: 'bg-brand-50 dark:bg-brand-950/90 border-brand-200 dark:border-brand-900',
      text: 'text-brand-800 dark:text-brand-200',
      icon: <Info className="text-brand-500" size={18} />
    }
  };

  const config = typeConfig[type] || typeConfig.success;

  return (
    <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 border rounded-xl shadow-lg animate-slide-up max-w-sm ${config.bg}`}>
      {config.icon}
      <span className={`text-sm font-medium ${config.text}`}>{message}</span>
      <button
        onClick={onClose}
        className="ml-auto p-1 rounded-lg text-slate-400 hover:bg-slate-200/50 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
      >
        <X size={14} />
      </button>
    </div>
  );
};

export default Toast;
