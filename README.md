# Cooler POS: standalone app (GitHub Pages + Firebase sync)

Static site, no build step. Data syncs between devices through Firebase (Firestore) and works offline.
The app opens with a password screen (2020).

## 1. Firebase
1. In the `chad-pos` project: **Build > Firestore Database > Create database**.
2. **Firestore > Rules:** paste `firestore.rules` and Publish.
(`firebase-config.js` already holds your project config. No Authentication setup is needed.)

## 2. GitHub Pages
1. Create a GitHub repository and upload every file in this folder (repo root).
2. **Settings > Pages > Deploy from a branch > main / (root)**.
3. Live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

## 3. Install
- **Phone:** open the link > Share / menu > **Add to Home Screen**.
- **Computer:** Chrome or Edge install icon in the address bar.

## 4. Move your data
Old app: Stock > **Copy backup**. New app: Stock > **Restore backup** (on one device only).

## Security note
Rules are open, and the password is only in the page code, so it hides the screen but does not protect the database.
Keep the link private. Firebase may send warnings about open rules.
