# Art by Ina — Art Gallery Website

A responsive, custom-coded art portfolio and inquiry website designed for GitHub Pages.

## Files
- `index.html` — page structure and content
- `style.css` — visual design and responsive styling
- `script.js` — artwork data, gallery filters, purchase inquiry and commission form
- `assets/` — place your own artwork images here

## Preview locally
Open `index.html` in a browser. For a more reliable local preview, use VS Code's Live Server extension.

## Customize before publishing

Open `script.js` and edit:
- `artistEmail`
- `instagramUrl`
- the `artworks` array (title, category, medium, dimensions, price, status, image, description)

Use `status: "available"` or `status: "sold"`.
To use local images, put them in `assets/artworks/` and set the image field, for example:
`image: "assets/artworks/my-painting.jpg"`

Also update the artist name, introduction, About section, and page title in `index.html`.

## Purchase and commission inquiries
The current forms use `mailto:` links. When a visitor submits an inquiry, their email application opens with a prepared message addressed to the artist. This is a simple no-backend setup suitable for a first GitHub Pages version.

The website does not collect payments or display payment credentials. The artist and buyer agree privately on GCash, Maya, QR Ph, bank transfer, delivery, and other terms.

For inquiries to be submitted directly from the website without requiring the visitor's email app, connect a form service or backend later.

## Publish with GitHub Pages
1. Create a new GitHub repository, for example `art-gallery`.
2. Upload the contents of this folder to the repository's root (make sure `index.html` is at the root).
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. The URL will appear in the Pages settings.

## Before sharing publicly
- Replace all placeholder contact details.
- Replace sample artwork and remote sample images with the artist's real images and descriptions.
- Confirm prices, dimensions, availability, and delivery terms.
- Test all inquiry links on desktop and mobile.
