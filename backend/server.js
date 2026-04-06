const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/players', require('./routes/players'));
app.use('/api/availability', require('./routes/availability'));
app.use('/api/groups', require('./routes/groups'));
app.use('/api/messages', require('./routes/messages'));
app.use('/api/interest', require('./routes/interest'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'Tennis Club API is running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
