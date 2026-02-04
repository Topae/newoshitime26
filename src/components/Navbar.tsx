import { Link } from 'react-router-dom';
import './navbar.css';

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">OSHITIME</Link>
                <div className="navbar-links">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/members" className="nav-link">Members</Link>
                    <Link to="/live" className="nav-link">Live</Link>
                    <Link to="/theater" className="nav-link">Theater</Link>
                </div>
            </div>
        </nav>
    );
}
