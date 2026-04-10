import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const sampleRecords = [
  { bookingId: 'BK001', memberId: 'MB101', name: 'Arjun Sharma',  status: 'Confirmed',  editable: true  },
  { bookingId: 'BK002', memberId: 'MB102', name: 'Priya Nair',    status: 'Checked-In', editable: false },
  { bookingId: 'BK003', memberId: 'MB103', name: 'Rohit Verma',   status: 'Pending',    editable: true  },
  { bookingId: 'BK004', memberId: 'MB104', name: 'Sneha Reddy',   status: 'Cancelled',  editable: false },
  { bookingId: 'BK005', memberId: 'MB105', name: 'Karthik Menon', status: 'Confirmed',  editable: true  },
];

const badgeClass = {
  'Confirmed':  'badge badge-confirmed',
  'Pending':    'badge badge-pending',
  'Checked-In': 'badge badge-checked-in',
  'Cancelled':  'badge badge-cancelled',
};

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="hero">
        <h1>Coworking Space Booking<br />Management System</h1>
        <p>
          Search, view, and update your coworking space bookings
          quickly and securely with our digital management platform.
        </p>
        <Link to="/search" className="btn btn-primary"
          style={{ fontSize: '1.1rem', padding: '.85rem 2.5rem' }}>
          🔍 Search a Booking
        </Link>
      </section>

      <div className="container">

        {/* Feature Cards */}
        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Search Records</h3>
            <p>Find booking details using your Booking ID and Member ID.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✏️</div>
            <h3>Update Booking</h3>
            <p>Modify seat preference or duration if your booking is not yet checked in.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Business Rules</h3>
            <p>Updates are restricted for Checked-In or Cancelled bookings automatically.</p>
          </div>
        </div>

        {/* Sample Records Table */}
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2 className="card-title">📋 Sample Test Records</h2>
          <p className="card-subtitle">Use these credentials to test the system</p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Member ID</th>
                  <th>Member Name</th>
                  <th>Status</th>
                  <th>Can Edit?</th>
                </tr>
              </thead>
              <tbody>
                {sampleRecords.map((r) => (
                  <tr key={r.bookingId}>
                    <td><strong>{r.bookingId}</strong></td>
                    <td>{r.memberId}</td>
                    <td>{r.name}</td>
                    <td><span className={badgeClass[r.status]}>{r.status}</span></td>
                    <td>{r.editable ? '✅ Yes' : '❌ No'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </>
  );
}