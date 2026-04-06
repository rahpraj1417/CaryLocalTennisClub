import React, { useState } from 'react';

const photos = [
  { id: 1, category: 'courts', title: 'Main Courts', emoji: '🎾', gradient: 'from-green-700 to-green-500' },
  { id: 2, category: 'events', title: 'Summer Tournament', emoji: '🏆', gradient: 'from-yellow-600 to-yellow-400' },
  { id: 3, category: 'players', title: 'Morning Practice', emoji: '🎾', gradient: 'from-blue-700 to-blue-500' },
  { id: 4, category: 'courts', title: 'Court 3 & 4', emoji: '🏟️', gradient: 'from-teal-700 to-teal-500' },
  { id: 5, category: 'tournaments', title: 'Championship Match', emoji: '🏅', gradient: 'from-red-700 to-red-500' },
  { id: 6, category: 'events', title: 'Club Social Mixer', emoji: '🎉', gradient: 'from-purple-700 to-purple-500' },
  { id: 7, category: 'players', title: 'Doubles Team', emoji: '👥', gradient: 'from-orange-700 to-orange-500' },
  { id: 8, category: 'courts', title: 'Night Lights', emoji: '💡', gradient: 'from-indigo-700 to-indigo-500' },
  { id: 9, category: 'tournaments', title: 'Trophy Ceremony', emoji: '🥇', gradient: 'from-yellow-700 to-yellow-500' },
  { id: 10, category: 'players', title: 'Skills Clinic', emoji: '👨‍🏫', gradient: 'from-green-600 to-emerald-400' },
  { id: 11, category: 'events', title: 'Kids Day', emoji: '👦', gradient: 'from-pink-600 to-pink-400' },
  { id: 12, category: 'courts', title: 'Center Court', emoji: '🎾', gradient: 'from-cyan-700 to-cyan-500' },
];

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'all' ? photos : photos.filter(p => p.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-green-800 mb-2">Photo Gallery 🎾</h1>
        <p className="text-gray-500">Moments from our courts and events</p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {['all', 'courts', 'events', 'players', 'tournaments'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full font-medium text-sm capitalize transition-colors ${
              filter === cat ? 'bg-green-700 text-white' : 'bg-white border border-gray-300 text-gray-600 hover:border-green-500'
            }`}
          >
            {cat === 'all' ? 'All Photos' : cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(photo => (
          <div
            key={photo.id}
            onClick={() => setSelected(photo)}
            className="cursor-pointer rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:scale-105"
          >
            <div className={`bg-gradient-to-br ${photo.gradient} h-48 flex flex-col items-center justify-center text-white`}>
              <span className="text-6xl mb-2">{photo.emoji}</span>
              <span className="font-bold text-lg">{photo.title}</span>
              <span className="text-sm opacity-75 capitalize">{photo.category}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className={`bg-gradient-to-br ${selected.gradient} rounded-2xl p-12 flex flex-col items-center text-white max-w-md w-full shadow-2xl`}
            onClick={e => e.stopPropagation()}
          >
            <span className="text-8xl mb-4">{selected.emoji}</span>
            <h3 className="text-2xl font-bold mb-1">{selected.title}</h3>
            <p className="capitalize opacity-75 mb-6">{selected.category}</p>
            <button
              onClick={() => setSelected(null)}
              className="bg-white text-gray-800 px-6 py-2 rounded-full font-bold hover:bg-gray-100"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
