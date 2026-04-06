import React from 'react';
import { Link } from 'react-router-dom';

const QuickCard = ({ to, emoji, title, desc }) => (
  <Link to={to} className="block bg-white rounded-xl shadow-md hover:shadow-lg p-6 transition-all hover:-translate-y-1 border border-green-100">
    <div className="text-4xl mb-3">{emoji}</div>
    <h3 className="text-lg font-bold text-green-800 mb-1">{title}</h3>
    <p className="text-gray-500 text-sm">{desc}</p>
  </Link>
);

const Home = () => (
  <div>
    {/* Hero */}
    <section className="bg-gradient-to-br from-green-900 to-green-700 text-white py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-6xl mb-4">🎾</div>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          Cary Local Tennis Club
        </h1>
        <p className="text-xl md:text-2xl text-yellow-300 font-semibold mb-2">Serving the Cary Community</p>
        <p className="text-green-200 text-lg mb-8 max-w-2xl mx-auto">
          Join our vibrant tennis community in Cary, NC. Whether you're a beginner or seasoned pro, there's a place for you on our courts.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/interest" className="bg-yellow-400 text-green-900 font-bold px-8 py-3 rounded-full hover:bg-yellow-300 transition-colors text-lg">
            Join Now
          </Link>
          <Link to="/events" className="border-2 border-white text-white font-bold px-8 py-3 rounded-full hover:bg-white hover:text-green-900 transition-colors text-lg">
            View Events
          </Link>
        </div>
      </div>
    </section>

    {/* Quick nav cards */}
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-green-800 text-center mb-10">Explore the Club 🎾</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <QuickCard to="/events" emoji="🏆" title="Events & Tournaments" desc="Weekly doubles, monthly tournaments, and skills clinics." />
        <QuickCard to="/membership" emoji="🎫" title="Membership Plans" desc="Basic, Premium, and Family plans to suit your needs." />
        <QuickCard to="/availability" emoji="📅" title="My Availability" desc="Mark your available days and see who else is playing." />
        <QuickCard to="/groups" emoji="👥" title="Play Groups" desc="View scheduled play groups and find your group." />
      </div>
    </section>

    {/* About */}
    <section className="bg-green-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-green-800 text-center mb-6">About Us 🎾</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-gray-700 mb-4">
              Founded with a passion for tennis and community, the Cary Local Tennis Club brings together players of all skill levels in the heart of Cary, NC.
            </p>
            <p className="text-gray-700 mb-4">
              We organize regular play sessions, competitive tournaments, and social events that make tennis more than just a sport — it's a community.
            </p>
            <ul className="space-y-2 text-gray-700">
              {['Multiple skill-level groups', 'Weekly organized matches', 'Professional coaching clinics', 'Social events and mixers', 'Youth development programs'].map(item => (
                <li key={item} className="flex items-center gap-2"><span className="text-green-600">✓</span>{item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-green-700 to-green-900 rounded-2xl p-8 text-white text-center">
            <div className="text-5xl mb-4">🎾</div>
            <div className="grid grid-cols-2 gap-4">
              {[['200+', 'Members'], ['50+', 'Events/Year'], ['10+', 'Courts'], ['5+', 'Years']].map(([num, label]) => (
                <div key={label}>
                  <div className="text-3xl font-bold text-yellow-300">{num}</div>
                  <div className="text-green-200 text-sm">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-yellow-400 py-16 px-4 text-center">
      <h2 className="text-3xl font-bold text-green-900 mb-4">Ready to Play? 🎾</h2>
      <p className="text-green-800 text-lg mb-6">Join the Cary Local Tennis Club today and start enjoying the game!</p>
      <Link to="/interest" className="bg-green-800 text-white font-bold px-10 py-3 rounded-full hover:bg-green-900 transition-colors text-lg">
        Get Started
      </Link>
    </section>
  </div>
);

export default Home;
