import React, { useState, useEffect, useCallback } from 'react';

const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();
const formatDate = (year, month, day) => `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

const MonthCalendar = ({ year, month, myDates, allAvailability, onToggle, playerName }) => {
  const today = new Date();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const monthName = new Date(year, month, 1).toLocaleString('default', { month: 'long' });

  const countAvailable = (dateStr) => {
    return Object.values(allAvailability).filter(p => p[dateStr]).length;
  };

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <h3 className="text-center font-bold text-green-800 text-lg mb-4">{monthName} {year}</h3>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
          <div key={d} className="text-center text-xs font-semibold text-gray-500 py-1">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          const dateStr = formatDate(year, month, day);
          const isPast = new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
          const isWeekend = (i % 7 === 0 || i % 7 === 6);
          const isMyDate = myDates.includes(dateStr);
          const count = countAvailable(dateStr);

          return (
            <button
              key={i}
              disabled={isPast || !playerName}
              onClick={() => onToggle(dateStr)}
              className={`relative p-1 rounded-lg text-xs font-medium transition-all h-12 flex flex-col items-center justify-center
                ${isPast ? 'bg-gray-100 text-gray-300 cursor-not-allowed' : ''}
                ${!isPast && isMyDate ? 'bg-green-600 text-white' : ''}
                ${!isPast && !isMyDate && isWeekend ? 'bg-yellow-50 text-gray-700 hover:bg-yellow-100' : ''}
                ${!isPast && !isMyDate && !isWeekend ? 'bg-gray-50 text-gray-700 hover:bg-green-50' : ''}
                ${!playerName && !isPast ? 'cursor-not-allowed opacity-60' : ''}
              `}
            >
              <span>{day}</span>
              {count > 0 && !isPast && (
                <span className={`text-xs font-bold ${isMyDate ? 'text-green-100' : 'text-green-600'}`}>{count}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const Availability = () => {
  const today = new Date();
  const [playerName, setPlayerName] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [allAvailability, setAllAvailability] = useState({});

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('availability') || '{}');
      setAllAvailability(stored);
    } catch {}
  }, []);

  const myDates = playerName ? Object.keys(allAvailability[playerName] || {}).filter(d => allAvailability[playerName][d]) : [];

  const handleToggle = useCallback((dateStr) => {
    if (!playerName) return;
    setAllAvailability(prev => {
      const updated = { ...prev };
      if (!updated[playerName]) updated[playerName] = {};
      updated[playerName] = { ...updated[playerName], [dateStr]: !updated[playerName][dateStr] };
      localStorage.setItem('availability', JSON.stringify(updated));
      return updated;
    });
  }, [playerName]);

  const handleSetName = () => {
    if (nameInput.trim()) setPlayerName(nameInput.trim());
  };

  const months = [
    { year: today.getFullYear(), month: today.getMonth() },
    { year: today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear(), month: (today.getMonth() + 1) % 12 },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-green-800 mb-2">Player Availability 🎾</h1>
        <p className="text-gray-500">Mark the days you're available to play</p>
      </div>

      {/* Name input */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="font-bold text-green-800 mb-3">Enter Your Name</h2>
        <div className="flex gap-3">
          <input
            type="text"
            value={nameInput}
            onChange={e => setNameInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSetName()}
            placeholder="Your full name"
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button onClick={handleSetName} className="bg-green-700 text-white px-5 py-2 rounded-lg font-medium hover:bg-green-600">
            Set
          </button>
        </div>
        {playerName && <p className="mt-2 text-green-700 font-medium">Tracking availability for: <strong>{playerName}</strong></p>}
        {!playerName && <p className="mt-2 text-gray-400 text-sm">Set your name to start marking availability</p>}
      </div>

      {/* Calendars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {months.map(({ year, month }) => (
          <MonthCalendar
            key={`${year}-${month}`}
            year={year}
            month={month}
            myDates={myDates}
            allAvailability={allAvailability}
            onToggle={handleToggle}
            playerName={playerName}
          />
        ))}
      </div>

      {/* My selected dates */}
      {playerName && myDates.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="font-bold text-green-800 mb-4">My Available Dates ({myDates.length})</h2>
          <div className="flex flex-wrap gap-2">
            {myDates.sort().map(date => (
              <div key={date} className="flex items-center gap-2 bg-green-100 text-green-800 rounded-full px-3 py-1 text-sm">
                <span>{date}</span>
                <button onClick={() => handleToggle(date)} className="text-green-600 hover:text-red-500 font-bold">×</button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-gray-600">
        <strong>Legend:</strong>
        <span className="inline-block mx-2 px-2 py-0.5 bg-green-600 text-white rounded text-xs">Green = Available</span>
        <span className="inline-block mx-2 px-2 py-0.5 bg-yellow-50 border border-yellow-300 rounded text-xs">Yellow bg = Weekend</span>
        <span className="ml-1">Number = count of available players</span>
      </div>
    </div>
  );
};

export default Availability;
