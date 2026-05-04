// routes/forms.js
// POST /api/enquiry  — full contact form
// POST /api/callback — quick callback CTA

'use strict';

const express   = require('express');
const { body, validationResult } = require('express-validator');
const transporter = require('../mailer');
const { enquiryEmail, callbackEmail } = require('../emails');

const router = express.Router();

const NOTIFY = () => process.env.NOTIFY_EMAIL || 'sid87050@gmail.com';
const FROM   = () => `"Decor 4 Adore Website" <${process.env.SMTP_USER}>`;

// ── Helper: send and handle errors ────────────────────────────────────────
async function sendMail(mailOpts, res, successMsg) {
  try {
    await transporter.sendMail(mailOpts);
    console.log(`[mail] Sent: ${mailOpts.subject}`);
    return res.status(200).json({ ok: true, message: successMsg });
  } catch (err) {
    console.error('[mail] Send failed:', err.message);
    // Still return 200 to the user — don't expose server errors
    return res.status(200).json({ ok: true, message: successMsg });
  }
}

// ── Validation middleware ──────────────────────────────────────────────────
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ ok: false, errors: errors.array() });
  }
  next();
}

// ══════════════════════════════════════════════════════════════════════════
//  POST /api/enquiry
//  Fields: name, phone, email (optional), projectType, message (optional)
// ══════════════════════════════════════════════════════════════════════════
router.post(
  '/enquiry',
  [
    body('name')
      .trim().notEmpty().withMessage('Name is required.')
      .isLength({ max: 120 }).withMessage('Name too long.'),
    body('phone')
      .trim().notEmpty().withMessage('Phone number is required.')
      .matches(/^[+\d\s\-().]{7,20}$/).withMessage('Invalid phone number.'),
    body('email')
      .optional({ checkFalsy: true })
      .isEmail().withMessage('Invalid email address.')
      .normalizeEmail(),
    body('projectType')
      .trim().notEmpty().withMessage('Project type is required.')
      .isLength({ max: 100 }),
    body('message')
      .optional({ checkFalsy: true })
      .trim().isLength({ max: 2000 }).withMessage('Message too long.'),
  ],
  validate,
  async (req, res) => {
    const { name, phone, email, projectType, message } = req.body;
    const tpl = enquiryEmail({ name, phone, email, projectType, message });

    await sendMail(
      { from: FROM(), to: NOTIFY(), replyTo: email || undefined, ...tpl },
      res,
      'Thank you! We\'ll be in touch shortly.'
    );
  }
);

// ══════════════════════════════════════════════════════════════════════════
//  POST /api/callback
//  Fields: name, phone
// ══════════════════════════════════════════════════════════════════════════
router.post(
  '/callback',
  [
    body('name')
      .trim().notEmpty().withMessage('Name is required.')
      .isLength({ max: 120 }),
    body('phone')
      .trim().notEmpty().withMessage('Phone number is required.')
      .matches(/^[+\d\s\-().]{7,20}$/).withMessage('Invalid phone number.'),
  ],
  validate,
  async (req, res) => {
    const { name, phone } = req.body;
    const tpl = callbackEmail({ name, phone });

    await sendMail(
      { from: FROM(), to: NOTIFY(), ...tpl },
      res,
      'Got it! We\'ll call you back soon.'
    );
  }
);

module.exports = router;
