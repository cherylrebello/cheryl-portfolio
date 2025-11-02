<<<<<<< HEAD
# cheryl-portfolio
=======
# Cheryl Rebello — Personal Website

This is a simple multi-page personal website that demonstrates HTML, CSS, and JavaScript. It includes:

- Home, About, Gallery, and Contact pages
- Responsive layout and consistent styling
- Gallery modal viewer
- Contact form with client-side validation

How to use

1. Open `index.html` in your browser (double-click or serve via a static server).
   - To run a quick local server from the project folder (recommended):

```bash
# macOS / zsh
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. 2. Replace the placeholder images in `gallery.html` with your own images or the `assets/images` folder if you add one. 3. Update social links in `contact.html`.

Notes

- The contact form uses client-side validation and simulates sending; to actually receive messages you'll need to wire the form to a backend or a service like Formspree.
- Fonts are loaded via Google Fonts. The site uses a small custom stylesheet at `assets/css/style.css` and JS at `assets/js/main.js`.

What I changed

- Modernized the CSS for a cleaner, responsive design.
- Improved navigation (mobile toggle, active link highlight).
- Gallery lightbox modal with keyboard navigation.
- Contact form validation with user-friendly messages.
>>>>>>> bf88f76 (Initial commit of portfolio website)
