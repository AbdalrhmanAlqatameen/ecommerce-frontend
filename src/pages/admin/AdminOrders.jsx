import { useState } from 'react';
import { ordersSync as initialOrders, orderStatusesSync as orderStatuses } from '../../services/api.js';
import { formatDate, formatPrice } from '../../utils/format.js';
import { useToast } from '../../context/ToastContext.jsx';

const STATUS_TONE = {
  Delivered: 'success',
  Shipped: 'success',
  Processing: 'warning',
  Pending: 'warning',
  Cancelled: 'danger',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const { showToast } = useToast();

  function handleStatusChange(orderId, status) {
    setOrders((current) => current.map((o) => (o.id === orderId ? { ...o, status } : o)));
    showToast(`${orderId} marked as ${status}.`, 'success');
  }

  return (
    <div>
      <div className="admin-page-head">
        <h1>Orders</h1>
      </div>

      <div className="card admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="mono">{o.id}</td>
                <td>{formatDate(o.date)}</td>
                <td>{o.items.length}</td>
                <td className="mono">{formatPrice(o.total)}</td>
                <td>
                  <select
                    className="select"
                    value={o.status}
                    onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    aria-label={`Status for ${o.id}`}
                  >
                    {orderStatuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-cards">
        {orders.map((o) => (
          <div className="card admin-row-card" key={o.id}>
            <div className="admin-row-card-top">
              <strong className="mono">{o.id}</strong>
              <span className={`badge badge-dot badge-${STATUS_TONE[o.status] || 'neutral'}`}>{o.status}</span>
            </div>
            <span className="text-muted">
              {formatDate(o.date)} · {o.items.length} items · <span className="mono">{formatPrice(o.total)}</span>
            </span>
            <select
              className="select"
              value={o.status}
              onChange={(e) => handleStatusChange(o.id, e.target.value)}
              aria-label={`Status for ${o.id}`}
            >
              {orderStatuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
