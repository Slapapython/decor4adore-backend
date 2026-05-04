// server.js
// Decor 4 Adore — Email notification backend

'use strict';

require('dotenv').config();

const express   = require('express');
const helmet    = require('helmet');
const cors      = require('cors');
const rateLimit = require('express-rate-limit');

const formRoutes = require('./routes/forms');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Security headers ───────────────────────────────────────────────────────
app.use(helmet());

// ── CORS ───────────────────────────────────────────────────────────────────
const allowedOrigins = (process.env.ALLOWED_ORIGIN || '')
  .split(',')
  .map(o => o.trim())
  .filter(Boolean);

// In development, allow all origins
const corsOptions = {
  origin: process.env.NODE_ENV === 'production'
    ? (origin, cb) => {
        // Allow requests with no origin (e.g. same-server HTML file)
        if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
        cb(new Error(`CORS: origin ${origin} not allowed`));
      }
    : '*',
  methods: ['POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
};
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

// ── Body parser ────────────────────────────────────────────────────────────
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));

// ── Rate limiter (per IP, across all /api routes) ──────────────────────────
const limiter = rateLimit({
  windowMs : 15 * 60 * 1000, // 15 minutes
  max      : 10,              // max 10 submissions per IP
  standardHeaders: true,
  legacyHeaders  : false,
  message: { ok: false, message: 'Too many requests. Please try again later.' },
});
app.use('/api', limiter);

// ── Routes ─────────────────────────────────────────────────────────────────
app.use('/api', formRoutes);

// ── Health check ───────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({
    status : 'ok',
    service: 'Decor 4 Adore Backend',
    time   : new Date().toISOString(),
  });
});

// ── 404 ────────────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ ok: false, message: 'Not found.' });
});

// ── Global error handler ───────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('[server] Unhandled error:', err.message);
  res.status(500).json({ ok: false, message: 'Internal server error.' });
});

// ── Start ──────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════════╗
  ║       Decor 4 Adore — Backend Server         ║
  ╠══════════════════════════════════════════════╣
  ║  Running on  : http://localhost:${PORT}          ║
  ║  Environment : ${(process.env.NODE_ENV || 'development').padEnd(28)}║
  ║  Notify to   : ${(process.env.NOTIFY_EMAIL || 'sid87050@gmail.com').padEnd(28)}║
  ╚══════════════════════════════════════════════╝
  `);
});
