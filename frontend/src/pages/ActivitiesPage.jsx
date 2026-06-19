import React, { useState, useEffect } from 'react';
import { taskAPI } from '../services/api';
import ActivityLog from '../components/ActivityLog';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';
import { ChevronLeft, ChevronRight, Activity } from 'lucide-react';

const ActivitiesPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const limit = 15;

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const offset = (currentPage - 1) * limit;
      // Fetch 1 more item than limit to see if there's a next page
      const res = await taskAPI.getActivityLogs({ limit: limit + 1, offset });
      
      const fetchedLogs = res.data.data;
      if (fetchedLogs.length > limit) {
        setHasMore(true);
        setLogs(fetchedLogs.slice(0, limit));
      } else {
        setHasMore(false);
        setLogs(fetchedLogs);
      }
    } catch (err) {
      setToastType('error');
      setToastMsg('Failed to load audit trails');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [currentPage]);

  return (
    <div className="space-y-6">
      {toastMsg && <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />}

      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight dark:text-slate-100 font-sans">
          Audit Activity Logs
        </h1>
        <p className="text-sm text-slate-500 mt-1 dark:text-slate-400">
          A trace history of task completions, updates, creations, and deletions in the workspace.
        </p>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-6 text-brand-500">
          <Activity size={18} />
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-150">Activity Timeline</h2>
        </div>

        {loading ? (
          <Spinner size="medium" />
        ) : logs.length === 0 ? (
          <p className="text-center py-10 text-slate-400 dark:text-slate-500 text-sm">
            No system actions logged yet.
          </p>
        ) : (
          <>
            <ActivityLog logs={logs} />

            {/* Simple Pagination */}
            <div className="flex items-center justify-between border-t border-slate-105 pt-5 dark:border-slate-800 mt-8">
              <span className="text-xs text-slate-400 dark:text-slate-500">
                Page <span className="font-bold">{currentPage}</span>
              </span>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 transition-all dark:border-slate-805 dark:text-slate-400 dark:hover:bg-slate-900 flex items-center gap-1"
                >
                  <ChevronLeft size={14} />
                  Prev
                </button>
                <button
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  disabled={!hasMore}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 transition-all dark:border-slate-805 dark:text-slate-400 dark:hover:bg-slate-900 flex items-center gap-1"
                >
                  Next
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ActivitiesPage;
