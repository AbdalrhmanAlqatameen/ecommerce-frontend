import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import AdminSidebar from './AdminSidebar.jsx';

export default function AdminLayout() {
  return (
    <div className="site-shell">
      <Navbar />
      <div className="container admin-shell">
        <AdminSidebar />
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
