# Snapzo Demo — React + Vite + Vercel

## Chalana
```bash
npm install
npm run dev      # http://localhost:5173
```

## Images local karna (optional)
Abhi images dev.snapzo.in se load hoti hain. Local copy ke liye:
```bash
node download-images.js
```
Phir `src/data.js` me `IMG_BASE = ""` kar do.

## Vercel par deploy
GitHub par push karo → vercel.com → Add New → Project → repo import → Deploy.
Ya CLI se: `npm i -g vercel` aur `vercel --prod`.

## Structure
```
index.html
download-images.js → images public/ me download karta hai
src/main.jsx       → entry point
src/App.jsx        → front page
src/data.js        → categories, steps, pricing ka data
src/index.css      → styles
vercel.json        → Vercel config
```
