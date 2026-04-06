const express = require('express');
const router = express.Router();

let availability = {};

router.get('/', (req, res) => res.json(availability));

router.get('/:playerName', (req, res) => {
  const data = availability[req.params.playerName] || {};
  res.json(data);
});

router.post('/:playerName', (req, res) => {
  const { playerName } = req.params;
  const { date, available } = req.body;
  if (!availability[playerName]) availability[playerName] = {};
  availability[playerName][date] = available;
  res.json({ success: true });
});

router.delete('/:playerName/:date', (req, res) => {
  const { playerName, date } = req.params;
  if (availability[playerName]) delete availability[playerName][date];
  res.json({ success: true });
});

module.exports = router;
