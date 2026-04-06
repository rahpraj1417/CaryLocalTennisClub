const express = require('express');
const router = express.Router();

let availability = Object.create(null);

const isSafeKey = (key) =>
  typeof key === 'string' && key !== '__proto__' && key !== 'constructor' && key !== 'prototype';

router.get('/', (req, res) => res.json(availability));

router.get('/:playerName', (req, res) => {
  const { playerName } = req.params;
  if (!isSafeKey(playerName)) return res.status(400).json({ error: 'Invalid player name' });
  const data = availability[playerName] || {};
  res.json(data);
});

router.post('/:playerName', (req, res) => {
  const { playerName } = req.params;
  const { date, available } = req.body;
  if (!isSafeKey(playerName)) return res.status(400).json({ error: 'Invalid player name' });
  if (!isSafeKey(date)) return res.status(400).json({ error: 'Invalid date' });
  if (!availability[playerName]) availability[playerName] = Object.create(null);
  availability[playerName][date] = available;
  res.json({ success: true });
});

router.delete('/:playerName/:date', (req, res) => {
  const { playerName, date } = req.params;
  if (!isSafeKey(playerName) || !isSafeKey(date)) return res.status(400).json({ error: 'Invalid parameters' });
  if (availability[playerName]) delete availability[playerName][date];
  res.json({ success: true });
});

module.exports = router;
