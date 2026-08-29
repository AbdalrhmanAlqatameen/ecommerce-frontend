import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { ordersSync as initialOrders } from '../services/api.js';
import { formatDate, formatPrice } from '../utils/format.js';
import FormField from '../components/forms/FormField.jsx';
import PasswordField from '../components/forms/PasswordField.jsx';
import Button from '../components/common/Button.jsx';
import ConfirmDialog from '../components/common/ConfirmDialog.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { validateRequired, validatePhone, validatePassword, validateConfirmPassword, runValidators } from '../utils/validators.js';

const TABS = [
  { id: 'details', label: 'My details' },
  { id: 'orders', label: 'Order history' },
  { id: 'password', label: 'Password' },
];

const STATUS_TONE = {
  Delivered: 'success',
  Shipped: 'success',
  Processing: 'warning',
  Pending: 'warning',
  Cancelled: 'danger',
};

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [tab, setTab] = useState('details');
  const [confirmingLogout, setConfirmingLogout] = useState(false);

  const myOrders = initialOrders.filter((o) => o.userId === user.id);

  return (
    <div className="container page">
      <div className="section-head">
        <div>
          <span className="eyebrow">Account</span>
          <h2>Hi, {user.fullName.split(' ')[0]}</h2>
        </div>
        <Button variant="outline" onClick={() => setConfirmingLogout(true)}>
          Log out
        </Button>
      </div>

      <div className="profile-layout">
        <nav className="card profile-nav" aria-label="Account sections">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={tab === t.id ? 'is-active' : ''}
              onClick={() => setTab(t.id)}
              aria-current={tab === t.id ? 'true' : undefined}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <div className="card profile-panel">
          {tab === 'details' && <DetailsPanel user={user} onSave={updateProfile} showToast={showToast} />}
          {tab === 'orders' && <OrdersPanel orders={myOrders} />}
          {tab === 'password' && <PasswordPanel showToast={showToast} />}
        </div>
      </div>

      {confirmingLogout && (
        <ConfirmDialog
          title="Log out?"
          message="You'll need to log back in to view your account and orders."
          confirmLabel="Log out"
          danger
          onConfirm={() => {
            logout();
            setConfirmingLogout(false);
            navigate('/');
          }}
          onCancel={() => setConfirmingLogout(false)}
        />
      )}
    </div>
  );
}

function DetailsPanel({ user, onSave, showToast }) {
  const [values, setValues] = useState({ fullName: user.fullName, phone: user.phone || '' });
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = runValidators(values, {
      fullName: (v) => validateRequired(v, 'Full name'),
      phone: validatePhone,
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    onSave(values);
    showToast('Profile updated.', 'success');
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h3 style={{ marginBottom: 'var(--sp-4)' }}>Personal information</h3>
      <FormField
        label="Full name"
        id="p-name"
        required
        value={values.fullName}
        onChange={(e) => setValues((v) => ({ ...v, fullName: e.target.value }))}
        error={errors.fullName}
      />
      <FormField label="Email" id="p-email" value={user.email} disabled hint="Email cannot be changed in this demo." />
      <FormField
        label="Phone"
        id="p-phone"
        required
        value={values.phone}
        onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
        error={errors.phone}
      />
      <Button type="submit">Save changes</Button>
    </form>
  );
}

function OrdersPanel({ orders }) {
  if (orders.length === 0) {
    return <EmptyState icon="🧾" title="No orders yet" description="Your past orders will show up here." />;
  }
  return (
    <div>
      <h3 style={{ marginBottom: 'var(--sp-3)' }}>Order history</h3>
      {orders.map((o) => (
        <div className="order-row" key={o.id}>
          <div>
            <strong className="mono">{o.id}</strong>
            <div className="text-muted" style={{ fontSize: 'var(--fs-xs)' }}>
              {formatDate(o.date)} · {o.items.length} item{o.items.length > 1 ? 's' : ''}
            </div>
          </div>
          <span className={`badge badge-dot badge-${STATUS_TONE[o.status] || 'neutral'}`}>{o.status}</span>
          <span className="mono">{formatPrice(o.total)}</span>
        </div>
      ))}
    </div>
  );
}

function PasswordPanel({ showToast }) {
  const [values, setValues] = useState({ current: '', next: '', confirm: '' });
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = runValidators(values, {
      current: (v) => validateRequired(v, 'Current password'),
      next: validatePassword,
      confirm: (v, all) => validateConfirmPassword(all.next, v),
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setValues({ current: '', next: '', confirm: '' });
    showToast('Password updated (demo only — not persisted).', 'success');
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h3 style={{ marginBottom: 'var(--sp-4)' }}>Change password</h3>
      <PasswordField
        label="Current password"
        id="pw-current"
        required
        value={values.current}
        onChange={(e) => setValues((v) => ({ ...v, current: e.target.value }))}
        error={errors.current}
      />
      <PasswordField
        label="New password"
        id="pw-next"
        required
        value={values.next}
        onChange={(e) => setValues((v) => ({ ...v, next: e.target.value }))}
        error={errors.next}
      />
      <PasswordField
        label="Confirm new password"
        id="pw-confirm"
        required
        value={values.confirm}
        onChange={(e) => setValues((v) => ({ ...v, confirm: e.target.value }))}
        error={errors.confirm}
      />
      <Button type="submit">Update password</Button>
    </form>
  );
}
