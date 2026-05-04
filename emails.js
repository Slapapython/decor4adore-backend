// emails.js
// Beautiful HTML email templates for Decor 4 Adore notifications

'use strict';

const GOLD   = '#C9A84C';
const DARK   = '#1A1614';
const CREAM  = '#F2EDE4';
const MUTED  = '#7a6e66';

// Shared wrapper
function wrap(title, bodyHtml) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>${title}</title>
</head>
<body style="margin:0;padding:0;background:${CREAM};font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM};padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Header -->
        <tr>
          <td style="background:${DARK};padding:28px 36px;border-radius:4px 4px 0 0;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td>
                  <span style="font-family:Georgia,serif;font-size:22px;font-weight:600;color:${GOLD};letter-spacing:0.04em;">
                    Decor <span style="font-style:italic;color:#fff;font-weight:300;">4</span> Adore
                  </span>
                </td>
                <td align="right">
                  <span style="font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.4);">
                    Interior Design Studio · Patna
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Gold line -->
        <tr><td style="height:3px;background:${GOLD};"></td></tr>

        <!-- Body -->
        <tr>
          <td style="background:#fff;padding:36px 36px 28px;border-radius:0 0 4px 4px;">
            ${bodyHtml}
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:20px 36px;text-align:center;">
            <p style="margin:0;font-size:12px;color:${MUTED};">
              Decor 4 Adore · Fraser Road, Patna – 800001 · +91 75418 22342
            </p>
            <p style="margin:6px 0 0;font-size:11px;color:#b8ac9e;">
              This is an automated notification from your website.
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// ── Row helper ─────────────────────────────────────────────────────────────
function row(label, value) {
  if (!value || String(value).trim() === '') return '';
  return `
  <tr>
    <td style="padding:10px 14px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;
               color:${MUTED};white-space:nowrap;vertical-align:top;width:160px;">${label}</td>
    <td style="padding:10px 14px;font-size:15px;color:${DARK};border-left:2px solid ${CREAM};vertical-align:top;">
      ${String(value).replace(/\n/g, '<br/>')}
    </td>
  </tr>`;
}

// ── Badge ──────────────────────────────────────────────────────────────────
function badge(text) {
  return `<span style="display:inline-block;background:${GOLD};color:${DARK};
            font-size:11px;letter-spacing:0.14em;text-transform:uppercase;
            font-weight:600;padding:4px 12px;border-radius:2px;">${text}</span>`;
}

// ── Divider ────────────────────────────────────────────────────────────────
const divider = `<tr><td colspan="2" style="padding:0 14px;">
  <div style="height:1px;background:${CREAM};margin:6px 0;"></div>
</td></tr>`;

// ══════════════════════════════════════════════════════════════════════════
//  1. ENQUIRY (full contact form)
// ══════════════════════════════════════════════════════════════════════════
function enquiryEmail({ name, phone, email, projectType, message }) {
  const now = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'short',
  });

  const body = `
    <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:${GOLD};">
      New Enquiry
    </p>
    <h1 style="margin:0 0 4px;font-family:Georgia,serif;font-size:26px;font-weight:300;color:${DARK};">
      You have a new <em style="font-style:italic;color:${GOLD};">lead!</em>
    </h1>
    <p style="margin:0 0 28px;font-size:13px;color:${MUTED};">${now} (IST)</p>

    <table width="100%" cellpadding="0" cellspacing="0"
           style="background:${CREAM};border-radius:4px;border:1px solid #e8e0d4;">
      <tbody>
        ${row('Name',         name)}
        ${divider}
        ${row('Phone',        phone)}
        ${divider}
        ${row('Email',        email || '—')}
        ${divider}
        ${row('Project Type', projectType)}
        ${divider}
        ${row('Message',      message || '—')}
      </tbody>
    </table>

    <div style="margin-top:28px;padding:18px;background:#f9f6f1;border-left:3px solid ${GOLD};border-radius:2px;">
      <p style="margin:0;font-size:13px;color:${MUTED};line-height:1.7;">
        <strong style="color:${DARK};">Next step:</strong> Call or WhatsApp 
        <a href="tel:${phone}" style="color:${GOLD};text-decoration:none;">${phone}</a>
        to schedule a free consultation.
      </p>
    </div>`;

  return {
    subject: `🏠 New Enquiry — ${name} (${projectType})`,
    html: wrap('New Enquiry — Decor 4 Adore', body),
    text: `New enquiry from ${name}\nPhone: ${phone}\nEmail: ${email}\nProject: ${projectType}\nMessage: ${message}`,
  };
}

// ══════════════════════════════════════════════════════════════════════════
//  2. CALLBACK REQUEST (CTA strip form)
// ══════════════════════════════════════════════════════════════════════════
function callbackEmail({ name, phone }) {
  const now = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'short',
  });

  const body = `
    <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:${GOLD};">
      Callback Request
    </p>
    <h1 style="margin:0 0 4px;font-family:Georgia,serif;font-size:26px;font-weight:300;color:${DARK};">
      Someone wants a <em style="font-style:italic;color:${GOLD};">callback!</em>
    </h1>
    <p style="margin:0 0 28px;font-size:13px;color:${MUTED};">${now} (IST)</p>

    <table width="100%" cellpadding="0" cellspacing="0"
           style="background:${CREAM};border-radius:4px;border:1px solid #e8e0d4;">
      <tbody>
        ${row('Name',  name)}
        ${divider}
        ${row('Phone', phone)}
      </tbody>
    </table>

    <div style="margin-top:28px;padding:18px;background:#f9f6f1;border-left:3px solid ${GOLD};border-radius:2px;">
      <p style="margin:0;font-size:13px;color:${MUTED};line-height:1.7;">
        <strong style="color:${DARK};">Call them back</strong> at 
        <a href="tel:${phone}" style="color:${GOLD};text-decoration:none;">${phone}</a>
        or reach on 
        <a href="https://wa.me/91${phone.replace(/\D/g,'')}" style="color:${GOLD};text-decoration:none;">WhatsApp</a>.
      </p>
    </div>`;

  return {
    subject: `📞 Callback Request — ${name} (${phone})`,
    html: wrap('Callback Request — Decor 4 Adore', body),
    text: `Callback request from ${name}\nPhone: ${phone}`,
  };
}

module.exports = { enquiryEmail, callbackEmail };
