# Urban Sahara Properties & Investments Limited

Responsive multi-page company website for Urban Sahara Properties & Investments Limited, an Abuja real estate company.

## Pages

- `index.html` — Home: hero, WhatsApp brief strip, about, services, Abuja photo, areas, process, land and investments, contact band
- `about.html` — Company story, approach and values
- `services.html` — Buy/rent/lease, land & investments, selling, property guidance (anchors `#buy`, `#land`, `#sell`, `#guidance`)
- `why-us.html` — What sets Urban Sahara apart and who we serve
- `how-it-works.html` — Four-step process, three ways to start, FAQ
- `contact.html` — Contact details, WhatsApp brief form (`#brief`) and map

Every page shares the same header and footer markup. If you change the navigation, phone number or footer, update all six files.

## Brand

| Token | Value | Use |
| --- | --- | --- |
| Navy (logo) | `#214373` | Primary brand colour |
| Deep navy | `#0A1729` | Dark sections and footer |
| Gold (logo) | `#D9AA1E` | Accents, buttons, highlights |
| Paper | `#F5F3EE` | Light section backgrounds |

Fonts: Barlow Condensed for headings (it matches the logo's lettering) and Barlow for body text, both from Google Fonts. Colours and fonts are CSS variables at the top of `style.css`.

## Images

- `img/brand/` — logos trimmed from the official brand files: `logo-gold-navy.png` (light backgrounds, used in the header), `logo-gold-white.png` (dark backgrounds, used in the footer), `logo-navy.png` and `logo-white.png`, the standalone USP marks, and the favicons.
- `img/abuja/` — site photography: National Mosque, City Gate, two aerial estate shots, and `og-image.jpg` (the link preview image for social media).

To swap a photo, replace the file in `img/abuja/` and keep the same file name, or update the `src` in the HTML. Use the inline `object-position` on each image to adjust how it is cropped.

## Property brief (no backend)

The brief strip on the home page and the brief form on the contact page build a WhatsApp message from the visitor's choices and open it in WhatsApp, ready to send to **0904 059 4952**. Nothing is stored on the website. The number is set in `WHATSAPP_NUMBER` at the top of `js/main.js`.

`js/config.js` and `docs/GOOGLE-FORMS-SETUP.md` belong to the earlier Google Forms set-up. No page loads them at the moment.

## Interactions

`js/main.js` handles the header border on scroll, the mobile menu, active navigation links, the brief forms, the area buttons and the footer year.

## Deployment

The site is made of standalone HTML, CSS and JavaScript files. It can be hosted on Vercel or any static host. When GitHub integration is configured in Vercel, commits to the production branch trigger a redeploy.

## Content note

Only add actual property listings, transaction claims, client counts or testimonials when verified information is available.
