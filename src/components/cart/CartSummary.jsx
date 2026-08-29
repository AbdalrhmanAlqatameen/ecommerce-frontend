import { formatPrice } from '../../utils/format.js';

const SHIPPING_FLAT = 6;
const FREE_SHIPPING_THRESHOLD = 80;

export default function CartSummary({ subtotal, showCheckoutNote = true }) {
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  const total = Number((subtotal + shipping).toFixed(2));

  return (
    <div className="cart-summary card">
      <h3>Order summary</h3>
      <dl className="cart-summary-rows">
        <div>
          <dt>Subtotal</dt>
          <dd className="mono">{formatPrice(subtotal)}</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd className="mono">{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
        </div>
      </dl>
      <div className="trace-divider" />
      <div className="cart-summary-total">
        <span>Total</span>
        <span className="mono">{formatPrice(total)}</span>
      </div>
      {showCheckoutNote && subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD && (
        <p className="form-hint">
          Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping.
        </p>
      )}
    </div>
  );
}
