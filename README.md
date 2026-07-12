# Vishal Interior Decor Durgapur — Website handoff

Open `index.html` directly in a modern browser. No installation, server, framework, or build step is required.

## Required image filenames

Place these files in `assets/images/`:

- `hero-living-room.webp`
- `modular-kitchen.webp`
- `bedroom-wardrobe-study.webp`
- `wooden-tv-unit.webp`
- `blue-white-wardrobe.webp`
- `living-room-tv-wall.webp`
- `mirror-feature-living-room.webp`
- `office-reception.webp`
- `consultation.webp`

The two supplied watermarked images were deliberately excluded. A separate exterior image was not supplied, so no exterior photograph is displayed or misrepresented.

## Supplied-image rename map

- `unnamed (8).webp` → `hero-living-room.webp` and `living-room-tv-wall.webp`
- `unnamed (5).webp` → `modular-kitchen.webp`
- `unnamed (6).webp` → `bedroom-wardrobe-study.webp`
- `unnamed (7).webp` → `wooden-tv-unit.webp`
- `unnamed.webp` → `blue-white-wardrobe.webp`
- `unnamed (1).webp` → `mirror-feature-living-room.webp`
- `unnamed (4).webp` → `office-reception.webp` and temporary `consultation.webp`

Replace `consultation.webp` with an authorised consultation photograph when available.

## Editing business details

Open `js/script.js` and update the `businessConfig` object at the top for the phone, WhatsApp number, rating, review count, and verification flags. Because the verified phone, address, and directions link also appear in the static HTML and structured data, search `index.html` for the old value and replace every occurrence before publishing.

To enable the experience claim, set `experienceClaimVerified: true`. Confirm the wording and the claim with the owner first.

To classify portfolio images as completed work, replace every concept image with an authorised completed-project photograph, update its title/description in the `portfolio` array, and set `portfolioImagesVerified: true`. This changes the visible portfolio note and badges. Retain written evidence of image ownership.

## Pre-launch checklist

- Confirm the phone number and that it is active on WhatsApp.
- Confirm the full weekly working hours.
- Re-check the Google rating and review count immediately before launch.
- Confirm the full service scope and whether displayed budget ranges are wanted.
- Confirm the address and directions link.
- Replace the canonical and structured-data placeholder URL.
- Confirm ownership and classification of every image.
- Replace the temporary consultation image with an authorised image.
- Replace or remove the agency credit.
- Test all call, WhatsApp, directions, menu, portfolio, lightbox, FAQ, copy-address, and form actions on mobile and desktop.
- Test at 360, 390, 430, 768, 1024, and 1440 pixel widths.

