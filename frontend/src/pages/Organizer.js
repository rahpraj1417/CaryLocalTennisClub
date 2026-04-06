import React, { useState, useEffect, useRef } from 'react';
import Papa from 'papaparse';

const ORGANIZER_PASSWORD = 'organizer123';
const TABS = ['Players', 'Availability', 'Form Groups', 'Messaging'];

const templateMessages = [
  { label: 'Group Scheduled', text: 'Your tennis group is scheduled for [date] at [time]. Court: [court]. See you there! 🎾' },
  { label: 'Reminder', text: "Reminder: Tennis tomorrow at [time] at [court]. Don't forget your racket! 🎾" },
  { label: 'Cancellation', text: 'Unfortunately, the tennis session on [date] has been cancelled. We\'ll reschedule soon.' },
  { label: 'Welcome', text: 'Welcome to Cary Local Tennis Club! We\'re excited to have you. See you on the courts! 🎾' },
];

const generateId = () => Date.now() + Math.random().toString(36).slice(2);

// --- Players Tab ---
const PlayersTab = ({ players, setPlayers }) => {
  const [search, setSearch] = useState('');
  const [importSummary, setImportSummary] = useState(null);
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        let imported = 0, duplicates = 0;
        const updated = [...players];
        result.data.forEach(row => {
          const name = row.name || row.Name || row.NAME || Object.values(row)[0] || '';
          const rawPhone = row.phone || row.Phone || row.PHONE || row.mobile || row.Mobile || Object.values(row)[1] || '';
          const phone = rawPhone.replace(/[\s\-().]/g, '');
          if (!name.trim() || !phone) return;
          if (updated.find(p => p.phone === phone)) { duplicates++; return; }
          updated.push({ id: generateId(), name: name.trim(), phone, email: row.email || '', dateAdded: new Date().toISOString() });
          imported++;
        });
        setPlayers(updated);
        localStorage.setItem('players', JSON.stringify(updated));
        setImportSummary({ imported, duplicates });
      }
    });
  };

  const deletePlayer = (id) => {
    const updated = players.filter(p => p.id !== id);
    setPlayers(updated);
    localStorage.setItem('players', JSON.stringify(updated));
  };

  const filtered = players.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search)
  );

  return (
    <div>
      {/* CSV Upload */}
      <div
        className="border-2 border-dashed border-green-400 rounded-xl p-8 text-center mb-6 cursor-pointer hover:bg-green-50"
        onClick={() => fileRef.current.click()}
        onDragOver={e => { e.preventDefault(); }}
        onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
      >
        <div className="text-4xl mb-2">📂</div>
        <p className="font-medium text-gray-700">Drag & drop CSV or <span className="text-green-700 underline">click to upload</span></p>
        <p className="text-xs text-gray-400 mt-1">CSV format: name, phone (optional: email)</p>
        <input ref={fileRef} type="file" accept=".csv" className="hidden" onChange={e => handleFile(e.target.files[0])} />
      </div>

      {importSummary && (
        <div className="bg-green-100 border border-green-300 rounded-lg p-3 mb-4 text-sm text-green-800">
          ✅ Imported {importSummary.imported} players. {importSummary.duplicates} duplicates skipped.
          <button onClick={() => setImportSummary(null)} className="ml-2 text-green-600 underline">Dismiss</button>
        </div>
      )}

      <div className="flex justify-between items-center mb-4">
        <input
          type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name or phone..."
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 w-64"
        />
        <span className="text-sm text-gray-500">{filtered.length} players</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-green-700 text-white">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Phone</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Added</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-6 text-gray-400">No players found. Upload a CSV to get started.</td></tr>
            ) : filtered.map(p => (
              <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-2 font-medium">{p.name}</td>
                <td className="px-4 py-2 text-gray-600">{p.phone}</td>
                <td className="px-4 py-2 text-gray-600">{p.email || '—'}</td>
                <td className="px-4 py-2 text-gray-400">{new Date(p.dateAdded).toLocaleDateString()}</td>
                <td className="px-4 py-2">
                  <button onClick={() => deletePlayer(p.id)} className="text-red-500 hover:text-red-700 text-xs font-medium">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- Availability Tab ---
const AvailabilityTab = () => {
  const [allAvailability, setAllAvailability] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    try { setAllAvailability(JSON.parse(localStorage.getItem('availability') || '{}')); } catch {}
  }, []);

  const today = new Date();
  const months = [
    { year: today.getFullYear(), month: today.getMonth() },
    {
      year: today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear(),
      month: (today.getMonth() + 1) % 12
    },
  ];

  const getAvailableForDate = (dateStr) => {
    return Object.entries(allAvailability)
      .filter(([, dates]) => dates[dateStr])
      .map(([name]) => name);
  };

  const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  const getFirstDay = (y, m) => new Date(y, m, 1).getDay();

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {months.map(({ year, month }) => {
          const daysInMonth = getDaysInMonth(year, month);
          const firstDay = getFirstDay(year, month);
          const monthName = new Date(year, month, 1).toLocaleString('default', { month: 'long' });
          const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

          return (
            <div key={`${year}-${month}`} className="bg-white rounded-xl border p-4">
              <h3 className="font-bold text-green-800 text-center mb-3">{monthName} {year}</h3>
              <div className="grid grid-cols-7 gap-1 mb-1">
                {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
                  <div key={d} className="text-center text-xs text-gray-400 py-1">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {cells.map((day, i) => {
                  if (!day) return <div key={i} />;
                  const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
                  const available = getAvailableForDate(dateStr);
                  const isSelected = selectedDate === dateStr;
                  return (
                    <button
                      key={i}
                      onClick={() => setSelectedDate(isSelected ? null : dateStr)}
                      className={`h-10 rounded text-xs flex flex-col items-center justify-center transition-colors ${
                        isSelected ? 'bg-green-700 text-white' :
                        available.length > 0 ? 'bg-green-100 text-green-800 hover:bg-green-200' :
                        'bg-gray-50 text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      <span className="font-medium">{day}</span>
                      {available.length > 0 && <span className="text-xs font-bold">{available.length}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {selectedDate && (
        <div className="bg-white rounded-xl border p-4">
          <h3 className="font-bold text-green-800 mb-3">Available on {selectedDate}</h3>
          {getAvailableForDate(selectedDate).length === 0 ? (
            <p className="text-gray-400 text-sm">No players available on this date.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {getAvailableForDate(selectedDate).map(name => (
                <span key={name} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">🎾 {name}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// --- Form Groups Tab ---
const FormGroupsTab = ({ players }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [time, setTime] = useState('9:00 AM');
  const [court, setCourt] = useState('Court 1');
  const [groups, setGroups] = useState([[], [], [], []]);
  const [savedGroups, setSavedGroups] = useState([]);
  const [allAvailability, setAllAvailability] = useState({});

  useEffect(() => {
    try {
      setAllAvailability(JSON.parse(localStorage.getItem('availability') || '{}'));
      setSavedGroups(JSON.parse(localStorage.getItem('groups') || '[]'));
    } catch {}
  }, []);

  const availablePlayers = selectedDate
    ? Object.entries(allAvailability)
        .filter(([, dates]) => dates[selectedDate])
        .map(([name]) => players.find(p => p.name === name) || { id: name, name, phone: '' })
    : [];

  const assignedIds = groups.flat().map(p => p.id);
  const unassigned = availablePlayers.filter(p => !assignedIds.includes(p.id));

  const assignToGroup = (player, groupIdx) => {
    if (groups[groupIdx].length >= 4) return;
    setGroups(prev => {
      const updated = prev.map((g, i) => i === groupIdx ? [...g, player] : g.filter(p => p.id !== player.id));
      return updated;
    });
  };

  const removeFromGroup = (playerId, groupIdx) => {
    setGroups(prev => prev.map((g, i) => i === groupIdx ? g.filter(p => p.id !== playerId) : g));
  };

  const saveGroups = () => {
    if (!selectedDate) return;
    const newGroups = groups
      .filter(g => g.length > 0)
      .map(g => ({ id: generateId(), date: selectedDate, players: g, time, court, createdAt: new Date().toISOString() }));
    const existingFiltered = savedGroups.filter(g => g.date !== selectedDate);
    const updated = [...existingFiltered, ...newGroups];
    setSavedGroups(updated);
    localStorage.setItem('groups', JSON.stringify(updated));
    alert(`Saved ${newGroups.length} group(s) for ${selectedDate}!`);
  };

  const clearGroups = () => setGroups([[], [], [], []]);

  return (
    <div>
      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Select Date</label>
          <input type="date" value={selectedDate} onChange={e => { setSelectedDate(e.target.value); clearGroups(); }}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
          <input type="text" value={time} onChange={e => setTime(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Court</label>
          <input type="text" value={court} onChange={e => setCourt(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {selectedDate && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Available players */}
          <div>
            <h3 className="font-bold text-green-800 mb-3">Available Players ({availablePlayers.length})</h3>
            {availablePlayers.length === 0 ? (
              <p className="text-gray-400 text-sm">No players available for this date. Make sure players have set their availability.</p>
            ) : (
              <div className="space-y-2">
                {unassigned.map(player => (
                  <div key={player.id} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                    <span className="text-sm font-medium">{player.name}</span>
                    <div className="flex gap-2">
                      {groups.map((g, i) => (
                        <button
                          key={i}
                          onClick={() => assignToGroup(player, i)}
                          disabled={g.length >= 4}
                          className={`text-xs px-2 py-1 rounded font-bold transition-colors ${
                            g.length >= 4 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-500'
                          }`}
                        >
                          {String.fromCharCode(65 + i)}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Groups */}
          <div>
            <h3 className="font-bold text-green-800 mb-3">Groups</h3>
            <div className="space-y-3">
              {groups.map((group, i) => (
                <div key={i} className="bg-green-50 rounded-xl p-3 border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-green-800">Group {String.fromCharCode(65 + i)}</span>
                    <span className="text-xs text-gray-500">{group.length}/4 players</span>
                  </div>
                  {group.length === 0 ? (
                    <p className="text-gray-400 text-xs">No players assigned</p>
                  ) : group.map(player => (
                    <div key={player.id} className="flex items-center justify-between text-sm py-1">
                      <span>🎾 {player.name}</span>
                      <button onClick={() => removeFromGroup(player.id, i)} className="text-red-400 hover:text-red-600 text-xs">×</button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={saveGroups} className="flex-1 bg-green-700 text-white py-2 rounded-lg font-bold hover:bg-green-600 text-sm">Save Groups</button>
              <button onClick={clearGroups} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg font-bold hover:bg-gray-300 text-sm">Clear</button>
            </div>
          </div>
        </div>
      )}

      {!selectedDate && (
        <div className="text-center py-12 text-gray-400">
          <div className="text-4xl mb-2">📅</div>
          <p>Select a date to form groups</p>
        </div>
      )}
    </div>
  );
};

// --- Messaging Tab ---
const MessagingTab = ({ players }) => {
  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState([]);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    try { setHistory(JSON.parse(localStorage.getItem('messages') || '[]')); } catch {}
  }, []);

  const togglePlayer = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const applyTemplate = (text) => setMessage(text);

  const sendMessages = () => {
    if (!message.trim() || selected.length === 0) return;
    setSending(true);
    const newMessages = selected.map(id => {
      const player = players.find(p => p.id === id);
      return {
        id: generateId(),
        to: player.phone,
        playerName: player.name,
        message,
        status: 'simulated',
        timestamp: new Date().toISOString()
      };
    });
    const updated = [...history, ...newMessages];
    setHistory(updated);
    localStorage.setItem('messages', JSON.stringify(updated));
    setSending(false);
    setSelected([]);
    setMessage('');
    alert(`Message sent to ${newMessages.length} player(s)! (Simulation mode)`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Compose */}
      <div>
        <h3 className="font-bold text-green-800 mb-4">Compose Message</h3>

        {/* Templates */}
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Quick Templates:</p>
          <div className="flex flex-wrap gap-2">
            {templateMessages.map(t => (
              <button key={t.label} onClick={() => applyTemplate(t.text)}
                className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full hover:bg-green-200 font-medium">
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <textarea
          rows={4} value={message} onChange={e => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 mb-4"
        />

        {/* Player selection */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium text-gray-700">Select Recipients ({selected.length} selected)</p>
            <button onClick={() => setSelected(players.map(p => p.id))} className="text-xs text-green-700 underline">Select All</button>
          </div>
          <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-lg">
            {players.length === 0 ? (
              <p className="text-center py-4 text-gray-400 text-sm">No players. Add players in the Players tab.</p>
            ) : players.map(player => (
              <label key={player.id} className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0">
                <input type="checkbox" checked={selected.includes(player.id)} onChange={() => togglePlayer(player.id)} className="accent-green-600" />
                <span className="text-sm">{player.name}</span>
                <span className="text-xs text-gray-400">{player.phone}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={sendMessages}
          disabled={!message.trim() || selected.length === 0 || sending}
          className="w-full bg-green-700 text-white py-2 rounded-lg font-bold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {sending ? 'Sending...' : `Send SMS to ${selected.length} player(s)`}
        </button>
        <p className="text-xs text-gray-400 mt-1 text-center">Running in simulation mode. Configure Twilio for real SMS.</p>
      </div>

      {/* History */}
      <div>
        <h3 className="font-bold text-green-800 mb-4">Message History ({history.length})</h3>
        <div className="max-h-96 overflow-y-auto space-y-2">
          {history.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-8">No messages sent yet.</p>
          ) : [...history].reverse().map(msg => (
            <div key={msg.id} className="bg-white border border-gray-200 rounded-lg p-3 text-sm">
              <div className="flex justify-between items-start mb-1">
                <span className="font-medium text-gray-800">{msg.playerName}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  msg.status === 'sent' ? 'bg-green-100 text-green-700' :
                  msg.status === 'simulated' ? 'bg-blue-100 text-blue-700' :
                  'bg-red-100 text-red-700'
                }`}>{msg.status}</span>
              </div>
              <p className="text-gray-600 text-xs mb-1">{msg.message}</p>
              <p className="text-gray-400 text-xs">{new Date(msg.timestamp).toLocaleString()}</p>
            </div>
          ))}
        </div>
        {history.length > 0 && (
          <button onClick={() => { setHistory([]); localStorage.removeItem('messages'); }}
            className="mt-3 text-xs text-red-500 underline">Clear history</button>
        )}
      </div>
    </div>
  );
};

// --- Main Organizer Page ---
const Organizer = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    try { setPlayers(JSON.parse(localStorage.getItem('players') || '[]')); } catch {}
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ORGANIZER_PASSWORD) {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Incorrect password. Try: organizer123');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="text-5xl mb-4">🔐</div>
          <h1 className="text-2xl font-bold text-green-800 mb-2">Organizer Dashboard</h1>
          <p className="text-gray-500 text-sm mb-6">Enter your password to access the organizer tools</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password" value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 ${error ? 'border-red-400' : 'border-gray-300'}`}
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button type="submit" className="w-full bg-green-700 text-white py-2 rounded-lg font-bold hover:bg-green-600">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-800">Organizer Dashboard 🎾</h1>
        <button onClick={() => setIsLoggedIn(false)} className="text-sm text-gray-500 hover:text-red-500 border border-gray-300 px-3 py-1 rounded-lg">Logout</button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 mb-6 bg-gray-100 p-1 rounded-xl">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
              activeTab === i ? 'bg-green-700 text-white shadow' : 'text-gray-600 hover:bg-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        {activeTab === 0 && <PlayersTab players={players} setPlayers={setPlayers} />}
        {activeTab === 1 && <AvailabilityTab players={players} />}
        {activeTab === 2 && <FormGroupsTab players={players} />}
        {activeTab === 3 && <MessagingTab players={players} />}
      </div>
    </div>
  );
};

export default Organizer;
