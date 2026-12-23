# AstraX Paints V3

A responsive, static website upgrade for AstraX Paints. It uses plain HTML, CSS and JavaScript; there is no build step, framework, database or server-side form handler.

## Preview locally

Open `index.html` in a modern browser, or run a local static server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Included

- Responsive branded navigation and mobile menu
- Updated hero and clear quote calls-to-action
- About, services, project gallery and school mural sections
- Tap-to-enlarge accessible project images
- Interactive wall and roof colour preview
- WhatsApp quote form that prepares a message for the customer to review
- FAQ, contact links and floating WhatsApp shortcut
- SEO title/description, canonical URL, Open Graph/Twitter metadata, structured business data, sitemap and robots file
- Keyboard focus states, skip link, semantic sections and reduced-motion support

## Before publishing — owner verification required

The website retains business details from the supplied V2 project. Please verify each item before deployment:

1. WhatsApp number: `+263 776 055 634`.
2. Email: `astraxnexus86@gmail.com`.
3. Facebook: `https://www.facebook.com/astraxnexus86`.
4. TikTok: `https://www.tiktok.com/@astraxnexus86`.
5. Public website address: `https://paint.astraxnexus.com/`.
6. Service coverage: the copy says Mazowe, Harare and areas across Zimbabwe; it also references previous school work in South Africa. Confirm whether South Africa should remain listed as an area served or only as past experience.
7. The statement about five schools painted in South Africa is retained from V2; confirm that it is accurate and approved for public use.
8. Confirm that the supplied photos are approved for public display and that the alt text accurately describes each image.

## Deployment

Upload the complete contents of this folder to the website document root for `paint.astraxnexus.com`. Keep the `img/` directory beside `index.html`. Configure HTTPS at the hosting provider and verify the canonical URL, sitemap, social preview image, WhatsApp links, email link and mobile layout after deployment.

## Important form behaviour

The quote form does not send data to a website server and does not store visitor details. It creates a pre-filled WhatsApp message and opens WhatsApp for the visitor to review and send. The visitor must still press Send and attach any photos manually.
