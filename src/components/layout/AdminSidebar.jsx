import { NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/admin', label: 'Overview', end: true, icon: '▦' },
  { to: '/admin/products', label: 'Products', icon: '◧' },
  { to: '/admin/categories', label: 'Categories', icon: '◫' },
  { to: '/admin/orders', label: 'Orders', icon: '⇄' },
];

export default function AdminSidebar() {
  return (
    <nav className="admin-sidebar" aria-label="Admin navigation">
      <p className="eyebrow">Admin panel</p>
      <ul>
        {LINKS.map((link) => (
          <li key={link.to}>
            <NavLink to={link.to} end={link.end} className="admin-sidebar-link">
              <span aria-hidden="true">{link.icon}</span> {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
