# Decor 4 Adore — Backend

Email notification server for the Decor 4 Adore website.  
When a visitor submits the **enquiry form** or **callback form**, a styled email lands at `sid87050@gmail.com`.

---

## Project Structure

```
decor4adore-backend/
├── server.js        ← Express app entry point
├── mailer.js        ← Nodemailer transporter
├── emails.js        ← HTML email templates
├── routes/
│   └── forms.js     ← POST /api/enquiry  &  POST /api/callback
├── .env.example     ← Copy this to .env and fill in your credentials
└── package.json
```

---

## Quick Start

### 1. Install dependencies
```bash
cd decor4adore-backend
npm install
```

### 2. Create your `.env` file
```bash
cp .env.example .env
```

Open `.env` and fill in:

| Variable         | What to put                                  |
|------------------|----------------------------------------------|
| `SMTP_USER`      | A Gmail address you own (the sender)         |
| `SMTP_PASS`      | A **Gmail App Password** (see below)         |
| `NOTIFY_EMAIL`   | `sid87050@gmail.com` (already set)           |
| `ALLOWED_ORIGIN` | Your live site URL, e.g. `https://decor4adore.com` |

### 3. Get a Gmail App Password
1. Go to [myaccount.google.com](https://myaccount.google.com)
2. **Security → 2-Step Verification** — turn it ON if not already
3. Then go to **Security → App passwords**
4. Create an app password for "Mail" → copy the 16-character code
5. Paste it as `SMTP_PASS` in your `.env`

### 4. Start the server
```bash
# Development (auto-restarts on changes)
npm run dev

# Production
npm start
```

You should see:
```
[mailer] SMTP ready — emails will be sent to sid87050@gmail.com
```

---

## API Endpoints

### `POST /api/enquiry`
Full contact form submission.

**Body (JSON):**
```json
{
  "name": "Rahul Sharma",
  "phone": "+91 98765 43210",
  "email": "rahul@example.com",
  "projectType": "Residential – 2BHK / 3BHK",
  "message": "Looking to renovate my 3BHK in Boring Road."
}
```

### `POST /api/callback`
Quick callback request (CTA strip).

**Body (JSON):**
```json
{
  "name": "Priya Singh",
  "phone": "+91 91234 56789"
}
```

### `GET /health`
Returns server status.

---

## Wiring to the HTML

In `decor4adore.html`, find this line near the bottom:

```js
const API_BASE = 'http://localhost:3000';
```

When you deploy the backend, change it to your server URL:
```js
const API_BASE = 'https://your-server.com';
```

---

## Deployment Options

| Platform      | Command / Notes                            |
|---------------|--------------------------------------------|
| **Railway**   | Push repo → set env vars in dashboard      |
| **Render**    | New Web Service → add env vars → deploy    |
| **VPS/PM2**   | `npm install -g pm2 && pm2 start server.js`|

---

## Rate Limiting

By default, each IP is limited to **10 form submissions per 15 minutes** to prevent spam.
