import Modal from './Modal.jsx';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export default function ViewStudentModal({ student, onClose }) {
  const rows = [
    ['Full name', student.name],
    ['Roll number', student.rollNumber],
    ['Email', student.email],
    ['Phone', student.phone],
    ['Course', student.course],
    ['Semester', `Semester ${student.semester}`],
    ['Registered on', formatDate(student.createdAt)],
  ];

  return (
    <Modal title="Student details" onClose={onClose} maxWidth="max-w-lg">
      <dl className="divide-y divide-[#E2E8F0] dark:divide-slate-700/60">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 py-3 text-sm">
            <dt className="muted">{label}</dt>
            <dd className="break-all text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex justify-end">
        <button className="btn btn-ghost" onClick={onClose}>
          Close
        </button>
      </div>
    </Modal>
  );
}
