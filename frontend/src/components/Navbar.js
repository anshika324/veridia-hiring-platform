import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated, isHR } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <span style={{ fontSize: '1.8rem' }}>✓</span>
            VERIDIA.IO
          </Link>

          <div className="navbar-menu">
            {isAuthenticated ? (
              <>
                <span style={{ color: 'white', marginRight: '1rem' }}>
                  Welcome, {user?.fullName}
                </span>
                <Link 
                  to={isHR ? '/hr-dashboard' : '/dashboard'} 
                  className="navbar-link"
                >
                  Dashboard
                </Link>
                {!isHR && (
                  <Link to="/apply" className="navbar-link">
                    Apply
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="btn btn-secondary"
                  style={{ marginLeft: '0.5rem' }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="navbar-link">
                  Login
                </Link>
                <Link to="/register">
                  <button className="btn btn-secondary">Register</button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;