import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, UserPlus, ArrowRight, Loader2, AlertTriangle, RefreshCw } from 'lucide-react';
import api, { getErrorMessage } from '../services/api.js';

const formatDate = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export default function Dashboard() {
  const [stats, setStats] = useState(null); // { total, recent }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/students/stats');
      setStats(data);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load dashboard data.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Welcome back, Admin</h2>
        <p className="muted mt-1">Manage student registrations in one place.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
        </div>
      ) : error ? (
        <div className="card flex flex-col items-center gap-3 p-10 text-center">
          <AlertTriangle className="h-8 w-8 text-red-500" />
          <p className="text-sm">{error}</p>
          <button onClick={loadStats} className="btn btn-ghost">
            <RefreshCw className="h-4 w-4" /> Try again
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card flex items-center gap-4 p-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                <Users className="h-6 w-6" />
              </span>
              <div>
                <p className="muted text-sm">Total students</p>
                <p className="text-3xl font-bold">{stats.total}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-5 text-white shadow-sm">
              <div>
                <p className="font-semibold">Register a new student</p>
                <p className="mt-0.5 text-sm text-indigo-100">Add a record to the database.</p>
              </div>
              <Link to="/students/add" className="btn shrink-0 bg-white text-indigo-700 hover:bg-indigo-50">
                <UserPlus className="h-4 w-4" /> Add student
              </Link>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between p-5">
              <h3 className="font-semibold">Recent registrations</h3>
              <Link to="/students" className="btn btn-ghost">
                View all students <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {stats.recent.length === 0 ? (
              <p className="muted border-t border-[#E2E8F0] px-5 py-10 text-center text-sm dark:border-slate-700/60">
                No students yet. Register the first one to see it here.
              </p>
            ) : (
              <ul className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] dark:divide-slate-700/60 dark:border-slate-700/60">
                {stats.recent.map((s) => (
                  <li key={s._id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{s.name}</p>
                      <p className="muted text-sm">{s.rollNumber}</p>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="badge">
                        {s.course} - Sem {s.semester}
                      </span>
                      <span className="muted">{formatDate(s.createdAt)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
