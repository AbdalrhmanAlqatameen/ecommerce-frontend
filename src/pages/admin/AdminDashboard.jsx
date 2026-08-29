import { productsSync as products } from '../../services/api.js';
import { categoriesSync as categories } from '../../services/api.js';
import { ordersSync as initialOrders } from '../../services/api.js';
import { demoUsersSync as demoUsers } from '../../services/api.js';
import { formatPrice } from '../../utils/format.js';

export default function AdminDashboard() {
  const totalSales = initialOrders.reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { label: 'Users', value: demoUsers.length },
    { label: 'Products', value: products.length },
    { label: 'Categories', value: categories.length },
    { label: 'Orders', value: initialOrders.length },
  ];

  return (
    <div>
      <div className="admin-page-head">
        <h1>Overview</h1>
      </div>

      <div className="stat-grid">
        {stats.map((s) => (
          <div className="card stat-card" key={s.label}>
            <span className="eyebrow">{s.label}</span>
            <strong>{s.value}</strong>
          </div>
        ))}
        <div className="card stat-card">
          <span className="eyebrow">Total sales</span>
          <strong className="mono" style={{ fontSize: 'var(--fs-xl)' }}>
            {formatPrice(totalSales)}
          </strong>
        </div>
      </div>

      <div className="card" style={{ padding: 'var(--sp-5)' }}>
        <h3 style={{ marginBottom: 'var(--sp-3)' }}>Recent orders</h3>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Date</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {initialOrders.slice(0, 5).map((o) => (
                <tr key={o.id}>
                  <td className="mono">{o.id}</td>
                  <td>{o.date}</td>
                  <td>{o.status}</td>
                  <td className="mono">{formatPrice(o.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
