import React, { useState, useEffect } from 'react';
import { taskAPI } from '../services/api';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

const Calendar = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [toastMsg, setToastMsg] = useState('');

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await taskAPI.getTasks({ limit: 100 }); // load up to 100 tasks to map
      setTasks(res.data.data);
    } catch (err) {
      setToastMsg('Failed to load tasks for calendar');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysCount = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysCount };
  };

  const { firstDay, daysCount } = getDaysInMonth(currentDate);

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Generate date cells
  const daysArray = [];
  // Blank slots for preceding month days
  for (let i = 0; i < firstDay; i++) {
    daysArray.push(null);
  }
  // Days of current month
  for (let i = 1; i <= daysCount; i++) {
    daysArray.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), i));
  }

  const getTasksForDate = (date) => {
    if (!date) return [];
    const dateString = date.toISOString().split('T')[0];
    return tasks.filter((t) => t.due_date && t.due_date.split('T')[0] === dateString);
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="space-y-6">
      {toastMsg && <Toast message={toastMsg} type="error" onClose={() => setToastMsg('')} />}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight dark:text-slate-100 font-sans">
            Work Calendar
          </h1>
          <p className="text-sm text-slate-500 mt-1 dark:text-slate-400">
            Map task due dates on a calendar grid to trace milestones.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-1.5 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <button
            onClick={prevMonth}
            className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 transition-all dark:hover:bg-slate-850"
          >
            <ChevronLeft size={16} />
          </button>
          
          <span className="text-sm font-bold text-slate-750 dark:text-slate-200 min-w-[120px] text-center font-sans">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </span>

          <button
            onClick={nextMonth}
            className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 transition-all dark:hover:bg-slate-850"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {loading ? (
        <Spinner size="large" />
      ) : (
        <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm dark:bg-slate-900 dark:border-slate-800">
          {/* Week headers */}
          <div className="grid grid-cols-7 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/30 text-center py-3">
            {weekdays.map((day) => (
              <span key={day} className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {day}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 auto-rows-[120px] divide-x divide-y divide-slate-100 dark:divide-slate-800">
            {daysArray.map((day, idx) => {
              const dayTasks = getTasksForDate(day);
              const isToday = day && new Date().toDateString() === day.toDateString();

              return (
                <div
                  key={idx}
                  className={`p-2 transition-all relative flex flex-col justify-between ${
                    day
                      ? 'bg-white hover:bg-slate-50/40 dark:bg-slate-900 dark:hover:bg-slate-850/20'
                      : 'bg-slate-50/30 dark:bg-slate-950/20'
                  }`}
                >
                  {day && (
                    <>
                      <div className="flex justify-between items-center">
                        <span
                          className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                            isToday
                              ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20'
                              : 'text-slate-700 dark:text-slate-350'
                          }`}
                        >
                          {day.getDate()}
                        </span>
                      </div>

                      {/* Day tasks list */}
                      <div className="flex-1 overflow-y-auto mt-1.5 space-y-1 scrollbar-none pr-1">
                        {dayTasks.map((t) => (
                          <div
                            key={t.id}
                            className={`px-1.5 py-0.5 rounded text-[10px] font-semibold truncate border ${
                              t.status === 'completed'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/10 dark:text-emerald-400 dark:border-emerald-900/20'
                                : t.priority === 'high'
                                ? 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-955/10 dark:text-rose-400 dark:border-rose-900/20'
                                : 'bg-slate-50 text-slate-700 border-slate-100 dark:bg-slate-850 dark:text-slate-400 dark:border-slate-800'
                            }`}
                            title={`${t.title} (${t.status})`}
                          >
                            {t.title}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
