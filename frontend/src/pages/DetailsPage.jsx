import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { updateBooking } from '../api/bookingApi';

const badgeClass = {
  'Confirmed':  'badge badge-confirmed',
  'Pending':    'badge badge-pending',
  'Checked-In': 'badge badge-checked-in',
  'Cancelled':  'badge badge-cancelled',
};

export default function DetailsPage() {
  const { state } = useLocation();
  const navigate  = useNavigate();
  const booking   = state?.booking;

  // ✅ ALL hooks must be at the top — before any conditional return
  const [seatPreference, setSeatPreference]   = useState('');
  const [bookingDuration, setBookingDuration] = useState('');
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  // Pre-fill values once booking data is available
  useEffect(() => {
    if (booking) {
      setSeatPreference(booking.seatPreference || '');
      setBookingDuration(booking.bookingDuration || '');
    }
  }, [booking]);

  // ✅ Conditional redirect AFTER all hooks
  if (!booking) {
    navigate('/search');
    return null;
  }

  const canEdit = booking.status === 'Confirmed' || booking.status === 'Pending';

  // ── Client-Side Validation ─────────────────────────────
  function validate() {
    const newErrors = {};
    if (!seatPreference) {
      newErrors.seat = 'Please select a seat preference.';
    }
    const dur = Number(bookingDuration);
    if (!bookingDuration || isNaN(dur) || dur < 1 || dur > 12) {
      newErrors.duration = 'Duration must be a number between 1 and 12.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // ── Handle Update ──────────────────────────────────────
  async function handleUpdate(e) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await updateBooking(booking.bookingId, {
        memberId: booking.memberId,
        seatPreference,
        bookingDuration: Number(bookingDuration),
      });

      if (res.data.success) {
        navigate('/success', { state: { booking: res.data.data } });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message || 'Update failed. Please try again.';
      navigate('/failure', { state: { message: msg } });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h1 className="card-title">📋 Booking Details</h1>
          <p className="card-subtitle">View your booking information below.</p>

          {/* Read-only Detail Grid */}
          <div className="detail-grid">
            <div className="detail-item">
              <p className="detail-label">Booking ID</p>
              <p className="detail-value">{booking.bookingId}</p>
            </div>
            <div className="detail-item">
              <p className="detail-label">Member ID</p>
              <p className="detail-value">{booking.memberId}</p>
            </div>
            <div className="detail-item">
              <p className="detail-label">Member Name</p>
              <p className="detail-value">{booking.memberName}</p>
            </div>
            <div className="detail-item">
              <p className="detail-label">Space Name</p>
              <p className="detail-value">{booking.spaceName}</p>
            </div>
            <div className="detail-item">
              <p className="detail-label">Booking Date</p>
              <p className="detail-value">
                {new Date(booking.bookingDate).toLocaleDateString('en-IN', {
                  year: 'numeric', month: 'long', day: 'numeric',
                })}
              </p>
            </div>
            <div className="detail-item">
              <p className="detail-label">Status</p>
              <p className="detail-value">
                <span className={badgeClass[booking.status] || 'badge'}>
                  {booking.status}
                </span>
              </p>
            </div>
          </div>

          <hr className="divider" />

          {/* Update Section */}
          <h2 className="section-title">✏️ Update Booking</h2>

          {/* Business Rule Restriction Alert */}
          {!canEdit && (
            <div className="alert alert-warning">
              🚫 <span>
                <strong>Update Restricted:</strong> This booking cannot be
                modified because its status is <strong>{booking.status}</strong>.
                Only <em>Pending</em> or <em>Confirmed</em> bookings can be updated.
              </span>
            </div>
          )}

          {/* Editable Fields */}
          {canEdit && (
            <form onSubmit={handleUpdate} noValidate>
              <div className="form-group">
                <label className="form-label">Seat Preference</label>
                <select
                  className={`form-select ${errors.seat ? 'input-error' : ''}`}
                  value={seatPreference}
                  onChange={(e) => {
                    setSeatPreference(e.target.value);
                    setErrors((prev) => ({ ...prev, seat: '' }));
                  }}
                >
                  <option value="">— Select —</option>
                  <option value="Window">Window</option>
                  <option value="Corner">Corner</option>
                  <option value="Center">Center</option>
                  <option value="Private Cabin">Private Cabin</option>
                </select>
                {errors.seat && <p className="error-text">⚠ {errors.seat}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Booking Duration (hours)</label>
                <input
                  type="number"
                  className={`form-input ${errors.duration ? 'input-error' : ''}`}
                  placeholder="1 – 12 hours"
                  min={1}
                  max={12}
                  value={bookingDuration}
                  onChange={(e) => {
                    setBookingDuration(e.target.value);
                    setErrors((prev) => ({ ...prev, duration: '' }));
                  }}
                />
                {errors.duration && <p className="error-text">⚠ {errors.duration}</p>}
              </div>

              <div className="btn-row-left">
                <button type="submit" className="btn btn-success" disabled={loading}>
                  {loading ? <><span className="spinner" /> Saving...</> : '💾 Save Changes'}
                </button>
                <Link to="/search" className="btn btn-outline">← Back to Search</Link>
              </div>
            </form>
          )}

          {!canEdit && (
            <div className="btn-row-left">
              <Link to="/search" className="btn btn-outline">← Back to Search</Link>
            </div>
          )}

        </div>
      </div>
    </>
  );
}