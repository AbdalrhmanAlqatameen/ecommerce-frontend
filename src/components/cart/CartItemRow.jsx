import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/format.js';
import { useCart } from '../../context/CartContext.jsx';
import ConfirmDialog from '../common/ConfirmDialog.jsx';

export default function CartItemRow({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const [confirming, setConfirming] = useState(false);
  const { product, quantity, subtotal } = item;
  const atMax = quantity >= product.stockQuantity;

  return (
    <div className="cart-row">
      <Link to={`/products/${product.id}`} className="cart-row-media">
        <img src={product.image} alt={product.imageAlt || product.name} />
      </Link>
      <div className="cart-row-info">
        <Link to={`/products/${product.id}`} className="cart-row-name">
          {product.name}
        </Link>
        <span className="text-muted mono">{formatPrice(product.price)} each</span>
        {atMax && <span className="badge badge-warning">Max stock reached</span>}
      </div>

      <div className="cart-row-qty">
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => updateQuantity(product.id, quantity - 1)}
          disabled={quantity <= 1}
          aria-label={`Decrease quantity of ${product.name}`}
        >
          −
        </button>
        <input
          type="number"
          className="input cart-qty-input"
          value={quantity}
          min={1}
          max={product.stockQuantity}
          onChange={(e) => updateQuantity(product.id, Number(e.target.value) || 1)}
          aria-label={`Quantity of ${product.name}`}
        />
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => updateQuantity(product.id, quantity + 1)}
          disabled={atMax}
          aria-label={`Increase quantity of ${product.name}`}
        >
          +
        </button>
      </div>

      <span className="mono cart-row-subtotal">{formatPrice(subtotal)}</span>

      <button
        type="button"
        className="btn btn-ghost btn-sm cart-row-remove"
        onClick={() => setConfirming(true)}
        aria-label={`Remove ${product.name} from cart`}
      >
        Remove
      </button>

      {confirming && (
        <ConfirmDialog
          title="Remove item?"
          message={`Remove "${product.name}" from your cart?`}
          confirmLabel="Remove"
          danger
          onConfirm={() => {
            removeFromCart(product.id);
            setConfirming(false);
          }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}
