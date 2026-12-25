# Art by Ina — Multi-page Gallery Website

## Pages
- `index.html`: homepage with up to three featured artworks and three commission examples.
- `gallery.html`: complete masonry gallery with Available / Sold filters.
- `artwork.html?id=...`: individual artwork detail and purchase inquiry.
- `commissions.html`: commission portfolio, process, and inquiry form.
- `about.html`: artist biography and placeholders.
- `contact.html`: email and Instagram details.

## Customize
Edit `js/artworks.js`:
- Replace `artistEmail` and `instagramUrl`.
- Edit artwork and commission records.
- Set `featured: true` on the three items you want on the homepage.
- Set artwork `status` to `available` or `sold`.
- Replace sample image URLs with local files, e.g. `assets/artworks/painting-one.jpg`.
- Replace bracketed placeholder copy on the HTML pages when the artist is ready.

## Inquiries and payments
Purchase and commission inquiries open a pre-filled email. GitHub Pages is static, so this version does not store form submissions or accept uploads directly. Visitors can attach reference images to their email. The site does not collect payments; artist and buyer privately agree on GCash, Maya, QR Ph, bank transfer, and delivery terms.

## Publish to the existing repository
1. Extract the ZIP.
2. Upload all contents to the root of `jaeron772/ArtByIna`, replacing the old files.
3. Ensure `css/`, `js/`, and `assets/` folders are in the repository root.
4. Keep GitHub Pages set to `main` and `/(root)` under Settings → Pages.
5. Visit https://jaeron772.github.io/ArtByIna/ after deployment. Hard-refresh with Ctrl+Shift+R if needed.

Replace sample artwork photos and all contact placeholders before publicly launching.
