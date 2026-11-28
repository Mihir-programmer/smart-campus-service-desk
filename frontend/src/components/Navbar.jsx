import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../css/Navbar.css';
import logo from '../assets/logo.png'; // 🚀 Import the logo

const Navbar = () => {
  const navigate = useNavigate();
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  // If no user is logged in, hide the navbar
  if (!user) return null;

  return (
    <nav className="modern-navbar">
      <div className="brand-section">
        {/* 🚀 Replace emoji and text with the logo image */}
        <img src={logo} alt="Smart Campus Service Desk" style={{ height: '45px', objectFit: 'contain' }} />
      </div>

      <div className="nav-links">
        {user.role === 'Student' && (
          <>
            <Link to="/student">My Tickets</Link>
            <Link to="/create-ticket">+ New Ticket</Link>
          </>
        )}
        {user.role === 'Technician' && <Link to="/technician">My Tasks</Link>}

        {user.role === 'Admin' && (
          <>
            <Link to="/admin">Master Dashboard</Link>
            <Link to="/admin/users">Manage Users</Link>
            <Link to="/admin/categories">Manage Categories</Link>
          </>
        )}

        <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginRight: '10px' }}>
          {user.name} ({user.role})
        </span>

        <button onClick={handleLogout} className="nav-logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;