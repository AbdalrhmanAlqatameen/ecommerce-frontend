import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container status-page">
      <span className="status-code">404</span>
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist or may have moved.</p>
      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
    </div>
  );
}
