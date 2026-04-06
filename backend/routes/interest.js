const express = require('express');
const router = express.Router();

let submissions = [];
let nextId = 1;

router.get('/', (req, res) => res.json(submissions));

router.post('/', (req, res) => {
  const { fullName, email, phone, skillLevel, heardAbout, notes } = req.body;
  if (!fullName || !email) return res.status(400).json({ error: 'Full name and email required' });
  const submission = {
    id: nextId++,
    fullName,
    email,
    phone: phone || '',
    skillLevel: skillLevel || 'Beginner',
    heardAbout: heardAbout || '',
    notes: notes || '',
    submittedAt: new Date().toISOString()
  };
  submissions.push(submission);
  res.status(201).json(submission);
});

module.exports = router;
