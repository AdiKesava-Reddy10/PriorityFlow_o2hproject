import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all active:scale-95 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
      aria-label="Toggle Theme"
    >
      {darkMode ? (
        <Sun size={18} className="text-amber-500 transition-all duration-300 rotate-0 hover:rotate-45" />
      ) : (
        <Moon size={18} className="text-slate-600 transition-all duration-300 hover:-rotate-12" />
      )}
    </button>
  );
};

export default ThemeToggle;
