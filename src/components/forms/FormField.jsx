import Input from '../common/Input.jsx';

export default function FormField({ label, id, error, hint, children, required, ...inputProps }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children || <Input id={id} invalid={Boolean(error)} {...inputProps} />}
      {error ? (
        <span className="field-error">{error}</span>
      ) : (
        hint && <span className="form-hint">{hint}</span>
      )}
    </div>
  );
}
