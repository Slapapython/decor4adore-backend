// mailer.js
// Configures and exports the Nodemailer transporter

'use strict';

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, // STARTTLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify connection once on startup (logs warning, doesn't crash)
transporter.verify((err) => {
  if (err) {
    console.warn('[mailer] SMTP connection failed:', err.message);
    console.warn('[mailer] Emails will NOT be sent until SMTP is configured correctly.');
  } else {
    console.log('[mailer] SMTP ready — emails will be sent to', process.env.NOTIFY_EMAIL);
  }
});

module.exports = transporter;
