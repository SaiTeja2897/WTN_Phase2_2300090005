function FormField({ label, error, children }) {
  return (
    <div className="form-field">
      <label className="field-label">{label}</label>
      {children}
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}

export default FormField;
