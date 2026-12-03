import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api.js';
import StudentForm from '../components/StudentForm.jsx';

export default function AddStudent() {
  const navigate = useNavigate();

  const register = async (values) => {
    await api.post('/students', values);
    toast.success('Student registered successfully');
    navigate('/students'); // the list loads fresh from MongoDB and shows the new student first
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5">
        <h2 className="text-2xl font-bold">Register a student</h2>
        <p className="muted mt-1">Fill in the details below. All fields are required.</p>
      </div>
      <div className="card p-5 sm:p-6">
        <StudentForm onSubmit={register} />
      </div>
    </div>
  );
}
