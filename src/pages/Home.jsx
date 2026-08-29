import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchCategories, fetchProducts } from '../services/api.js';
import CategoryCard from '../components/products/CategoryCard.jsx';
import ProductCard from '../components/products/ProductCard.jsx';
import { SkeletonGrid } from '../components/common/Loader.jsx';
import Alert from '../components/common/Alert.jsx';

const FEATURED_IDS = [1, 7, 11, 16];

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | error | ready

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    Promise.all([fetchCategories(), fetchProducts()])
      .then(([categoryList, productList]) => {
        if (cancelled) return;
        setCategories(categoryList);
        setProducts(productList);
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const featured = products.filter((p) => FEATURED_IDS.includes(p.id));
  const newest = [...products].slice(-4).reverse();

  if (status === 'loading') {
    return (
      <div className="container page">
        <SkeletonGrid count={4} />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="container page">
        <Alert type="error">We couldn't load the storefront. Please refresh the page.</Alert>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="hero section">
        <div className="hero-content">
          <span className="eyebrow">Demo storefront</span>
          <h1>Tech gear, wired for everyday life.</h1>
          <p>
            Circuitry is a training e-commerce experience — browse audio, laptops, wearables, gaming and
            smart-home gear, all backed by sample data for this stage of the project.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-secondary">
              Shop all products
            </Link>
            <Link to="/products?category=audio" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.35)', color: '#fff' }}>
              Explore audio
            </Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <img src="/images/audio.svg" alt="" />
          <img src="/images/laptop.svg" alt="" />
          <img src="/images/wearable.svg" alt="" />
          <img src="/images/gaming.svg" alt="" />
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Browse</span>
            <h2>Shop by category</h2>
          </div>
        </div>
        <div className="grid-categories">
          {categories.map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Handpicked</span>
            <h2>Featured products</h2>
          </div>
          <Link to="/products" className="link-more">
            View all →
          </Link>
        </div>
        <div className="grid-products">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="section promo-banner">
        <div>
          <h3>Free shipping over $80</h3>
          <p>Applies automatically at checkout on eligible orders — simulated for this training build.</p>
        </div>
        <Link to="/products" className="btn btn-primary">
          Start shopping
        </Link>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Just landed</span>
            <h2>New arrivals</h2>
          </div>
          <Link to="/products" className="link-more">
            View all →
          </Link>
        </div>
        <div className="grid-products">
          {newest.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
