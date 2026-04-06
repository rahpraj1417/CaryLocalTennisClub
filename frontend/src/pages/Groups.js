import React, { useState, useEffect } from 'react';

const getWeekDates = (startDate) => {
  const dates = [];
  const start = new Date(startDate);
  start.setDate(start.getDate() - start.getDay());
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    dates.push(d);
  }
  return dates;
};

const formatDateKey = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const groupLabels = ['A', 'B', 'C', 'D', 'E', 'F'];

const Groups = () => {
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() - today.getDay());
    return today;
  });
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('groups') || '[]');
      setGroups(stored);
    } catch {}
  }, []);

  const weekDates = getWeekDates(currentWeekStart);

  const prevWeek = () => {
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() - 7);
    setCurrentWeekStart(d);
  };
  const nextWeek = () => {
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() + 7);
    setCurrentWeekStart(d);
  };

  const getGroupsForDate = (dateStr) => groups.filter(g => g.date === dateStr);

  const formatName = (fullName) => {
    const parts = fullName.trim().split(' ');
    if (parts.length === 1) return fullName;
    return `${parts[0]} ${parts[parts.length - 1][0]}.`;
  };

  const weekLabel = `${weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${weekDates[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-green-800 mb-2">Play Groups 🎾</h1>
        <p className="text-gray-500">View scheduled play groups for the week</p>
      </div>

      {/* Week navigation */}
      <div className="flex items-center justify-between mb-6 bg-white rounded-xl shadow p-4">
        <button onClick={prevWeek} className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-600 font-medium">← Prev</button>
        <span className="font-bold text-green-800">{weekLabel}</span>
        <button onClick={nextWeek} className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-600 font-medium">Next →</button>
      </div>

      {/* Days */}
      <div className="space-y-3">
        {weekDates.map((date) => {
          const dateStr = formatDateKey(date);
          const dayGroups = getGroupsForDate(dateStr);
          const isToday = formatDateKey(new Date()) === dateStr;
          const isWeekend = date.getDay() === 0 || date.getDay() === 6;

          return (
            <div
              key={dateStr}
              className={`bg-white rounded-xl shadow p-4 border-l-4 ${isToday ? 'border-yellow-400' : isWeekend ? 'border-green-400' : 'border-gray-200'}`}
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="font-bold text-gray-800">{dayNames[date.getDay()]}</span>
                  <span className="ml-2 text-gray-500 text-sm">{date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  {isToday && <span className="ml-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-full">Today</span>}
                </div>
                <span className="text-sm text-gray-400">{dayGroups.length} group{dayGroups.length !== 1 ? 's' : ''}</span>
              </div>

              {dayGroups.length === 0 ? (
                <p className="text-gray-400 text-sm italic">No group scheduled</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {dayGroups.map((group, idx) => (
                    <div key={group.id} className="bg-green-50 rounded-lg p-3 border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-green-700 text-white text-xs font-bold px-2 py-1 rounded">Group {groupLabels[idx] || idx + 1}</span>
                        <span className="text-xs text-gray-500">{group.time} · {group.court}</span>
                      </div>
                      <div className="space-y-1">
                        {(group.players || []).map((player, pi) => (
                          <div key={pi} className="text-sm text-gray-700 flex items-center gap-1">
                            <span className="text-green-600">🎾</span>
                            {typeof player === 'string' ? formatName(player) : formatName(player.name || '')}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Groups;
