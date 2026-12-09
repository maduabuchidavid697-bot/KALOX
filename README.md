# KALOX

Next.js 14 + Tailwind CSS jewellery storefront.

## Run
    npm install
    npm run dev   # http://localhost:3000

## Push to GitHub
    git init && git add . && git commit -m "KALOX"
    git branch -M main
    git remote add origin https://github.com/<you>/kalox.git
    git push -u origin main

## Deploy on Vercel
Import the repo at vercel.com/new. The Next.js preset needs no settings.

## Edit
- Products & prices: `components/data.js`
- Sections & animation: `components/Shop.js`, `app/globals.css`
- Colours: `tailwind.config.js` (royal)
