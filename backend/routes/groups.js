const express = require('express');
const router = express.Router();

let groups = [];
let nextId = 1;

router.get('/', (req, res) => res.json(groups));

router.get('/:date', (req, res) => {
  const dayGroups = groups.filter(g => g.date === req.params.date);
  res.json(dayGroups);
});

router.post('/', (req, res) => {
  const { date, players, time, court } = req.body;
  if (!date || !players) return res.status(400).json({ error: 'Date and players required' });
  const group = { id: nextId++, date, players, time: time || '9:00 AM', court: court || 'Court 1', createdAt: new Date().toISOString() };
  groups.push(group);
  res.status(201).json(group);
});

router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const idx = groups.findIndex(g => g.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Group not found' });
  groups[idx] = { ...groups[idx], ...req.body };
  res.json(groups[idx]);
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const idx = groups.findIndex(g => g.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Group not found' });
  groups.splice(idx, 1);
  res.json({ success: true });
});

module.exports = router;
