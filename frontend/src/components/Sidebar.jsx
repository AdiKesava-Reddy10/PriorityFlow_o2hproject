import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Briefcase,
  CheckSquare,
  Calendar,
  BarChart3,
  Activity,
  Settings,
  User,
  LogOut,
  X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/projects', label: 'Projects', icon: Briefcase },
    { to: '/tasks', label: 'Tasks Center', icon: CheckSquare },
    { to: '/calendar', label: 'Work Calendar', icon: Calendar },
    { to: '/analytics', label: 'Analytics Hub', icon: BarChart3 },
    { to: '/activities', label: 'Audit Timeline', icon: Activity },
    { to: '/settings', label: 'Settings', icon: Settings },
    { to: '/profile', label: 'My Account', icon: User }
  ];

  return (
    <>
      {/* Mobile Backdrop overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden transition-all"
        />
      )}

      <aside
        className={`fixed top-[65px] bottom-0 left-0 z-45 w-64 bg-white border-r border-slate-100 flex flex-col justify-between py-6 transition-all duration-300 dark:bg-slate-900 dark:border-slate-805 lg:translate-x-0 lg:static lg:h-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-6 flex-1 px-4">
          {/* User Banner widget */}
          <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-3 dark:bg-slate-950/40 dark:border-slate-805">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-650 flex items-center justify-center font-bold text-sm uppercase dark:bg-brand-950/30 dark:text-brand-400">
              {user?.username ? user.username.charAt(0) : 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150 truncate">{user?.username}</p>
              <p className="text-[10px] text-slate-450 dark:text-slate-500 capitalize">{user?.role} Scope</p>
            </div>
          </div>

          {/* Nav list */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-brand-50 text-brand-650 dark:bg-brand-950/20 dark:text-brand-400'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50/50 dark:text-slate-450 dark:hover:text-slate-205 dark:hover:bg-slate-850/30'
                    }`
                  }
                  end={item.to === '/dashboard'}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Logout container */}
        <div className="px-4 border-t border-slate-50 dark:border-slate-800/80 pt-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-955/10 transition-all"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
