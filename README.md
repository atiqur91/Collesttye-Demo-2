# Colle$ttye Official Website (Static GitHub Release)

Ready-to-host static website for **Colle$ttye (Collesttye)** — built with the dark-emerald / pale-lime aesthetic, full discography, official videos, press, EPK/booking, and complete on-page SEO + Schema markup.

## Deploy for Free (No Paid Hosting Required)

### Option 1: GitHub Pages (100% Free)
1. Upload all files in this folder to a GitHub repository (keep `index.html` and `.nojekyll` in the root).
2. Open the repository on GitHub -> **Settings** -> **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** -> `main` -> `/ (root)` -> **Save**.
4. Your live preview URL (`https://<your-username>.github.io/<repo-name>/`) will go live in ~1 minute.

### Option 2: Cloudflare Pages / Vercel / Netlify (Free + Fastest)
1. Connect your GitHub repository in Cloudflare Pages, Vercel, or Netlify.
2. Leave **Build command** empty and set **Output / Publish directory** to `.` (root).
3. Later, you can point `collesttye.com` DNS from GoDaddy directly to this deployment for free.

## Pre-Launch Checklist for Client Team
- Add GA4 Measurement ID and Meta Pixel ID inside `<head>` (or rebuild from source `src/data/site.js`).
- Connect the **Join the Gang** and **Let's Work** forms to your email/Formspree endpoint or WhatsApp channel.
