# Rehan Fernando — Portfolio Website

Personal portfolio website built with HTML and CSS, showcasing my experience, skills, education, and projects.

## Live Site
[rezbyy.github.io](https://rezbyy.github.io)

## Features
- Multi-page navigation with smooth transitions
- Dark / light mode toggle
- Expandable experience, education, and portfolio detail cards
- Portfolio section for project showcases
- Fully responsive

## Tech
Built with vanilla HTML, CSS, and JavaScript. No frameworks, no build step, no dependencies.

```
index.html          # page structure/content
assets/css/style.css # all styling
assets/js/script.js  # page nav, theme toggle, accordions, slideshows
assets/images/       # one folder per project
```

## Making changes
- **Text/content:** edit `index.html` directly — each section (About, Experience, Portfolio, etc.) is commented so it's easy to find.
- **Add a portfolio project:** copy one `.portfolio-card` block in the Portfolio section and edit it. See the comment above the portfolio grid for details on photos vs. logo-header cards.
- **Add an experience/education entry:** copy one `.accordion` block and give it a unique `id`.
- **Styling:** all colors/spacing live in `assets/css/style.css`; theme colors are CSS variables at the top (`:root` for light, `[data-theme="dark"]` for dark).

Open `index.html` directly in a browser to preview, or run a local static server (e.g. `npx serve .`) for auto-refresh.
