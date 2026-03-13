# 🏇 The Punters Club — Deploy Guide

## What's in this folder
```
index.html                  ← The app
netlify.toml                ← Netlify config
netlify/functions/racing.js ← API proxy (keeps your credentials safe)
```

---

## Deploy in 3 steps

### Step 1 — Upload to Netlify
1. Go to https://app.netlify.com
2. Sign up free (use GitHub or email)
3. Click **"Add new site" → "Deploy manually"**
4. Drag and drop this entire folder onto the page
5. Wait ~30 seconds — you'll get a URL like `https://random-name-123.netlify.app`

### Step 2 — Add your API credentials (IMPORTANT)
1. In Netlify, go to **Site configuration → Environment variables**
2. Click **"Add a variable"** and add:
   - Key: `RACING_USERNAME` — Value: your Racing API username
   - Key: `RACING_PASSWORD` — Value: your Racing API password
3. Click **"Save"**
4. Go to **Deploys → Trigger deploy → Deploy site**

### Step 3 — Share the URL
Send the Netlify URL to everyone. That's it — works on any phone.

---

## First time in the app
1. Open the URL
2. Join as a guest (just type your name) OR tap "Set up host account" to create a PIN-protected host
3. As host, tap **Races → Load Races** to fetch today's card
4. Everyone joins, makes tips, logs bets, enters the sweepstake

---

## Features
- 🏇 **Live race cards** — today's UK & Irish races via The Racing API
- 🎯 **AI tips** — Claude analyses each race, gives star ratings, NAP, Each Way, Avoid
- 💰 **Bet tracker** — log real bets, track P&L across the day
- 🎰 **Sweepstake** — random horse draw, auto-settled when result entered
- 🏆 **Leaderboard** — combined tips + P&L score
- 📋 **Results** — host enters finishing positions, all tips auto-marked

---

## Notes
- The Racing API proxy runs on Netlify's free tier (125k requests/month — more than enough)
- Firebase is the same DB as your darts/golf apps
- Guests join with just a name (no PIN) — great for casual race day
- Returning players can have PINs set by the host in Admin
