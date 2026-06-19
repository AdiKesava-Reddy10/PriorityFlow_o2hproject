import React from 'react';

const StatsCard = ({ title, value, icon: Icon, color = 'brand', subtitle }) => {
  const colorSchemes = {
    brand: {
      bg: 'bg-brand-50 dark:bg-brand-950/20',
      icon: 'text-brand-500 dark:text-brand-400',
      border: 'border-brand-100 dark:border-brand-900/30'
    },
    amber: {
      bg: 'bg-amber-50 dark:bg-amber-950/20',
      icon: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-100 dark:border-amber-900/30'
    },
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-950/20',
      icon: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-100 dark:border-blue-900/30'
    },
    emerald: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/20',
      icon: 'text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-100 dark:border-emerald-900/30'
    }
  };

  const activeScheme = colorSchemes[color] || colorSchemes.brand;

  return (
    <div className={`p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 dark:bg-slate-900 dark:border-slate-800`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {title}
          </p>
          <h4 className="text-3xl font-bold tracking-tight text-slate-850 mt-1 dark:text-slate-100">
            {value}
          </h4>
        </div>
        <div className={`p-3.5 rounded-xl ${activeScheme.bg} ${activeScheme.icon}`}>
          {Icon && <Icon size={22} />}
        </div>
      </div>
      {subtitle && (
        <p className="text-xs text-slate-400 mt-2 font-medium dark:text-slate-500">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default StatsCard;
