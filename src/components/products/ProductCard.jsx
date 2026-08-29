import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';
import { formatPrice, stockLabel, stockTone } from '../../utils/format.js';
import { useCart } from '../../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const outOfStock = !product.isActive || product.stockQuantity <= 0;

  return (
    <article className="product-card card">
      <Link to={`/products/${product.id}`} className="product-card-media">
        <img src={product.image} alt={product.imageAlt || product.name} loading="lazy" />
        {outOfStock && <span className="badge badge-danger product-card-flag">Out of stock</span>}
      </Link>
      <div className="product-card-body">
        <span className="badge badge-neutral">{product.category}</span>
        <h3 className="product-card-title">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="product-card-meta">
          <span className="mono product-card-price">{formatPrice(product.price)}</span>
          <span className={`badge badge-dot badge-${stockTone(product.stockQuantity)}`}>
            {stockLabel(product.stockQuantity)}
          </span>
        </div>
        <Button
          variant="secondary"
          size="sm"
          block
          disabled={outOfStock}
          onClick={() => addToCart(product, 1)}
        >
          {outOfStock ? 'Unavailable' : 'Add to cart'}
        </Button>
      </div>
    </article>
  );
}
