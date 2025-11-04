// src/components/Navbar.jsx (updated)
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import our auth hook

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // Redirect to login page after logout
  };

  const authLinks = (
    <ul>
      <li>
        <Link to="/notes-dashboard">Notes</Link> {/* We'll create this next */}
      </li>
      <li>
        <a onClick={handleLogout} href="#!">
          Logout
        </a>
      </li>
    </ul>
  );

  const guestLinks = (
    <ul>
      <li>
        <Link to="/register">Register</Link>
      </li>
      <li>
        <Link to="/login">Login</Link>
      </li>
    </ul>
  );

  return (
    <nav className="navbar">
      <h1>
        <Link to="/">StudySync</Link>
      </h1>
      {/* Use the isAuthenticated status to decide which links to show */}
      {isAuthenticated ? authLinks : guestLinks}
    </nav>
  );
};

export default Navbar;
