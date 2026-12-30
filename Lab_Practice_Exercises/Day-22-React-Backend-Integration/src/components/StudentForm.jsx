import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  name: '',
  email: '',
  department: 'CSE',
  marks: '',
};

function StudentForm({ editingStudent, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name || '',
        email: editingStudent.email || '',
        department: editingStudent.department || 'CSE',
        marks: editingStudent.marks ?? '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setValidationError('');
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setValidationError('Name and Email are required.');
      return;
    }
    setValidationError('');
    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department,
      marks: form.marks === '' ? 0 : Number(form.marks),
    });
  };

  return (
    <section className="panel">
      <h2>{editingStudent ? `Update Student #${editingStudent.id}` : 'Register Student'}</h2>
      <form onSubmit={handleSubmit} className="form-stack">
        <label>
          Full Name *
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

        {validationError && <p className="error-text">{validationError}</p>}

        <div className="btn-row">
          <button type="submit" disabled={submitting}>
            {submitting
              ? 'Saving...'
              : editingStudent
              ? 'Update Student'
              : 'Register Student'}
          </button>
          {editingStudent && (
            <button type="button" className="secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
