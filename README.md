# B1_service

Single-page website for **B1_service**, a specialized automotive repair workshop in Isfahan, Iran.

Built with **HTML5, CSS3 and vanilla JavaScript**. The site is static, responsive, RTL Persian, and ready for GitHub Pages.

## Features

- Premium black, charcoal and gold visual identity
- Specialized brands showcase and service cards
- Front-end validated appointment request form
- Embedded Google Map, direct call links and mobile navigation
- Local font and optimized images; no frameworks or external dependencies (except Google Maps)

## Structure

```text
index.html              Main page
assets/css/styles.css   Styles
assets/js/main.js       Interactions and form validation
assets/images/          Website images, logos and icons
assets/fonts/           Local Vazirmatn font
```

## Run Locally

Open `index.html` in a browser, or run:

```bash
npx serve .
```

## Deployment

Live site (GitHub Pages): <https://reza11ta.github.io/B1_service/>

## Notes

- The appointment form is frontend-only; it validates fields and shows a "coming soon" message without sending data. Field names are ready for a future PHP/MySQL backend.
- Image and font credits are listed in `assets/images/CREDITS.md` and `assets/fonts/OFL.txt`.