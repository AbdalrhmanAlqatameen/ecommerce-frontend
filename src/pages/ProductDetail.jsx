import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { fetchProductById, fetchProducts } from '../services/api.js';
import { formatPrice, stockLabel, stockTone } from '../utils/format.js';
import { useCart } from '../context/CartContext.jsx';
import Button from '../components/common/Button.jsx';
import Loader from '../components/common/Loader.jsx';
import Alert from '../components/common/Alert.jsx';
import ProductCard from '../components/products/ProductCard.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [status, setStatus] = useState('loading'); // loading | error | ready
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    setQuantity(1);

    fetchProductById(id)
      .then((found) =>
        fetchProducts().then((all) => {
          if (cancelled) return;
          setProduct(found);
          setRelated(all.filter((p) => p.category === found.category && p.id !== found.id).slice(0, 4));
          setStatus('ready');
        })
      )
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (status === 'error') {
    return (
      <div className="container page">
        <Alert type="error">This product could not be found.</Alert>
        <Button variant="outline" onClick={() => navigate('/products')} style={{ marginTop: '1rem' }}>
          Back to products
        </Button>
      </div>
    );
  }

  if (status === 'loading' || !product) {
    return (
      <div className="container page">
        <Loader label="Loading product…" />
      </div>
    );
  }

  const outOfStock = !product.isActive || product.stockQuantity <= 0;
  const maxQty = product.stockQuantity;

  return (
    <div className="container page">
      <div className="product-detail">
        <div className="product-detail-media">
          <img src={product.image} alt={product.imageAlt || product.name} />
        </div>
        <div className="product-detail-info">
          <span className="badge badge-neutral">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="mono product-detail-price">{formatPrice(product.price)}</p>
          <span className={`badge badge-dot badge-${stockTone(product.stockQuantity)}`}>
            {stockLabel(product.stockQuantity)}
          </span>
          <p className="product-detail-desc" style={{ marginTop: '1rem' }}>
            {product.description}
          </p>

          {!outOfStock && (
            <div className="product-detail-qty">
              <label htmlFor="qty" className="text-muted">
                Quantity
              </label>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
              >
                −
              </button>
              <input
                id="qty"
                type="number"
                className="input cart-qty-input"
                value={quantity}
                min={1}
                max={maxQty}
                onChange={(e) => setQuantity(Math.max(1, Math.min(maxQty, Number(e.target.value) || 1)))}
              />
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                disabled={quantity >= maxQty}
              >
                +
              </button>
            </div>
          )}

          <div className="product-detail-actions">
            <Button variant="secondary" disabled={outOfStock} onClick={() => addToCart(product, quantity)}>
              {outOfStock ? 'Out of stock' : 'Add to cart'}
            </Button>
            <Link to="/products" className="btn btn-outline">
              Back to products
            </Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related-products">
          <div className="section-head">
            <h2>You might also like</h2>
          </div>
          <div className="grid-products">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
