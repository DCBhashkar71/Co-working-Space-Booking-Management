import { useLocation, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function FailurePage() {
  const { state } = useLocation();
  const message   = state?.message || 'No booking was found matching the entered details.';

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card card-center result-center">
          <div className="result-icon">❌</div>
          <h1 className="card-title" style={{ color: 'var(--danger)' }}>
            Operation Failed
          </h1>
          <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>
            {message}
          </p>

          <hr className="divider" />

          <div className="alert alert-warning" style={{ textAlign: 'left' }}>
            ⚠️ Common reasons:
            <ul style={{ paddingLeft: '1.25rem', marginTop: '.5rem', lineHeight: 1.8 }}>
              <li>Incorrect Booking ID or Member ID</li>
              <li>Record does not exist in the database</li>
              <li>Booking status restricts modification</li>
            </ul>
          </div>

          <div className="btn-row">
            <Link to="/search" className="btn btn-primary">🔍 Try Again</Link>
            <Link to="/"       className="btn btn-outline">🏠 Home</Link>
          </div>
        </div>
      </div>
    </>
  );
}