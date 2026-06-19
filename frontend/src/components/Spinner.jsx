import React from 'react';

const Spinner = ({ size = 'medium', color = 'brand' }) => {
  const sizeClasses = {
    small: 'w-5 h-5 border-2',
    medium: 'w-10 h-10 border-4',
    large: 'w-16 h-16 border-4'
  };

  const colorClasses = {
    brand: 'border-brand-100 border-t-brand-500 dark:border-slate-800 dark:border-t-brand-400',
    white: 'border-white/30 border-t-white'
  };

  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className={`animate-spin rounded-full ${sizeClasses[size]} ${colorClasses[color]}`}></div>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 font-medium">Loading details...</p>
    </div>
  );
};

export default Spinner;
