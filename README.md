# 4 Taste Restaurant — Menu Website

A dark obsidian & flame-orange restaurant menu website themed around the **4 Taste Restaurant** logo and connected live to **Firebase Cloud Firestore** (`test1-f559c`).

## Project Structure

- `frontend/index.html` — Menu website markup (hero, category tabs, search, dish detail modal, order drawer, Manage Menu modal)
- `frontend/css/styles.css` — Obsidian black & flame orange theme matching the 4 Taste logo
- `frontend/assets/logo.jpg` — Your uploaded 4 Taste Restaurant logo
- `frontend/js/firebase-config.js` — Firebase Web SDK v11 initialization (from `backend/database/fb-firestore/sdk-key.txt`)
- `frontend/js/default-menu.js` — 14 signature starter dishes for preview and 1-click Firestore seeding
- `frontend/js/menu-service.js` — Real-time Firestore CRUD (`menuItems`) and order submission (`orders`)
- `frontend/js/app.js` — UI logic, filters, cart, dish management, and live sync
- `backend/server.js` — Zero-dependency local HTTP server
- `firebase/firestore.rules` — Starter Firestore security rules

## Quick Start

1. Start the local server:
   ```bash
   node backend/server.js
   ```
2. Open **http://localhost:3000** in your browser.
3. Click **Manage Menu** → **Seed Default Menu** (or click the **Sync Sample Menu to Firestore** button) to push the 14 dishes into your Firestore `menuItems` collection.

## Firestore Setup Notes

- In **Firebase Console** → **Firestore Database**, make sure a database is created for project `test1-f559c`.
- Paste the contents of `firebase/firestore.rules` into the **Rules** tab if reads/writes are blocked during development.
- **Security Tip:** Before going live publicly, enable Firebase Authentication and restrict write access on `menuItems` and read/update access on `orders` to admin users only.
- Never expose or commit `test1-f559c-firebase-adminsdk-*.json`. It is already added to `.gitignore`.
