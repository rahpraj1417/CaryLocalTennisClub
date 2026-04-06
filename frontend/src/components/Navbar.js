import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/events', label: 'Events' },
    { to: '/membership', label: 'Membership' },
    { to: '/availability', label: 'Availability' },
    { to: '/groups', label: 'Groups' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
    { to: '/interest', label: 'Join Us' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-green-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">🎾</span>
            <span className="text-white font-bold text-lg leading-tight">
              Cary Local<br />
              <span className="text-yellow-300 text-sm font-semibold">Tennis Club</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-1">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'bg-yellow-400 text-green-900'
                    : 'text-gray-200 hover:bg-green-700 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/organizer"
              className="ml-2 px-3 py-2 rounded-md text-sm font-medium bg-yellow-500 text-green-900 hover:bg-yellow-400 transition-colors"
            >
              Organizer
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden text-white p-2 rounded-md hover:bg-green-700"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-2 text-sm font-medium rounded-md mb-1 ${
                  isActive(link.to)
                    ? 'bg-yellow-400 text-green-900'
                    : 'text-gray-200 hover:bg-green-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/organizer"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 text-sm font-medium rounded-md bg-yellow-500 text-green-900 hover:bg-yellow-400 mt-2"
            >
              Organizer Login
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
