import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { formatPrice } from '../utils/format.js';
import FormField from '../components/forms/FormField.jsx';
import Button from '../components/common/Button.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { runValidators, validateRequired, validatePhone } from '../utils/validators.js';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / debit card' },
  { id: 'cod', label: 'Cash on delivery' },
  { id: 'wallet', label: 'Digital wallet' },
];

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    payment: 'card',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [orderNumber, setOrderNumber] = useState(null);

  function handleChange(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = runValidators(values, {
      fullName: (v) => validateRequired(v, 'Full name'),
      phone: validatePhone,
      address: (v) => validateRequired(v, 'Address'),
      city: (v) => validateRequired(v, 'City'),
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const id = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
      setOrderNumber(id);
      clearCart();
    }, 700);
  }

  if (orderNumber) {
    return (
      <div className="container page">
        <div className="auth-shell">
          <div className="card auth-card" style={{ textAlign: 'center' }}>
            <div className="alert alert-success" style={{ marginBottom: 'var(--sp-4)' }}>
              Order placed successfully!
            </div>
            <p className="text-muted">Your order number is</p>
            <p className="mono" style={{ fontSize: 'var(--fs-xl)', fontWeight: 700, margin: 'var(--sp-2) 0 var(--sp-5)' }}>
              {orderNumber}
            </p>
            <Button block onClick={() => navigate('/profile')}>
              View my orders
            </Button>
            <Button variant="outline" block style={{ marginTop: 'var(--sp-3)' }} onClick={() => navigate('/products')}>
              Continue shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container page">
        <EmptyState
          icon="🧾"
          title="Nothing to check out"
          description="Your cart is empty — add a product before checking out."
          action={
            <Link to="/products" className="btn btn-secondary">
              Browse products
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container page">
      <div className="section-head">
        <div>
          <span className="eyebrow">Step 2 of 2</span>
          <h2>Checkout</h2>
        </div>
      </div>

      <div className="checkout-layout">
        <form className="card" style={{ padding: 'var(--sp-5)' }} onSubmit={handleSubmit} noValidate>
          <h3 style={{ marginBottom: 'var(--sp-4)' }}>Delivery details</h3>
          <div className="checkout-form-grid">
            <FormField
              label="Full name"
              id="co-name"
              required
              value={values.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              error={errors.fullName}
            />
            <FormField
              label="Phone"
              id="co-phone"
              type="tel"
              required
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              error={errors.phone}
            />
            <div className="form-field span-2">
              <label htmlFor="co-address">
                Address <span aria-hidden="true">*</span>
              </label>
              <input
                id="co-address"
                className={`input ${errors.address ? 'is-invalid' : ''}`}
                value={values.address}
                onChange={(e) => handleChange('address', e.target.value)}
              />
              {errors.address && <span className="field-error">{errors.address}</span>}
            </div>
            <FormField
              label="City"
              id="co-city"
              required
              value={values.city}
              onChange={(e) => handleChange('city', e.target.value)}
              error={errors.city}
            />
          </div>

          <h3 style={{ margin: 'var(--sp-5) 0 var(--sp-3)' }}>Payment method</h3>
          <div className="payment-options" role="radiogroup" aria-label="Payment method">
            {PAYMENT_METHODS.map((method) => (
              <label
                key={method.id}
                className={`payment-option ${values.payment === method.id ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={method.id}
                  checked={values.payment === method.id}
                  onChange={() => handleChange('payment', method.id)}
                />
                {method.label}
              </label>
            ))}
          </div>

          <Button type="submit" block loading={loading} style={{ marginTop: 'var(--sp-4)' }}>
            Confirm order — {formatPrice(total)}
          </Button>
        </form>

        <div className="card" style={{ padding: 'var(--sp-5)' }}>
          <h3 style={{ marginBottom: 'var(--sp-3)' }}>Order summary</h3>
          {items.map((item) => (
            <div className="checkout-summary-item" key={item.productId}>
              <span>
                {item.product.name} × {item.quantity}
              </span>
              <span className="mono">{formatPrice(item.subtotal)}</span>
            </div>
          ))}
          <div className="trace-divider" />
          <div className="cart-summary-total">
            <span>Total</span>
            <span className="mono">{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
