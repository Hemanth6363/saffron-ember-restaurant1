# Saffron & Ember — Restaurant Website Demo

A responsive React + Vite restaurant website concept for a freelance portfolio.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Before using for a real client
1. Replace `WHATSAPP_NUMBER` in `src/main.jsx` with the client's number in international format, digits only.
2. Replace the fictional address, phone number, email, opening hours and menu.
3. Confirm dish names, prices, allergens, dietary labels and photos with the client.
4. Replace the demo restaurant name and all branding.
5. Confirm the restaurant's actual booking process. The current form opens WhatsApp and does not reserve a table automatically.
6. Use photos the client owns or has permission to use. The demo currently uses externally hosted Unsplash images.
7. Add the client's real map link, social links, privacy notice and any required business details.

## Deploy on Vercel
1. Push this project to a GitHub repository.
2. Sign in at https://vercel.com and import the repository.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click Deploy.

## Deploy on Netlify
1. Push the project to GitHub.
2. Sign in at https://www.netlify.com and import the repository.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy.

## Important
This is a fictional portfolio demo. Do not present its sample address, contact details, menu or availability as real.
