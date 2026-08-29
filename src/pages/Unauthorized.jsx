import { Link } from 'react-router-dom';

export default function Unauthorized() {
  return (
    <div className="container status-page">
      <span className="status-code" aria-hidden="true">
        403
      </span>
      <h1>Access restricted</h1>
      <p>This area is only available to admin accounts. Log in with an admin demo account to continue.</p>
      <Link to="/login" className="btn btn-primary">
        Go to login
      </Link>
    </div>
  );
}
