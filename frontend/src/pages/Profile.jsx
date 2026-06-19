import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { AlertCircle, User, Mail, Shield, Save } from 'lucide-react';
import Toast from '../components/Toast';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    if (user) {
      setUsername(user.username || '');
      setEmail(user.email || '');
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !email.trim()) {
      setError('Username and email cannot be empty');
      return;
    }

    try {
      setSubmitting(true);
      await updateProfile(username.trim(), email.trim());
      setToastMsg('Profile updated successfully!');
    } catch (err) {
      setError(err || 'Failed to update profile details');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {toastMsg && <Toast message={toastMsg} type="success" onClose={() => setToastMsg('')} />}

      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight dark:text-slate-100 font-sans">
          My Account
        </h1>
        <p className="text-sm text-slate-500 mt-1 dark:text-slate-400">
          Manage your personal information and account settings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card Summary */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm dark:bg-slate-900 dark:border-slate-800 text-center flex flex-col items-center">
          <div className="w-20 h-20 bg-brand-50 text-brand-650 rounded-2xl border border-brand-100 flex items-center justify-center font-bold text-3xl mb-4 dark:bg-brand-950/30 dark:text-brand-400 dark:border-brand-900/30">
            {username ? username.charAt(0).toUpperCase() : 'U'}
          </div>
          
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-150">{username}</h2>
          <p className="text-xs text-slate-400 font-medium dark:text-slate-500 mt-0.5">{email}</p>

          <div className="mt-4 px-3.5 py-1.5 bg-slate-50 border border-slate-100 rounded-xl inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:bg-slate-850 dark:border-slate-800 dark:text-slate-450 uppercase tracking-wider">
            <Shield size={14} className="text-brand-500" />
            <span>Scope: {user?.role}</span>
          </div>

          <div className="w-full border-t border-slate-50 dark:border-slate-800/80 mt-6 pt-5 text-left text-xs space-y-2 text-slate-400">
            <p>Member since: <span className="font-semibold text-slate-655 dark:text-slate-350">{user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</span></p>
            <p>Account level: <span className="font-semibold text-slate-655 dark:text-slate-350 capitalize">{user?.role} Access</span></p>
          </div>
        </div>

        {/* Edit Form Card */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm dark:bg-slate-900 dark:border-slate-800 lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-800 mb-5 dark:text-slate-150">
            Personal Information
          </h3>

          {error && (
            <div className="mb-5 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 text-rose-800 dark:bg-rose-955/20 dark:border-rose-900/30 dark:text-rose-450">
              <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Username */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 dark:text-slate-400">
                  Username
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 dark:text-slate-400">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-955 dark:border-slate-800 dark:text-slate-200"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50 dark:border-slate-800/80 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-brand-500/20 active:scale-95 text-sm disabled:opacity-50"
              >
                <Save size={16} />
                {submitting ? 'Saving...' : 'Save Settings'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
