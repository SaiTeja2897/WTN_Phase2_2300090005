import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  rollNumber: '',
  name: '',
  email: '',
  department: 'CSE',
  marks: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function StudentForm({ editingStudent, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingStudent) {
      setForm({
        rollNumber: editingStudent.rollNumber || '',
        name: editingStudent.name || '',
        email: editingStudent.email || '',
        department: editingStudent.department || 'CSE',
        marks: editingStudent.marks ?? '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.rollNumber.trim() || !form.name.trim() || !form.email.trim()) {
      setError('Roll Number, Name, and Email are required.');
      return;
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    const numericMarks = Number(form.marks === '' ? 0 : form.marks);
    if (numericMarks < 0 || numericMarks > 100) {
      setError('Marks must be between 0 and 100.');
      return;
    }

    setError('');
    onSave({
      rollNumber: form.rollNumber.trim().toUpperCase(),
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department,
      marks: numericMarks,
    });
    if (!editingStudent) setForm(EMPTY_FORM);
  };

  return (
    <form onSubmit={handleSubmit} className="panel form-stack" noValidate>
      <h3>{editingStudent ? 'Edit Student' : 'Add New Student'}</h3>

      <label>
        Roll Number *
        <input
          type="text"
          name="rollNumber"
          value={form.rollNumber}
          onChange={handleChange}
          placeholder="e.g., CS2026-10"
        />
      </label>

      <label>
        Student Name *
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g., Aarav Sharma"
        />
      </label>

      <label>
        Email *
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="e.g., aarav@example.edu"
        />
      </label>

      <label>
        Department
        <select name="department" value={form.department} onChange={handleChange}>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
        </select>
      </label>

      <label>
        Marks (0 - 100)
        <input
          type="number"
          name="marks"
          min="0"
          max="100"
          value={form.marks}
          onChange={handleChange}
          placeholder="85"
        />
      </label>

      {error && <p className="error-text">{error}</p>}

      <div className="btn-row">
        <button type="submit">{editingStudent ? 'Save Changes' : 'Add Student'}</button>
        {editingStudent && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
