# Ajay Unisex Salon — React website

A responsive React + Vite salon landing page with glassmorphism styling, category-filtered service menu, stylist cards, lookbook, packages, testimonials, appointment form and WhatsApp handoff.

## Run locally

```bash
yarn install
yarn dev
```

Create a production build:

```bash
yarn build
yarn preview
```

## Important: update before publishing

Edit `src/config.js`:
- `whatsappNumber`: international format, digits only (India: 91 + 10-digit number)
- `phoneDisplay` and `phoneLink`
- `address`, `mapsQuery`, opening hours and Instagram URL

Also update:
- `index.html`: replace the placeholder telephone value in JSON-LD with the real phone number. Add the complete street address, postal code and verified opening hours.
- `src/App.jsx`: replace sample stylist names, roles and experience with actual team details.
- Replace the illustrative testimonials with genuine customer reviews used with permission. Do not claim a 4.9 Google rating unless verified.
- Replace stock Unsplash imagery with salon-owned photos. Add `public/salon-social-preview.jpg` for the Open Graph image (1200×630 recommended).
- Review the service prices, package prices and durations with the salon.

## WhatsApp booking

The form validates name and phone number in the browser, has a honeypot field, and opens WhatsApp with the booking details prefilled. The visitor must press Send in WhatsApp. No appointment is confirmed or stored by this demo.

## Security and production deployment

- React escapes text rendered as JSX by default. Keep user-provided content as text; do not use `dangerouslySetInnerHTML`.
- This frontend-only demo does not transmit or store form data on a server. If you add a backend, repeat validation server-side, sanitize according to the output context, rate-limit requests and protect any admin endpoints.
- Configure Content-Security-Policy as an HTTP response header at your hosting/CDN layer, not as a meta tag. Start with a restrictive policy and adjust for the chosen fonts, image host, WhatsApp and Google Maps embed. Example starting point (test and tighten for your deployment):
  `default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; img-src 'self' data: https://images.unsplash.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-src https://www.google.com; form-action 'self'; upgrade-insecure-requests`
- Use HTTPS, secure hosting headers, dependency updates and a privacy notice appropriate to the business.
- External links opened in a new tab use `rel="noopener noreferrer"`.

## Notes

The sample prices, stylist profiles, images and reviews are placeholders. The map currently searches for the salon name in Nagpur; it is not an exact pinned address until the real address is configured. The displayed service prices are indicative and should be confirmed by the salon.
