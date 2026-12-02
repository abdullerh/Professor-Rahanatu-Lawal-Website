# Prof. Rahanatu Lawal - website

Upload everything in this folder to your host (GitHub Pages, Netlify, cPanel...). `index.html` sends visitors to `home.html`.

## After you host it
1. In every .html file, change `content="assets/img/share-preview.jpg"` to the full address,
   e.g. `content="https://your-domain/assets/img/share-preview.jpg"`, so WhatsApp/LinkedIn show the preview card.
2. For best performance on a live site, compile Tailwind to a CSS file instead of using the CDN script.

## Where things are
- `assets/site.js`      menu and footer (shared by every page); the "years at ABU" count (from Feb 2002)
- `assets/tw-config.js` colours, fonts and breakpoints (Tailwind classes start with `tw-`)
- `assets/icons/`       tab icon (RL monogram) in all sizes
- `assets/img/`         photos and the link-preview image
