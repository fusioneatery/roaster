# 📅 Schedule Maker — Fusioneatery

Weekly staff schedule tool, deployable as a GitHub Pages site.

## Features

- 📋 Weekly schedule table (Griller / Frier / Register / Phone)
- 🎨 Per-staff colour coding (40 colours, customisable)
- ⏰ Shift start time labels (4:30 / 5:30 / 6:00)
- 📷 High-resolution PNG export (4× scale)
- 📅 Schedule history (auto-saves on image generation)
- 📋 Copy schedule to a future week
- 👥 Staff list management (add / remove / recolour)
- ☁️ Google Drive sync via Google Apps Script

## GitHub Pages Setup

1. Create a new repository (e.g. `schedule-maker`)
2. Upload `index.html` to the root of the repository
3. Go to **Settings → Pages**
4. Source: **Deploy from a branch** → branch: `main` → folder: `/ (root)`
5. Click **Save** — your site will be live at:
   `https://<your-username>.github.io/schedule-maker/`

## Google Drive Sync Setup (optional)

Allows schedule history to sync across devices automatically.

1. Go to [script.google.com](https://script.google.com)
2. Create a new project, paste the contents of `schedule-sync-gas.js` into `Code.gs`
3. Click **Deploy → New deployment**
4. Type: **Web app** | Execute as: **Me** | Who has access: **Anyone**
5. Copy the **Web App URL**
6. In the schedule tool, open **📅 History** and paste the URL into the setup field

## Files

| File | Description |
|------|-------------|
| `index.html` | Main schedule maker app |
| `schedule-sync-gas.js` | Google Apps Script backend for Drive sync |
| `README.md` | This file |
