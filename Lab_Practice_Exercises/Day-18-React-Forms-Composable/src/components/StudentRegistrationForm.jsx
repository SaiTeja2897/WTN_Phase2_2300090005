import { useState } from 'react';
import FormField from './FormField.jsx';

const INITIAL_FORM = {
  studentName: '',
  rollNumber: '',
  email: '',
  department: '',
  gender: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLL_REGEX = /^[A-Za-z0-9-]{4,15}$/;

function StudentRegistrationForm({ onRegister }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!formData.studentName.trim()) {
      nextErrors.studentName = 'Student Name is required.';
    }
    if (!formData.rollNumber.trim()) {
      nextErrors.rollNumber = 'Roll Number is required.';
    } else if (!ROLL_REGEX.test(formData.rollNumber.trim())) {
      nextErrors.rollNumber = 'Roll Number must be 4-15 alphanumeric characters (hyphens allowed).';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.department) {
      nextErrors.department = 'Please select a department.';
    }
    if (!formData.gender) {
      nextErrors.gender = 'Please select a gender.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onRegister({
      ...formData,
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      email: formData.email.trim(),
    });
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section className="panel">
      <h2>Controlled Registration Form</h2>
      <p className="muted">
        Uses React state for every input with real-time validation on submit.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <FormField label="Student Name *" error={errors.studentName}>
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="e.g., Basava Sai Teja"
          />
        </FormField>

        <FormField label="Roll Number *" error={errors.rollNumber}>
          <input
            type="text"
            name="rollNumber"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="e.g., CS2026-101"
          />
        </FormField>

        <FormField label="Email Address *" error={errors.email}>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g., student@example.edu"
          />
        </FormField>

        <FormField label="Department *" error={errors.department}>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="">-- Select Department --</option>
            <option value="CSE">Computer Science (CSE)</option>
            <option value="IT">Information Technology (IT)</option>
            <option value="ECE">Electronics (ECE)</option>
            <option value="EEE">Electrical (EEE)</option>
          </select>
        </FormField>

        <FormField label="Gender *" error={errors.gender}>
          <div className="radio-group">
            {['Male', 'Female', 'Other'].map((option) => (
              <label key={option} className="radio-option">
                <input
                  type="radio"
                  name="gender"
                  value={option}
                  checked={formData.gender === option}
                  onChange={handleChange}
                />
                {option}
              </label>
            ))}
          </div>
        </FormField>

        <div className="form-actions">
          <button type="submit">Register Student</button>
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setFormData(INITIAL_FORM);
              setErrors({});
            }}
          >
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentRegistrationForm;
