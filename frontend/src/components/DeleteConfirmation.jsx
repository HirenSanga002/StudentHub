import { Loader2, AlertTriangle } from 'lucide-react';
import Modal from './Modal.jsx';

export default function DeleteConfirmation({ student, onCancel, onConfirm, busy }) {
  return (
    <Modal title="Delete student" onClose={onCancel} maxWidth="max-w-md">
      <div className="flex gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400">
          <AlertTriangle className="h-5 w-5" />
        </span>
        <p className="text-sm">
          Delete <strong>{student.name}</strong> ({student.rollNumber})? This permanently removes the record and cannot be undone.
        </p>
      </div>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button className="btn btn-ghost" onClick={onCancel} disabled={busy}>
          Cancel
        </button>
        <button className="btn btn-danger" onClick={onConfirm} disabled={busy}>
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          Delete student
        </button>
      </div>
    </Modal>
  );
}
