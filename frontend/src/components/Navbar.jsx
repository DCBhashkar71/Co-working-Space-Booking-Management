import { Link } from 'react-router-dom';
import '../styles/App.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">🏢 CoWork Manager</Link>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/search">Search Booking</Link></li>
      </ul>
    </nav>
  );
}