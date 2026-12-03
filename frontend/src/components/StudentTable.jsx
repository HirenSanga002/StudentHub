import { Eye, Pencil, Trash2 } from 'lucide-react';

// Table is wrapped in overflow-x-auto so it scrolls sideways on small screens
export default function StudentTable({ students, onView, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[820px] text-left text-sm">
        <thead className="bg-slate-50 dark:bg-white/5">
          <tr className="muted">
            <th className="px-4 py-3 font-medium">Roll number</th>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Email</th>
            <th className="px-4 py-3 font-medium">Phone</th>
            <th className="px-4 py-3 font-medium">Course</th>
            <th className="px-4 py-3 font-medium">Semester</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id} className="border-t border-[#E2E8F0] transition hover:bg-slate-50/70 dark:border-slate-700/60 dark:hover:bg-white/5">
              <td className="px-4 py-3 font-medium">{s.rollNumber}</td>
              <td className="px-4 py-3">{s.name}</td>
              <td className="muted px-4 py-3">{s.email}</td>
              <td className="muted px-4 py-3">{s.phone}</td>
              <td className="px-4 py-3">
                <span className="badge">{s.course}</span>
              </td>
              <td className="px-4 py-3">Semester {s.semester}</td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1">
                  <button className="icon-btn" onClick={() => onView(s)} aria-label={`View ${s.name}`} title="View details">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="icon-btn" onClick={() => onEdit(s)} aria-label={`Edit ${s.name}`} title="Edit">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    className="icon-btn text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                    onClick={() => onDelete(s)}
                    aria-label={`Delete ${s.name}`}
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
