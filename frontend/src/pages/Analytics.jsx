import React, { useState, useEffect } from 'react';
import { taskAPI } from '../services/api';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Legend } from 'recharts';
import { BarChart3, TrendingUp, PieChart as PieIcon, Award } from 'lucide-react';

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState('');

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await taskAPI.getStats();
      setStats(res.data.data);
    } catch (err) {
      setToastMsg('Failed to load chart metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return <Spinner size="large" />;
  }

  // Parse status data
  const statusData = stats?.statusStats?.map(s => ({
    name: s.status.replace('_', ' ').toUpperCase(),
    value: s.count
  })) || [];

  // Parse priority data
  const priorityData = stats?.priorityStats?.map(p => ({
    name: p.priority.toUpperCase(),
    count: p.count
  })) || [];

  // Parse trend data
  const trendData = stats?.trendStats?.map(t => ({
    date: new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    Tasks: t.count
  })) || [];

  // Color mappings
  const COLORS = ['#1185df', '#10b981', '#f59e0b', '#ef4444'];
  const PRIORITY_COLORS = {
    LOW: '#10b981',
    MEDIUM: '#f59e0b',
    HIGH: '#ef4444'
  };

  return (
    <div className="space-y-6">
      {toastMsg && <Toast message={toastMsg} type="error" onClose={() => setToastMsg('')} />}

      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight dark:text-slate-100 font-sans">
          Analytics Dashboard
        </h1>
        <p className="text-sm text-slate-500 mt-1 dark:text-slate-400">
          Visualize task completions, resource distributions, and squad velocity metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Area Chart */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-6 text-brand-500">
            <TrendingUp size={18} />
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-150">Task Creation Trend</h2>
          </div>
          <div className="h-72">
            {trendData.length === 0 ? (
              <p className="text-center text-slate-400 dark:text-slate-500 text-xs pt-24">No creation activity logs yet</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1185df" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#1185df" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-slate-800" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      borderRadius: '12px',
                      border: '1px solid #f1f5f9',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)'
                    }}
                  />
                  <Area type="monotone" dataKey="Tasks" stroke="#1185df" strokeWidth={2} fillOpacity={1} fill="url(#colorTasks)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Priority Bar Chart */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-6 text-brand-500">
            <BarChart3 size={18} />
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-150">Tasks by Priority</h2>
          </div>
          <div className="h-72">
            {priorityData.length === 0 ? (
              <p className="text-center text-slate-400 dark:text-slate-500 text-xs pt-24">No tasks found</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priorityData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-slate-800" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      borderRadius: '12px',
                      border: '1px solid #f1f5f9'
                    }}
                  />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                    {priorityData.map((entry, idx) => (
                      <Cell key={idx} fill={PRIORITY_COLORS[entry.name] || '#1185df'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Status Distribution Pie Chart */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm dark:bg-slate-900 dark:border-slate-800 lg:col-span-2">
          <div className="flex items-center gap-2 mb-6 text-brand-500">
            <PieIcon size={18} />
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-150">Status Segmentation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="h-64">
              {statusData.length === 0 ? (
                <p className="text-center text-slate-400 dark:text-slate-500 text-xs pt-24">No data mapped</p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {statusData.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Performance Overview summary card */}
            <div className="bg-slate-50/50 rounded-2xl p-6 border border-slate-100 dark:bg-slate-950/40 dark:border-slate-805 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-50 text-brand-650 rounded-xl dark:bg-brand-950/30 dark:text-brand-400">
                  <Award size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-850 dark:text-slate-150">Productivity Rating</h4>
                  <p className="text-xs text-slate-450 dark:text-slate-500">Calculated based on overdue task margins.</p>
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 text-xs space-y-2 text-slate-500 dark:text-slate-450">
                <p>Overdue Tasks: <span className="font-bold text-rose-500">{stats?.overdueCount || 0}</span></p>
                <p>Tracked Status Types: <span className="font-semibold text-slate-700 dark:text-slate-350">{statusData.length}</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
