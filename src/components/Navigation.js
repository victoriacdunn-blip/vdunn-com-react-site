import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🦉 Victoria's Magical World
      </Link>
      <ul className="nav-links">
        <li>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/geocaching" className={location.pathname === '/geocaching' ? 'active' : ''}>
            Geocaching Rocks
          </Link>
        </li>
        <li>
          <Link to="/sorting-game" className={location.pathname === '/sorting-game' ? 'active' : ''}>
            Harry Potter House Sorting
          </Link>
        </li>
        <li>
          <Link to="/fun-facts" className={location.pathname === '/fun-facts' ? 'active' : ''}>
            Fun Facts
          </Link>
        </li>
        <li>
          <Link to="/about-me" className={location.pathname === '/about-me' ? 'active' : ''}>
            About Me
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
