import { Link } from 'react-router-dom';
import { categoriesSync as categories } from '../../services/api.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="navbar-brand-mark" aria-hidden="true">
            ⌁
          </span>
          <p className="text-muted">
            Circuitry is a demo storefront built for a React training exercise. All products, prices and
            orders are sample data — nothing here is for sale.
          </p>
        </div>

        <div>
          <h4>Shop</h4>
          <ul className="footer-list">
            {categories.slice(0, 4).map((c) => (
              <li key={c.id}>
                <Link to={`/products?category=${c.id}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Account</h4>
          <ul className="footer-list">
            <li>
              <Link to="/login">Log in</Link>
            </li>
            <li>
              <Link to="/register">Create account</Link>
            </li>
            <li>
              <Link to="/cart">Cart</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul className="footer-list">
            <li>
              <Link to="/products">All products</Link>
            </li>
            <li>
              <a href="#top">Back to top</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container">
        <div className="trace-divider" />
        <p className="text-muted footer-copy">© {new Date().getFullYear()} Circuitry — training project.</p>
      </div>
    </footer>
  );
}
