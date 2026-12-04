import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar glass">
            <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
                <h2 style={{ margin: 0 }}>EventSphere</h2>
            </Link>
            <div className="nav-links">
                {user ? (
                    <>
                        {user.role === 'admin' ? (
                            <Link to="/admin">Admin Dashboard</Link>
                        ) : (
                            <>
                                <Link to="/dashboard">Events</Link>
                                <Link to="/my-bookings">My Bookings</Link>
                            </>
                        )}
                        <button onClick={handleLogout} className="btn btn-danger" style={{ marginLeft: '1.5rem' }}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register" className="btn">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
