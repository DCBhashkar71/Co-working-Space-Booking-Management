import { useLocation, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function SuccessPage() {
  const { state } = useLocation();
  const booking   = state?.booking;

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card card-center result-center">
          <div className="result-icon">✅</div>
          <h1 className="card-title" style={{ color: 'var(--success)' }}>
            Update Successful!
          </h1>
          <p style={{ color: 'var(--gray-600)', marginBottom: '.5rem' }}>
            Your booking has been updated successfully.
          </p>

          <hr className="divider" />

          {booking && (
            <div className="detail-grid" style={{ textAlign: 'left' }}>
              <div className="detail-item">
                <p className="detail-label">Booking ID</p>
                <p className="detail-value">{booking.bookingId}</p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Member Name</p>
                <p className="detail-value">{booking.memberName}</p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Seat Preference</p>
                <p className="detail-value">{booking.seatPreference}</p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Duration</p>
                <p className="detail-value">{booking.bookingDuration} hrs</p>
              </div>
            </div>
          )}

          <div className="btn-row">
            <Link to="/search" className="btn btn-primary">🔍 Search Another</Link>
            <Link to="/"       className="btn btn-outline">🏠 Home</Link>
          </div>
        </div>
      </div>
    </>
  );
}