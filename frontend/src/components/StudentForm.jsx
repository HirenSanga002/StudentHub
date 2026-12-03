import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { getErrorMessage } from '../services/api.js';

export const COURSES = ['MCA', 'BCA', 'B.Tech', 'MBA', 'Other'];
export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emptyValues = { name: '', rollNumber: '', email: '', phone: '', course: '', semester: '' };

// Frontend validation (the backend validates again - never trust the browser alone)
const validate = (v) => {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Full name is required';
  else if (v.name.trim().length < 3) errors.name = 'Name must be at least 3 characters';

  if (!v.rollNumber.trim()) errors.rollNumber = 'Roll number is required';

  if (!v.email.trim()) errors.email = 'Email is required';
  else if (!EMAIL_REGEX.test(v.email.trim())) errors.email = 'Enter a valid email address';

  if (!v.phone) errors.phone = 'Phone number is required';
  else if (!/^\d{10}$/.test(v.phone)) errors.phone = 'Phone number must contain exactly 10 digits';

  if (!v.course) errors.course = 'Select a course';
  else if (!COURSES.includes(v.course)) errors.course = 'Select a valid course';

  if (!v.semester) errors.semester = 'Select a semester';
  else if (!SEMESTERS.includes(Number(v.semester))) errors.semester = 'Select a valid semester';

  return errors;
};

function Field({ label, htmlFor, error, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label">
        {label}
      </label>
      {children}
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

// Used for both "Add student" and "Edit student".
// onSubmit receives the cleaned values and must return a promise (the API call).
export default function StudentForm({ initialValues, onSubmit, submitLabel = 'Register student', onCancel }) {
  const [values, setValues] = useState(initialValues || emptyValues);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Phone accepts digits only, up to 10
    const cleaned = name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;
    setValues((prev) => ({ ...prev, [name]: cleaned }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      await onSubmit({
        name: values.name.trim(),
        rollNumber: values.rollNumber.trim(),
        email: values.email.trim(),
        phone: values.phone,
        course: values.course,
        semester: Number(values.semester),
      });
    } catch (error) {
      const message = getErrorMessage(error);
      // 409 = duplicate roll number, show it next to the field
      if (error.response?.status === 409) setErrors({ rollNumber: message });
      else toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const inputClass = (name) => `input ${errors[name] ? 'input-error' : ''}`;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={errors.name}>
          <input id="name" name="name" value={values.name} onChange={handleChange} placeholder="e.g. Ananya Sharma" className={inputClass('name')} />
        </Field>

        <Field label="Roll number" htmlFor="rollNumber" error={errors.rollNumber}>
          <input id="rollNumber" name="rollNumber" value={values.rollNumber} onChange={handleChange} placeholder="e.g. MCA2025-014" className={inputClass('rollNumber')} />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email}>
          <input id="email" name="email" type="email" value={values.email} onChange={handleChange} placeholder="name@college.edu" className={inputClass('email')} />
        </Field>

        <Field label="Phone number" htmlFor="phone" error={errors.phone}>
          <input id="phone" name="phone" inputMode="numeric" value={values.phone} onChange={handleChange} placeholder="10-digit number" className={inputClass('phone')} />
        </Field>

        <Field label="Course" htmlFor="course" error={errors.course}>
          <select id="course" name="course" value={values.course} onChange={handleChange} className={inputClass('course')}>
            <option value="">Select course</option>
            {COURSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Semester" htmlFor="semester" error={errors.semester}>
          <select id="semester" name="semester" value={values.semester} onChange={handleChange} className={inputClass('semester')}>
            <option value="">Select semester</option>
            {SEMESTERS.map((s) => (
              <option key={s} value={s}>
                Semester {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn btn-ghost">
            Cancel
          </button>
        )}
        <button type="submit" disabled={saving} className="btn btn-primary">
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          {saving ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
