import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/tasks" className="navbar-logo">
          📋 Task Manager
        </Link>
        
        <div className="navbar-menu">
          <Link to="/tasks" className="navbar-link">Tasks</Link>
          {user.role === 'admin' && (
            <Link to="/users" className="navbar-link">Users</Link>
          )}
          <span className="navbar-user">👤 {user.username}</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
