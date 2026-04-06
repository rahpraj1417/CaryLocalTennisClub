import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-green-900 text-white mt-auto">
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-2xl">🎾</span>
            <span className="font-bold text-lg">Cary Local Tennis Club</span>
          </div>
          <p className="text-green-300 text-sm">Serving the Cary community with quality tennis experiences for all skill levels.</p>
        </div>
        <div>
          <h3 className="font-semibold text-yellow-300 mb-3">Quick Links</h3>
          <ul className="space-y-1 text-sm text-green-300">
            {[['/', 'Home'], ['/events', 'Events'], ['/membership', 'Membership'], ['/contact', 'Contact'], ['/interest', 'Join Us']].map(([to, label]) => (
              <li key={to}><Link to={to} className="hover:text-white transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-yellow-300 mb-3">Contact Us</h3>
          <div className="text-sm text-green-300 space-y-1">
            <p>📍 Cary, NC 27511</p>
            <p>📞 (919) 555-TENNIS</p>
            <p>✉️ info@carylocaltennis.com</p>
            <p>🕐 Mon–Sun: 7am – 9pm</p>
          </div>
        </div>
      </div>
      <div className="border-t border-green-700 mt-8 pt-4 text-center text-sm text-green-400">
        © {new Date().getFullYear()} Cary Local Tennis Club. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
