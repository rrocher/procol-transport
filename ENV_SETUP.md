# Environment Variables Setup

This guide explains how to configure environment variables for the Procol landing page.

## VITE_HUBSPOT_PORTAL_ID

Loads the HubSpot Conversations (chat) widget on every page.

1. In HubSpot: **Settings → Tracking & Analytics → Tracking code** (or **Inbox → Chatflows**).
2. Copy your **Portal ID** (numeric, e.g. `45901234`).
3. Enable a live chat / chatflow targeting your website domain.
4. Add to `.env` and `.env.production`:
   ```env
   VITE_HUBSPOT_PORTAL_ID=149723635
   VITE_HUBSPOT_SCRIPT_HOST=js-eu1.hs-scripts.com
   ```
   Use `js.hs-scripts.com` (default) for US portals, or `js-eu1.hs-scripts.com` for EU.
5. Restart the dev server (or rebuild for production).

If the portal ID is empty, the chat script is not loaded.

---

## VITE_CALENDAR_URL

The `VITE_CALENDAR_URL` environment variable is used to configure the calendar link for the "Réserver une démo" (Book a Demo) buttons throughout the site.

### Setup

1. Get your calendar URL from Calendly or HubSpot:
   - **Calendly**: `https://calendly.com/your-username/meeting-type`
   - **HubSpot**: `https://meetings.hubspot.com/your-meeting-link`

2. Add to your `.env` file:
   ```env
   VITE_CALENDAR_URL=https://calendly.com/your-username/meeting-type
   ```

3. Restart your dev server if running

**Example `.env` file:**
```env
VITE_CALENDAR_URL=https://calendly.com/procol/demo
```

### Where it's used

The calendar URL is used in:
- Header "Réserver une démo" button (desktop and mobile)
- Dashboard section CTA button
- Footer "Réserver une démo" button

All demo buttons will open the calendar in a new tab when clicked.

---

## VITE_MAILCHIMP_API_URL

This guide explains how to configure the `VITE_MAILCHIMP_API_URL` environment variable for the Mailchimp contact form integration.

## What is VITE_MAILCHIMP_API_URL?

`VITE_MAILCHIMP_API_URL` is the URL of your backend API endpoint that handles Mailchimp subscriptions. This is the **recommended approach** because it keeps your Mailchimp API key secure on the server.

## Option 1: Backend API Proxy (Recommended) ✅

### Step 1: Create a Backend API Endpoint

You need to create a backend endpoint that:
1. Receives form data from the frontend
2. Calls Mailchimp API with your API key (kept secret on server)
3. Returns success/error response

### Step 2: Set the Environment Variable

Create a `.env` file in the project root:

```env
VITE_MAILCHIMP_API_URL=https://your-api-domain.com/api/mailchimp
```

**OR** if your API is on the same domain:

```env
VITE_MAILCHIMP_API_URL=/api/mailchimp
```

**OR** if using a relative path (default):

```env
VITE_MAILCHIMP_API_URL=/api/mailchimp
```

### Step 3: Create `.env` File

1. In the project root (`procol-landing-page-refresh/`), create a file named `.env`
2. Add the line above with your API URL
3. Restart your dev server if running

**Example `.env` file:**

```env
# Mailchimp Backend API Endpoint
VITE_MAILCHIMP_API_URL=https://api.procol.qc.ca/api/mailchimp
```

### Step 4: Create `.env.production` for Production

For production builds, create `.env.production`:

```env
VITE_MAILCHIMP_API_URL=https://api.procol.qc.ca/api/mailchimp
```

## Option 2: Direct Mailchimp API (Not Recommended for Production) ⚠️

If you don't have a backend and want to test locally, you can use direct Mailchimp API (but this exposes your API key in the frontend code):

```env
VITE_MAILCHIMP_API_KEY=your-api-key-here
VITE_MAILCHIMP_LIST_ID=your-list-id-here
```

**⚠️ Warning**: Never commit API keys to git! Add `.env` to `.gitignore`.

## Backend API Endpoint Examples

### Node.js/Express Example

```javascript
// server.js or api/mailchimp.js
const express = require('express');
const fetch = require('node-fetch');
const router = express.Router();

router.post('/api/mailchimp', async (req, res) => {
  const { email, firstName, lastName, company, phone, message, type, tags } = req.body;
  
  const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY; // Set on server
  const MAILCHIMP_LIST_ID = process.env.MAILCHIMP_LIST_ID; // Set on server
  const dc = MAILCHIMP_API_KEY.split('-')[1]; // Extract datacenter (e.g., "us1")
  
  try {
    const response = await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${MAILCHIMP_LIST_ID}/members`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${MAILCHIMP_API_KEY}`,
      },
      body: JSON.stringify({
        email_address: email,
        status: 'subscribed',
        merge_fields: {
          FNAME: firstName,
          LNAME: lastName,
          COMPANY: company,
          PHONE: phone,
        },
        tags: tags || [],
      }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to add member');
    }
    
    res.json({ success: true });
  } catch (error) {
    console.error('Mailchimp error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

### Python/Flask Example

```python
# app.py or api/mailchimp.py
from flask import Flask, request, jsonify
import requests
import os

app = Flask(__name__)

@app.route('/api/mailchimp', methods=['POST'])
def mailchimp_subscribe():
    data = request.json
    mailchimp_api_key = os.environ.get('MAILCHIMP_API_KEY')
    mailchimp_list_id = os.environ.get('MAILCHIMP_LIST_ID')
    dc = mailchimp_api_key.split('-')[1]  # Extract datacenter
    
    url = f'https://{dc}.api.mailchimp.com/3.0/lists/{mailchimp_list_id}/members'
    
    payload = {
        'email_address': data['email'],
        'status': 'subscribed',
        'merge_fields': {
            'FNAME': data['firstName'],
            'LNAME': data['lastName'],
            'COMPANY': data.get('company', ''),
            'PHONE': data.get('phone', ''),
        },
        'tags': data.get('tags', [])
    }
    
    headers = {
        'Content-Type': 'application/json',
        'Authorization': f'Bearer {mailchimp_api_key}'
    }
    
    try:
        response = requests.post(url, json=payload, headers=headers)
        response.raise_for_status()
        return jsonify({'success': True}), 200
    except requests.exceptions.RequestException as e:
        return jsonify({'error': str(e)}), 500
```

### Serverless Function (AWS Lambda / Vercel / Netlify)

#### Vercel Example

Create `api/mailchimp.js`:

```javascript
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, firstName, lastName, company, phone, message, type, tags } = req.body;
  
  const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY;
  const MAILCHIMP_LIST_ID = process.env.MAILCHIMP_LIST_ID;
  const dc = MAILCHIMP_API_KEY.split('-')[1];
  
  try {
    const response = await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${MAILCHIMP_LIST_ID}/members`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${MAILCHIMP_API_KEY}`,
      },
      body: JSON.stringify({
        email_address: email,
        status: 'subscribed',
        merge_fields: {
          FNAME: firstName,
          LNAME: lastName,
          COMPANY: company,
          PHONE: phone,
        },
        tags: tags || [],
      }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to add member');
    }
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
```

Then set in `.env`:
```env
VITE_MAILCHIMP_API_URL=/api/mailchimp
```

## Getting Your Mailchimp Credentials

### 1. Get Your Mailchimp API Key

1. Log in to [Mailchimp](https://mailchimp.com/)
2. Go to **Account** → **Extras** → **API keys**
3. Click **Create A Key**
4. Copy the API key (format: `xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-us1`)

### 2. Get Your List ID

1. Go to **Audience** → **Settings** → **Audience name and defaults**
2. Scroll to the bottom
3. Find **Audience ID** (format: `xxxxxxxxxx`)

### 3. Set Up Merge Fields

1. Go to **Audience** → **Settings** → **Audience fields and |MERGE| tags**
2. Ensure these merge fields exist:
   - `FNAME` (First Name)
   - `LNAME` (Last Name)
   - `COMPANY` (Company)
   - `PHONE` (Phone)

## Environment File Setup

### Development (`.env`)

```env
# Backend API endpoint (recommended)
VITE_MAILCHIMP_API_URL=http://localhost:3000/api/mailchimp

# OR for production API
VITE_MAILCHIMP_API_URL=https://api.procol.qc.ca/api/mailchimp
```

### Production (`.env.production`)

```env
# Production API endpoint
VITE_MAILCHIMP_API_URL=https://api.procol.qc.ca/api/mailchimp
```

## Testing

1. Start your dev server:
   ```bash
   npm run dev
   ```

2. Fill out the contact form
3. Check your Mailchimp audience to verify the contact was added
4. Check browser console for any errors

## Troubleshooting

### "Mailchimp configuration missing" Error

- Make sure `.env` file exists in project root
- Make sure variable name is exactly `VITE_MAILCHIMP_API_URL`
- Restart dev server after creating/modifying `.env`
- Check that the URL is correct (no trailing slash)

### CORS Errors

If your API is on a different domain, ensure CORS is enabled:

```javascript
// Express example
app.use(cors({
  origin: 'https://procol.qc.ca',
  credentials: true
}));
```

### 404 Errors

- Verify the API endpoint URL is correct
- Check that your backend server is running
- Ensure the route path matches exactly

## Security Best Practices

1. **Never commit `.env` files to git**
   - Add to `.gitignore`:
     ```
     .env
     .env.local
     .env.production
     ```

2. **Use environment variables on your server**
   - Set `MAILCHIMP_API_KEY` and `MAILCHIMP_LIST_ID` on your server/hosting platform
   - Never hardcode API keys in code

3. **Use HTTPS in production**
   - Always use `https://` URLs in production
   - Never send API keys over HTTP

## Quick Reference

```bash
# Create .env file
echo "VITE_MAILCHIMP_API_URL=https://api.procol.qc.ca/api/mailchimp" > .env

# Or manually create .env and add:
VITE_MAILCHIMP_API_URL=/api/mailchimp
```

## Next Steps

1. Create your backend API endpoint
2. Set `VITE_MAILCHIMP_API_URL` in `.env`
3. Test the form submission
4. Deploy backend and frontend
5. Update production `.env.production` with production API URL

