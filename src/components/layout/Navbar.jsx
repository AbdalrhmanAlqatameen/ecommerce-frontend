import { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import SearchBar from '../products/SearchBar.jsx';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Products' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount } = useCart();
  const { isAuthenticated, isAdmin, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="navbar-brand">
          <span className="navbar-brand-mark" aria-hidden="true">
            ⌁
          </span>
          Circuitry
        </NavLink>

        <nav className="navbar-links navbar-links-desktop" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className="navbar-link">
              {link.label}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink to="/admin" className="navbar-link">
              Admin
            </NavLink>
          )}
        </nav>

        <div className="navbar-search-desktop">
          <SearchBar />
        </div>

        <div className="navbar-actions">
          <NavLink to="/cart" className="navbar-icon-link" aria-label={`Cart, ${itemCount} items`}>
            🛒
            {itemCount > 0 && <span className="navbar-cart-badge">{itemCount}</span>}
          </NavLink>
          <NavLink
            to={isAuthenticated ? '/profile' : '/login'}
            className="navbar-icon-link navbar-account-desktop"
            aria-label={isAuthenticated ? 'My account' : 'Log in'}
          >
            {isAuthenticated ? `👤 ${user.fullName.split(' ')[0]}` : '👤 Log in'}
          </NavLink>
          <button
            type="button"
            className="navbar-burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar-mobile" id="mobile-menu">
          <div className="container">
            <SearchBar />
            <nav className="navbar-links-mobile" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} end={link.end} className="navbar-link">
                  {link.label}
                </NavLink>
              ))}
              {isAdmin && <NavLink to="/admin" className="navbar-link">Admin dashboard</NavLink>}
              <NavLink to={isAuthenticated ? '/profile' : '/login'} className="navbar-link">
                {isAuthenticated ? 'My account' : 'Log in'}
              </NavLink>
              <button
                type="button"
                className="btn btn-outline btn-block"
                onClick={() => navigate('/cart')}
              >
                Cart ({itemCount})
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
