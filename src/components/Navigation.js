import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link
          to="/"
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          Input
        </Link>
        <Link
          to="/results"
          className={`nav-link ${location.pathname === '/results' ? 'active' : ''}`}
        >
          Results
        </Link>
      </div>
    </nav>
  );
};

export default Navigation;

