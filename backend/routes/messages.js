const express = require('express');
const router = express.Router();

let messages = [];
let nextId = 1;

router.get('/', (req, res) => res.json(messages));

router.post('/send', async (req, res) => {
  const { to, message, playerName } = req.body;
  if (!to || !message) return res.status(400).json({ error: 'Recipient and message required' });

  const record = {
    id: nextId++,
    to,
    playerName: playerName || to,
    message,
    status: 'pending',
    timestamp: new Date().toISOString()
  };

  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
    try {
      const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
      await twilio.messages.create({ body: message, from: process.env.TWILIO_PHONE_NUMBER, to });
      record.status = 'sent';
    } catch (err) {
      record.status = 'failed';
      record.error = err.message;
    }
  } else {
    console.log(`[SIMULATION] SMS to ${to}: ${message}`);
    record.status = 'simulated';
  }

  messages.push(record);
  res.json(record);
});

router.post('/bulk', async (req, res) => {
  const { recipients, message } = req.body;
  if (!recipients || !message) return res.status(400).json({ error: 'Recipients and message required' });
  const results = [];
  for (const r of recipients) {
    const record = {
      id: nextId++,
      to: r.phone,
      playerName: r.name,
      message,
      status: 'simulated',
      timestamp: new Date().toISOString()
    };
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      try {
        const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
        await twilio.messages.create({ body: message, from: process.env.TWILIO_PHONE_NUMBER, to: r.phone });
        record.status = 'sent';
      } catch (err) {
        record.status = 'failed';
        record.error = err.message;
      }
    } else {
      console.log(`[SIMULATION] SMS to ${r.phone} (${r.name}): ${message}`);
    }
    messages.push(record);
    results.push(record);
  }
  res.json(results);
});

module.exports = router;
