import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Search, UserPlus, Loader2, AlertTriangle, RefreshCw, Inbox } from 'lucide-react';
import api, { getErrorMessage } from '../services/api.js';
import StudentTable from '../components/StudentTable.jsx';
import EditStudentModal from '../components/EditStudentModal.jsx';
import ViewStudentModal from '../components/ViewStudentModal.jsx';
import DeleteConfirmation from '../components/DeleteConfirmation.jsx';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [viewing, setViewing] = useState(null);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const latestRequest = useRef(0); // ignore slow responses from older searches

  const loadStudents = useCallback(async (query) => {
    const requestId = ++latestRequest.current;
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/students', { params: { search: query } });
      if (requestId === latestRequest.current) setStudents(data);
    } catch (err) {
      if (requestId === latestRequest.current) setError(getErrorMessage(err, 'Could not load students.'));
    } finally {
      if (requestId === latestRequest.current) setLoading(false);
    }
  }, []);

  // Wait 300 ms after typing stops before calling the API
  useEffect(() => {
    const timer = setTimeout(() => loadStudents(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search, loadStudents]);

  const confirmDelete = async () => {
    setDeleteBusy(true);
    try {
      await api.delete(`/students/${deleting._id}`);
      toast.success('Student deleted');
      setDeleting(null);
      loadStudents(search.trim());
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not delete the student.'));
    } finally {
      setDeleteBusy(false);
    }
  };

  const handleSaved = () => {
    setEditing(null);
    loadStudents(search.trim());
  };

  let content;
  if (loading && students.length === 0) {
    content = (
      <div className="flex justify-center py-16">
        <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
      </div>
    );
  } else if (error) {
    content = (
      <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
        <AlertTriangle className="h-8 w-8 text-red-500" />
        <p className="text-sm">{error}</p>
        <button onClick={() => loadStudents(search.trim())} className="btn btn-ghost">
          <RefreshCw className="h-4 w-4" /> Try again
        </button>
      </div>
    );
  } else if (students.length === 0) {
    content = (
      <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
        <Inbox className="h-8 w-8 text-slate-400" />
        {search.trim() ? (
          <p className="text-sm">No students match "{search.trim()}". Try a different name, roll number or email.</p>
        ) : (
          <>
            <p className="text-sm">No students registered yet.</p>
            <Link to="/students/add" className="btn btn-primary">
              <UserPlus className="h-4 w-4" /> Register the first student
            </Link>
          </>
        )}
      </div>
    );
  } else {
    content = <StudentTable students={students} onView={setViewing} onEdit={setEditing} onDelete={setDeleting} />;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative sm:w-96">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, roll number or email"
            aria-label="Search students"
            className="input pl-10"
          />
        </div>
        <Link to="/students/add" className="btn btn-primary">
          <UserPlus className="h-4 w-4" /> Add student
        </Link>
      </div>

      <div className="card overflow-hidden">{content}</div>

      {viewing && <ViewStudentModal student={viewing} onClose={() => setViewing(null)} />}
      {editing && <EditStudentModal student={editing} onClose={() => setEditing(null)} onSaved={handleSaved} />}
      {deleting && (
        <DeleteConfirmation student={deleting} busy={deleteBusy} onCancel={() => setDeleting(null)} onConfirm={confirmDelete} />
      )}
    </div>
  );
}
