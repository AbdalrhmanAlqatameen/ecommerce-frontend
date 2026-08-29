import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import FormField from '../components/forms/FormField.jsx';
import PasswordField from '../components/forms/PasswordField.jsx';
import Button from '../components/common/Button.jsx';
import { validateEmail, validatePassword, runValidators } from '../utils/validators.js';

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    const nextErrors = runValidators(values, {
      email: validateEmail,
      password: (v) => validatePassword(v, { min: 4 }),
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    setTimeout(() => {
      const result = login(values.email, values.password);
      setLoading(false);
      if (!result.success) {
        setFormError(result.message);
        return;
      }
      showToast(`Welcome back, ${result.user.fullName.split(' ')[0]}!`, 'success');
      navigate(location.state?.from || '/profile');
    }, 500);
  }

  return (
    <div className="container">
      <div className="auth-shell">
        <div className="card auth-card">
          <h1>Log in</h1>
          <span className="text-muted">Welcome back to Circuitry.</span>

          <div className="auth-demo-box">
            <p>
              <strong>Demo customer:</strong> customer@demo.test / customer123
            </p>
            <p>
              <strong>Demo admin:</strong> admin@demo.test / admin123
            </p>
          </div>

          {formError && (
            <div className="alert alert-error" role="alert" style={{ marginBottom: '1rem' }}>
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <FormField
              label="Email"
              id="login-email"
              type="email"
              required
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              error={errors.email}
            />
            <PasswordField
              label="Password"
              id="login-password"
              required
              value={values.password}
              onChange={(e) => handleChange('password', e.target.value)}
              error={errors.password}
            />
            <Button type="submit" block loading={loading}>
              Log in
            </Button>
          </form>

          <p className="auth-switch">
            New here? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
