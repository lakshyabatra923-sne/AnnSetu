const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const listingRoutes = require('./routes/listings');
const kitchenRoutes = require('./routes/kitchen');
const ngoRoutes = require('./routes/ngo');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/kitchen', kitchenRoutes);
app.use('/api/ngo', ngoRoutes);

app.use(errorHandler);

module.exports = app;
