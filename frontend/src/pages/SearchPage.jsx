import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { searchBooking } from '../api/bookingApi';

export default function SearchPage() {
  const navigate = useNavigate();

  const [bookingId, setBookingId]   = useState('');
  const [memberId, setMemberId]     = useState('');
  const [errors, setErrors]         = useState({});
  const [apiError, setApiError]     = useState('');
  const [loading, setLoading]       = useState(false);

  // ── Client-Side Validation ─────────────────────────────
  function validate() {
    const newErrors = {};
    const bId = bookingId.trim();
    const mId = memberId.trim();

    if (!bId) {
      newErrors.bookingId = 'Booking ID cannot be empty.';
    } else if (bId.length < 3) {
      newErrors.bookingId = 'Booking ID must be at least 3 characters.';
    } else if (!/^[a-zA-Z0-9]+$/.test(bId)) {
      newErrors.bookingId = 'Booking ID must contain only letters and numbers.';
    }

    if (!mId) {
      newErrors.memberId = 'Member ID cannot be empty.';
    } else if (mId.length < 3) {
      newErrors.memberId = 'Member ID must be at least 3 characters.';
    } else if (!/^[a-zA-Z0-9]+$/.test(mId)) {
      newErrors.memberId = 'Member ID must contain only letters and numbers.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // ── Handle Search ──────────────────────────────────────
  async function handleSearch(e) {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await searchBooking(bookingId.trim(), memberId.trim());
      if (res.data.success) {
        // Pass data via state to DetailsPage
        navigate('/details', { state: { booking: res.data.data } });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'No booking record found. Please check the details.';
      navigate('/failure', { state: { message: msg } });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card card-center">
          <h1 className="card-title">🔍 Search Booking</h1>
          <p className="card-subtitle">
            Enter your Booking ID and Member ID to retrieve the record.
          </p>

          <div className="alert alert-info">
            ℹ️ Both fields are required. IDs are case-insensitive (e.g., BK001 or bk001).
          </div>

          <form onSubmit={handleSearch} noValidate>
            {/* Booking ID */}
            <div className="form-group">
              <label className="form-label">Booking ID *</label>
              <input
                type="text"
                className={`form-input ${errors.bookingId ? 'input-error' : ''}`}
                placeholder="e.g. BK001"
                value={bookingId}
                maxLength={20}
                onChange={(e) => {
                  setBookingId(e.target.value);
                  setErrors((prev) => ({ ...prev, bookingId: '' }));
                  setApiError('');
                }}
              />
              {errors.bookingId && (
                <p className="error-text">⚠ {errors.bookingId}</p>
              )}
            </div>

            {/* Member ID */}
            <div className="form-group">
              <label className="form-label">Member ID *</label>
              <input
                type="text"
                className={`form-input ${errors.memberId ? 'input-error' : ''}`}
                placeholder="e.g. MB101"
                value={memberId}
                maxLength={20}
                onChange={(e) => {
                  setMemberId(e.target.value);
                  setErrors((prev) => ({ ...prev, memberId: '' }));
                  setApiError('');
                }}
              />
              {errors.memberId && (
                <p className="error-text">⚠ {errors.memberId}</p>
              )}
            </div>

            {apiError && (
              <div className="alert alert-warning" style={{ marginBottom: '1rem' }}>
                ⚠️ {apiError}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={loading}
            >
              {loading ? (
                <><span className="spinner" /> Searching...</>
              ) : (
                '🔍 Search Booking'
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}