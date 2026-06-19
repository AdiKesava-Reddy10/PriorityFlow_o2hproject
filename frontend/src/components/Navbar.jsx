import React from 'react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { LogOut, User, Menu, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = ({ onMenuToggle }) => {
  const { user, logout } = useAuth();

  const getInitials = (name) => {
    return name ? name.charAt(0).toUpperCase() : 'U';
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 dark:bg-slate-900/80 dark:border-slate-800 transition-colors">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3.5">
        
        {/* Left Section */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 active:scale-95 md:hidden dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="Toggle Sidebar"
          >
            <Menu size={20} />
          </button>
          
          <div className="flex items-center gap-2">
            <div className="p-2 bg-brand-500 rounded-xl text-white shadow-md shadow-brand-500/25">
              <span className="font-bold text-lg leading-none select-none">⚡</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-850 dark:text-slate-100 font-sans hidden sm:inline-block">
              Priority<span className="text-brand-500">Flow</span>
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 sm:gap-4">
          <ThemeToggle />
          
          {/* User Details */}
          {user && (
            <div className="flex items-center gap-3 border-l border-slate-100 pl-3 sm:pl-4 dark:border-slate-800">
              <div className="hidden md:block text-right">
                <p className="text-sm font-semibold text-slate-750 dark:text-slate-200">
                  {user.username}
                </p>
                <div className="flex items-center gap-1 justify-end">
                  {user.role === 'admin' && (
                    <Shield size={12} className="text-brand-500" />
                  )}
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-550">
                    {user.role}
                  </span>
                </div>
              </div>

              <Link
                to="/profile"
                className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-sm border border-brand-100 hover:scale-105 transition-all dark:bg-brand-950/30 dark:text-brand-400 dark:border-brand-900/30"
                title="View Profile"
              >
                {getInitials(user.username)}
              </Link>

              <button
                onClick={logout}
                className="p-2 rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-all active:scale-95 dark:hover:bg-rose-950/20"
                title="Sign Out"
              >
                <LogOut size={18} />
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Navbar;
