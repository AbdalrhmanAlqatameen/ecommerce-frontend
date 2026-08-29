import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import FormField from '../components/forms/FormField.jsx';
import PasswordField from '../components/forms/PasswordField.jsx';
import Button from '../components/common/Button.jsx';
import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateRequired,
  validatePhone,
  runValidators,
  passwordStrength,
} from '../utils/validators.js';

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agree: false,
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const strength = passwordStrength(values.password);

  function handleChange(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setFormError('');

    const nextErrors = runValidators(values, {
      fullName: (v) => validateRequired(v, 'Full name'),
      email: validateEmail,
      phone: validatePhone,
      password: validatePassword,
      confirmPassword: (v, all) => validateConfirmPassword(all.password, v),
    });
    if (!values.agree) nextErrors.agree = 'You must accept the terms to continue.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    setTimeout(() => {
      const result = register(values);
      setLoading(false);
      if (!result.success) {
        setFormError(result.message);
        return;
      }
      showToast('Account created — please log in.', 'success');
      navigate('/login');
    }, 500);
  }

  return (
    <div className="container">
      <div className="auth-shell">
        <div className="card auth-card">
          <h1>Create an account</h1>
          <span className="text-muted">Join Circuitry to track orders and save details.</span>

          {formError && (
            <div className="alert alert-error" role="alert" style={{ marginBottom: '1rem' }}>
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <FormField
              label="Full name"
              id="reg-name"
              required
              value={values.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              error={errors.fullName}
            />
            <FormField
              label="Email"
              id="reg-email"
              type="email"
              required
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              error={errors.email}
            />
            <FormField
              label="Phone number"
              id="reg-phone"
              type="tel"
              required
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              error={errors.phone}
            />
            <PasswordField
              label="Password"
              id="reg-password"
              required
              value={values.password}
              onChange={(e) => handleChange('password', e.target.value)}
              error={errors.password}
              hint={values.password ? `Strength: ${strength.label}` : 'At least 6 characters.'}
            />
            <PasswordField
              label="Confirm password"
              id="reg-confirm"
              required
              value={values.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              error={errors.confirmPassword}
            />

            <label className="checkbox-row" htmlFor="reg-agree" style={{ marginBottom: 'var(--sp-4)' }}>
              <input
                id="reg-agree"
                type="checkbox"
                checked={values.agree}
                onChange={(e) => handleChange('agree', e.target.checked)}
              />
              <span>
                I agree to the Terms of Service and Privacy Policy.
                {errors.agree && <span className="field-error" style={{ display: 'block' }}>{errors.agree}</span>}
              </span>
            </label>

            <Button type="submit" block loading={loading}>
              Create account
            </Button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
