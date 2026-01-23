import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    <span>Trust Score</span>
                </Link>

                <div className="nav-links">
                    <Link to="/" className="nav-item active">Home</Link>
                    <Link to="#" className="nav-item">Onboard Business</Link>
                    <Link to="/calculate" className="nav-item">Credit Score</Link>
                    <Link to="#" className="nav-item">GST Verify</Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
