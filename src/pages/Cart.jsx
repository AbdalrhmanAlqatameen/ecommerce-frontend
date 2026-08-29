import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import CartItemRow from '../components/cart/CartItemRow.jsx';
import CartSummary from '../components/cart/CartSummary.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import Button from '../components/common/Button.jsx';

export default function Cart() {
  const { items, total } = useCart();

  return (
    <div className="container page">
      <div className="section-head">
        <div>
          <span className="eyebrow">Step 1 of 2</span>
          <h2>Your cart</h2>
        </div>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon="🛒"
          title="Your cart is empty"
          description="Browse the catalog and add something you like."
          action={
            <Link to="/products" className="btn btn-secondary">
              Browse products
            </Link>
          }
        />
      ) : (
        <div className="cart-layout">
          <div className="card" style={{ padding: 'var(--sp-5)' }}>
            {items.map((item) => (
              <CartItemRow key={item.productId} item={item} />
            ))}
          </div>
          <div>
            <CartSummary subtotal={total} />
            <Link to="/checkout" className="btn btn-primary btn-block" style={{ marginTop: 'var(--sp-4)' }}>
              Proceed to checkout
            </Link>
            <Button variant="ghost" block style={{ marginTop: 'var(--sp-2)' }} onClick={() => window.history.back()}>
              Continue shopping
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
