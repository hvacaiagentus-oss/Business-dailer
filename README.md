# Business Dialer — Setup Guide

A simple browser dialer that lets you call US numbers from your Twilio number,
right from your phone or computer's browser. No SIP registration, no Zoiper.

## What you need to create in the Twilio Console (one-time setup)

### 1. Create an API Key
Console → **Account** → **API keys & tokens** → **Create API Key**
- Save the **SID** (starts with `SK...`) and **Secret** — the secret is shown only once.

### 2. Create a TwiML App
Console → **Voice** → **TwiML Apps** → **Create new TwiML App**
- Name: `Business Dialer`
- **Voice → Request URL**: this must point to your deployed server's `/voice`
  endpoint, e.g. `https://your-app.onrender.com/voice` (see deployment below)
- Save it, copy the **App SID** (starts with `AP...`)

### 3. Get your Account SID
Console → dashboard homepage, top left — starts with `AC...`

### 4. Your Twilio phone number
The one you already own: `+17629104436`

## Fill in your `.env` file

Copy `.env.example` to `.env` and fill in the four values above.

## Run it locally (to test)

```bash
npm install
npm start
```

Then open `http://localhost:3000` in your browser.

⚠️ For calls to actually work, Twilio must be able to reach your `/voice`
endpoint over the public internet — `localhost` alone won't work. For local
testing, use a tunnel like [ngrok](https://ngrok.com):

```bash
ngrok http 3000
```

Copy the `https://xxxx.ngrok-free.app` URL ngrok gives you, and set your
TwiML App's Voice Request URL to `https://xxxx.ngrok-free.app/voice`.

## Deploy for real use (recommended)

For everyday use (including from your phone), deploy this to a free host:

- **Render.com** (free tier): New → Web Service → connect this folder →
  Build command: `npm install` → Start command: `npm start` → add your
  `.env` values under Environment.
- **Railway.app**: similar — new project, deploy from folder, add env vars.

Once deployed, update your TwiML App's Voice Request URL to your live
`https://your-app-url.com/voice`, and open the deployed site's URL from your
phone's browser to dial.

## Using it

1. Open the site.
2. Wait for "Ready to call" status.
3. Type or tap in a US number in `+1XXXXXXXXXX` format.
4. Tap **Call**.

## Cost

Same as before — Twilio's per-minute outbound rate (~$0.013/min to US
numbers), no software cost.

## A note on compliance

Cold-calling US numbers is subject to the TCPA (Telephone Consumer
Protection Act) — rules around permitted calling hours, Do-Not-Call
registry checks, and consent requirements for certain call types. Worth
reviewing before scaling up outreach volume.
