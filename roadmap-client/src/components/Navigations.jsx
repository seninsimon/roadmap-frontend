import React from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          AI Roadmap Generator
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/roadmaps">My Roadmaps</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;