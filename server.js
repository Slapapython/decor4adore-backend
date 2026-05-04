'use strict';

require('dotenv').config();

const express   = require('express');
const helmet    = require('helmet');
const cors      = require('cors');
const rateLimit = require('express-rate-limit');

const formRoutes = require('./routes/forms');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.options('*', cors());
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));

const limiter = rateLimit({
  windowMs : 15 * 60 * 1000,
  max      : 10,
  standardHeaders: true,
  legacyHeaders  : false,
  message: { ok: false, message: 'Too many requests. Please try again later.' },
});
app.use('/api', limiter);
app.use('/api', formRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Decor 4 Adore Backend' });
});

app.use((_req, res) => {
  res.status(404).json({ ok: false, message: 'Not found.' });
});

app.use((err, _req, res, _next) => {
  console.error('[server] Unhandled error:', err.message);
  res.status(500).json({ ok: false, message: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Notify to: ${process.env.NOTIFY_EMAIL}`);
});