import React, { useState } from 'react';

const events = [
  { id: 1, title: 'Weekly Doubles', date: 'Every Saturday', time: '9:00 AM', location: 'Courts 1–4', type: 'social', description: 'Join us for fun doubles play. All skill levels welcome. Partners matched on arrival.' },
  { id: 2, title: 'Monthly Tournament', date: 'First Sunday', time: '8:00 AM', location: 'All Courts', type: 'tournament', description: 'Competitive singles and doubles tournament. Register by the Thursday prior.' },
  { id: 3, title: 'Skills Clinic', date: 'Every Wednesday', time: '6:00 PM', location: 'Court 1', type: 'clinic', description: 'Coached session focusing on technique, footwork, and strategy. Limited to 12 participants.' },
  { id: 4, title: 'Beginner Round Robin', date: 'Every Tuesday', time: '7:00 PM', location: 'Courts 2–3', type: 'match', description: 'Relaxed round-robin for beginners and those returning to tennis.' },
  { id: 5, title: 'Summer Championship', date: 'July 15', time: '9:00 AM', location: 'All Courts', type: 'tournament', description: 'Annual summer championship. Divisions for all skill levels. Prizes for top finishers.' },
  { id: 6, title: 'Social Mixer', date: 'Last Friday', time: '5:30 PM', location: 'Clubhouse', type: 'social', description: 'End-of-month social with tennis, food, and fun. Great way to meet fellow members.' },
];

const typeColors = {
  tournament: 'bg-red-100 text-red-700',
  social: 'bg-blue-100 text-blue-700',
  clinic: 'bg-purple-100 text-purple-700',
  match: 'bg-green-100 text-green-700',
};

const Events = () => {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? events : events.filter(e => e.type === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-green-800 mb-2">Upcoming Events & Tournaments 🎾</h1>
        <p className="text-gray-500">Stay active with our regular events and special tournaments</p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {['all', 'tournament', 'social', 'clinic', 'match'].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-full font-medium text-sm capitalize transition-colors ${
              filter === type ? 'bg-green-700 text-white' : 'bg-white border border-gray-300 text-gray-600 hover:border-green-500'
            }`}
          >
            {type === 'all' ? 'All Events' : type}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(event => (
          <div key={event.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-r from-green-700 to-green-600 p-4">
              <span className={`text-xs font-semibold px-2 py-1 rounded-full capitalize ${typeColors[event.type]}`}>
                {event.type}
              </span>
              <h3 className="text-white font-bold text-lg mt-2">{event.title}</h3>
            </div>
            <div className="p-4">
              <div className="space-y-1 text-sm text-gray-600 mb-3">
                <p>📅 {event.date}</p>
                <p>🕐 {event.time}</p>
                <p>📍 {event.location}</p>
              </div>
              <p className="text-gray-700 text-sm mb-4">{event.description}</p>
              <button className="w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-600 transition-colors font-medium text-sm">
                Register
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
