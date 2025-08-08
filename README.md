# Methodology Library (simple React page)

This is a single-page React UI (no build step) that mimics the supplied design.

How to run

1. Open `index.html` directly in your browser. That’s it.
2. Or, to serve locally from a small web server:

```bash
npx serve -s .
```

Structure

- `index.html` – pulls React via CDN and mounts the app
- `styles.css` – page styles
- `src/app.jsx` – React components
- `src/data.js` – sample content for the cards

Notes

- This page uses Google Fonts (Inter). Requires an internet connection.
- You can tweak colours and spacing via CSS variables at the top of `styles.css`.

