const express = require('express');
const router = express.Router();
const multer = require('multer');
const Papa = require('papaparse');
const upload = multer({ storage: multer.memoryStorage() });

let players = [];
let nextId = 1;

router.get('/', (req, res) => {
  res.json(players);
});

router.post('/', (req, res) => {
  const { name, phone, email } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'Name and phone required' });
  const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '');
  if (players.find(p => p.phone === cleanPhone)) {
    return res.status(409).json({ error: 'Player with this phone already exists' });
  }
  const player = { id: nextId++, name, phone: cleanPhone, email: email || '', dateAdded: new Date().toISOString() };
  players.push(player);
  res.status(201).json(player);
});

router.post('/import', upload.single('csv'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const csvText = req.file.buffer.toString('utf8');
  const result = Papa.parse(csvText, { header: true, skipEmptyLines: true });
  let imported = 0, duplicates = 0;
  result.data.forEach(row => {
    const name = row.name || row.Name || row.NAME || Object.values(row)[0];
    const rawPhone = row.phone || row.Phone || row.PHONE || row.mobile || row.Mobile || Object.values(row)[1] || '';
    const phone = rawPhone.replace(/[\s\-\(\)\.]/g, '');
    if (!name || !phone) return;
    if (players.find(p => p.phone === phone)) { duplicates++; return; }
    players.push({ id: nextId++, name, phone, email: row.email || '', dateAdded: new Date().toISOString() });
    imported++;
  });
  res.json({ imported, duplicates, total: players.length });
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const idx = players.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Player not found' });
  players.splice(idx, 1);
  res.json({ success: true });
});

module.exports = router;
