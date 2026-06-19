import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AlertCircle, Lock, Mail, User, Shield, ArrowRight } from 'lucide-react';
import Toast from '../components/Toast';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [toastMsg, setToastMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});

    // Simple client side validation
    if (!username.trim() || !email.trim() || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setSubmitting(true);
      await register(username.trim(), email.trim(), password, role);
      setToastMsg('Account created successfully! Redirecting...');
      setTimeout(() => navigate('/'), 1200);
    } catch (err) {
      if (Array.isArray(err)) {
        // Field validation errors from express-validator
        const errorsMap = {};
        err.forEach(e => {
          errorsMap[e.field] = e.message;
        });
        setFieldErrors(errorsMap);
      } else {
        setError(err || 'Registration failed. Username or email may be taken.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 transition-colors">
      {toastMsg && <Toast message={toastMsg} type="success" onClose={() => setToastMsg('')} />}

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-100 p-8 dark:bg-slate-905 dark:border-slate-800">
        
        {/* Title */}
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-brand-500 rounded-2xl text-white shadow-lg shadow-brand-500/30 mb-4">
            <span className="font-bold text-2xl leading-none">⚡</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-850 dark:text-slate-100 tracking-tight font-sans">
            Create your account
          </h2>
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-1.5 dark:text-slate-500">
            Join PriorityFlow task workspace
          </p>
        </div>

        {/* Generic Error */}
        {error && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 text-rose-800 dark:bg-rose-955/20 dark:border-rose-900/30 dark:text-rose-450">
            <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
            <span className="text-sm font-medium leading-relaxed">{error}</span>
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 dark:text-slate-500">
              Username
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 dark:text-slate-650 pointer-events-none">
                <User size={16} />
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="johndoe"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50/50 outline-none text-sm transition-all focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-200 ${
                  fieldErrors.username ? 'border-rose-300' : 'border-slate-200'
                }`}
                required
              />
            </div>
            {fieldErrors.username && (
              <p className="text-xs text-rose-500 mt-1">{fieldErrors.username}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 dark:text-slate-500">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 dark:text-slate-650 pointer-events-none">
                <Mail size={16} />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50/50 outline-none text-sm transition-all focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-200 ${
                  fieldErrors.email ? 'border-rose-300' : 'border-slate-200'
                }`}
                required
              />
            </div>
            {fieldErrors.email && (
              <p className="text-xs text-rose-500 mt-1">{fieldErrors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 dark:text-slate-505">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 dark:text-slate-655 pointer-events-none">
                <Lock size={16} />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50/50 outline-none text-sm transition-all focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-200 ${
                  fieldErrors.password ? 'border-rose-300' : 'border-slate-200'
                }`}
                required
              />
            </div>
            {fieldErrors.password && (
              <p className="text-xs text-rose-500 mt-1">{fieldErrors.password}</p>
            )}
          </div>

          {/* Role Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 dark:text-slate-500">
              Account Role
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 dark:text-slate-650 pointer-events-none">
                <Shield size={16} />
              </span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none text-sm transition-all focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-200"
              >
                <option value="user">Workspace User (Individual)</option>
                <option value="admin">System Administrator (Global Audit)</option>
              </select>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold transition-all shadow-md shadow-brand-500/20 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
          >
            {submitting ? 'Creating account...' : 'Sign Up'}
            {!submitting && <ArrowRight size={16} />}
          </button>
        </form>

        {/* Footer Navigation */}
        <div className="mt-8 text-center border-t border-slate-100 pt-6 dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-brand-555 hover:text-brand-655 font-semibold dark:text-brand-400 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;
