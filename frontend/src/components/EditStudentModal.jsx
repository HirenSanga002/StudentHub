import { toast } from 'react-toastify';
import api from '../services/api.js';
import Modal from './Modal.jsx';
import StudentForm from './StudentForm.jsx';

export default function EditStudentModal({ student, onClose, onSaved }) {
  const initialValues = {
    name: student.name,
    rollNumber: student.rollNumber,
    email: student.email,
    phone: student.phone,
    course: student.course,
    semester: String(student.semester),
  };

  const save = async (values) => {
    await api.put(`/students/${student._id}`, values);
    toast.success('Student updated');
    onSaved(); // parent closes the modal and reloads the list
  };

  return (
    <Modal title="Edit student" onClose={onClose}>
      <StudentForm initialValues={initialValues} onSubmit={save} submitLabel="Save changes" onCancel={onClose} />
    </Modal>
  );
}
