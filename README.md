# Pandit Lokesh Shukl | Mangal Bhat Pujan Ujjain

Next.js 14 (App Router, plain JS, plain CSS) multi-page website for **Pandit Lokesh Shukl – Mangal Bhat Pujan, Ujjain**.

## Run Kaise Karein

```bash
cd /Users/a1989/.gemini/antigravity/scratch/pandit-lokesh-shukl-nextjs
npm install
npm run dev
```

Browser me `http://localhost:3000` kholein.

Production build check karne ke liye:
```bash
npm run build
npm start
```

## Content Kahan Edit Karein

Poori website ka content ek hi file **`lib/data.js`** me rakha gaya hai:
- `SITE_INFO`: Phone, email, working/home address, Google Map URL, QR image, icons, copyright.
- `NAV_LINKS` & `FOOTER_ANUSHTHAN_LINKS`: Navbar aur Footer ke links.
- `HERO_SLIDES`: Home slider images aur headlines.
- `ABOUT_CONTENT`: Pandit ji ka parichay, counters (`100%`, `11354+`, `10`), aur 4 features.
- `MANGAL_BHAT_DATA`: Mangal Bhat Pujan section ka text aur collage images.
- `ANUSHTHAN_LIST`: Sabhi 7 anushthan (detail, mantra/shlok, bullets, images).
- `GALLERY_PHOTOS`, `PUJAN_VIDEOS`, `UJJAIN_DARSHAN`: Gallery photos, 8 MP4 videos, aur 6 Ujjain Darshan cards.

Colors aur design tokens **`app/globals.css`** ke `:root` section me defined hain (`#5A1616`, `#E36F14`, `#D9A230`, `#FBF4E4`, `#FFFDF7`).
