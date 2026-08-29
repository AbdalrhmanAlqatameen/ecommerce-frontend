import { useState } from 'react';
import Input from '../common/Input.jsx';

export default function PasswordField({ label, id, error, hint, required, ...inputProps }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <div className="input-password-wrap">
        <Input id={id} type={visible ? 'text' : 'password'} invalid={Boolean(error)} {...inputProps} />
        <button
          type="button"
          className="input-password-toggle"
          onClick={() => setVisible((v) => !v)}
          aria-pressed={visible}
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
      {error ? <span className="field-error">{error}</span> : hint && <span className="form-hint">{hint}</span>}
    </div>
  );
}
