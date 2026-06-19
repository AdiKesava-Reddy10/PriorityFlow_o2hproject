import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Bell, Key, Settings as SettingsIcon, Shield, Sun, Moon, Laptop, Eye, EyeOff } from 'lucide-react';
import Toast from '../components/Toast';

const Settings = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  // Tabs: 'profile', 'notifications', 'security'
  const [activeTab, setActiveTab] = useState('profile');
  
  // Form states
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');
  const [emailNotify, setEmailNotify] = useState(true);
  const [digestNotify, setDigestNotify] = useState(false);
  const [pushNotify, setPushNotify] = useState(true);
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSaveNotify = (e) => {
    e.preventDefault();
    setToastType('success');
    setToastMsg('Notification preferences updated successfully!');
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (newPass !== confirmPass) {
      setToastType('error');
      setToastMsg('New passwords do not match');
      return;
    }
    setToastType('success');
    setToastMsg('Security password updated successfully!');
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
  };

  const tabs = [
    { id: 'profile', label: 'Theme & Account', icon: SettingsIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security & Access', icon: Shield }
  ];

  return (
    <div className="space-y-6">
      {toastMsg && <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />}

      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight dark:text-slate-100 font-sans">
          Workspace Settings
        </h1>
        <p className="text-sm text-slate-500 mt-1 dark:text-slate-400">
          Configure security credentials, notification hubs, and appearance variables.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Navigation Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0 flex flex-row md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0 scrollbar-none border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-805 pr-0 md:pr-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-brand-50 text-brand-650 dark:bg-brand-950/20 dark:text-brand-400'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:text-slate-450 dark:hover:text-slate-200 dark:hover:bg-slate-900/50'
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        <div className="flex-1 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm dark:bg-slate-900 dark:border-slate-800 min-h-[400px]">
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h3 className="text-lg font-bold text-slate-850 dark:text-slate-150">Theme Preferences</h3>
                <p className="text-xs text-slate-450 mt-1 dark:text-slate-500">Pick an appearance for the SaaS Workspace portal.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => { if (theme === 'dark') toggleTheme(); }}
                  className={`flex items-center gap-3 p-4 border rounded-2xl transition-all ${
                    theme === 'light'
                      ? 'border-brand-500 bg-brand-50/10 ring-2 ring-brand-500/10'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850/50'
                  }`}
                >
                  <div className="p-2.5 bg-amber-50 text-amber-500 rounded-xl">
                    <Sun size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-205">Light Mode</p>
                    <p className="text-[10px] text-slate-400">Classic clean white styles</p>
                  </div>
                </button>

                <button
                  onClick={() => { if (theme === 'light') toggleTheme(); }}
                  className={`flex items-center gap-3 p-4 border rounded-2xl transition-all ${
                    theme === 'dark'
                      ? 'border-brand-500 bg-brand-500/5 ring-2 ring-brand-500/10'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850/50'
                  }`}
                >
                  <div className="p-2.5 bg-indigo-950 text-indigo-400 rounded-xl">
                    <Moon size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-205">Dark Mode</p>
                    <p className="text-[10px] text-slate-400">Premium slate dark design</p>
                  </div>
                </button>
              </div>

              <div className="border-t border-slate-50 dark:border-slate-800/80 pt-6">
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-150">Profile Summary</h3>
                <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 dark:bg-slate-950/30 dark:border-slate-805 text-xs text-slate-500 space-y-2 dark:text-slate-450">
                  <p>Username: <span className="font-semibold text-slate-800 dark:text-slate-250">{user?.username}</span></p>
                  <p>Email ID: <span className="font-semibold text-slate-800 dark:text-slate-250">{user?.email}</span></p>
                  <p>System Scope: <span className="font-semibold text-slate-800 dark:text-slate-250 capitalize">{user?.role}</span></p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <form onSubmit={handleSaveNotify} className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h3 className="text-lg font-bold text-slate-850 dark:text-slate-150">Notification Preferences</h3>
                <p className="text-xs text-slate-450 mt-1 dark:text-slate-500">Decide how and when you receive task reminders.</p>
              </div>

              <div className="space-y-4">
                <label className="flex items-start gap-3.5 p-3 hover:bg-slate-50/50 rounded-2xl transition-all cursor-pointer dark:hover:bg-slate-850/20">
                  <input
                    type="checkbox"
                    checked={emailNotify}
                    onChange={(e) => setEmailNotify(e.target.checked)}
                    className="mt-1 rounded border-slate-300 text-brand-500 focus:ring-brand-500 h-4 w-4"
                  />
                  <div>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Email Notifications</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Receive immediate notifications when you are assigned to a task.</p>
                  </div>
                </label>

                <label className="flex items-start gap-3.5 p-3 hover:bg-slate-50/50 rounded-2xl transition-all cursor-pointer dark:hover:bg-slate-850/20">
                  <input
                    type="checkbox"
                    checked={pushNotify}
                    onChange={(e) => setPushNotify(e.target.checked)}
                    className="mt-1 rounded border-slate-300 text-brand-500 focus:ring-brand-500 h-4 w-4"
                  />
                  <div>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Desktop Push Notifications</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Receive real-time alerts inside your browser dashboard.</p>
                  </div>
                </label>

                <label className="flex items-start gap-3.5 p-3 hover:bg-slate-50/50 rounded-2xl transition-all cursor-pointer dark:hover:bg-slate-850/20">
                  <input
                    type="checkbox"
                    checked={digestNotify}
                    onChange={(e) => setDigestNotify(e.target.checked)}
                    className="mt-1 rounded border-slate-300 text-brand-500 focus:ring-brand-500 h-4 w-4"
                  />
                  <div>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Weekly Performance Digests</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Receive a compiled report detailing your workspace efficiency scores.</p>
                  </div>
                </label>
              </div>

              <div className="pt-4 border-t border-slate-50 dark:border-slate-800/80 flex justify-end">
                <button
                  type="submit"
                  className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-4.5 py-2.5 rounded-xl transition-all shadow-md shadow-brand-500/20 text-xs active:scale-95"
                >
                  Save Preferences
                </button>
              </div>
            </form>
          )}

          {activeTab === 'security' && (
            <form onSubmit={handleUpdatePassword} className="space-y-5 animate-in fade-in duration-200">
              <div>
                <h3 className="text-lg font-bold text-slate-850 dark:text-slate-150">Security & Credentials</h3>
                <p className="text-xs text-slate-450 mt-1 dark:text-slate-500">Update your workspace password.</p>
              </div>

              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-wider mb-2">Current Password</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={currentPass}
                      onChange={(e) => setCurrentPass(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400"
                    >
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-wider mb-2">New Password</label>
                  <input
                    type="password"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-wider mb-2">Confirm New Password</label>
                  <input
                    type="password"
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    placeholder="Confirm password"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
                    required
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-50 dark:border-slate-800/80 flex justify-end">
                <button
                  type="submit"
                  className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-4.5 py-2.5 rounded-xl transition-all shadow-md shadow-brand-500/20 text-xs active:scale-95"
                >
                  Update Password
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
