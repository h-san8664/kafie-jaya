# Bug report — kafie.my.id (Kafie Indonesia)

Scope: live site https://kafie.my.id (checked 2026-12-18) and this repository, all 11 HTML pages plus `forms/*.php`.
Method: fetched every page, checked active (non-commented) asset URLs, rendered the homepage in Chromium at desktop and mobile widths, and read the HTML, `main.js` and the PHP form handlers.

## A. Fixed in this change

| # | Severity | Where | Problem | Fix |
|---|---|---|---|---|
| A1 | Medium | all pages `<head>` | `<link rel="kafie-touch-icon">` is not a valid `rel`, so the touch icon never loads. | Changed to `rel="apple-touch-icon"`. |
| A2 | Medium | `index.html` nav | `href="index.html "class="active"` has a trailing space and a missing space before `class`. | Corrected the markup. |
| A3 | Medium | footer, all pages | WhatsApp link `https://wa.me/+6285784905695`. wa.me expects digits only, so the `+` breaks it. | Changed to `https://wa.me/6285784905695`. |
| A4 | Low | footer, all pages | The LinkedIn `<a>` is never closed. | Added `</a>`. |
| A5 | Medium | `about.html`, `contact.html`, `blog.html`, `blog-details.html`, `service-details.html`, `starter-page.html` | Contact email is `official@kafie.info` here but `official@kafie.my.id` in the footer on every other page. | Unified to `official@kafie.my.id`. **Confirm this is the correct address.** |
| A6 | High | `about.html` hero image | `assets/img/about.jpg` does not exist, so the image returns 404 on the live site. | Replaced with the existing `assets/img/Team from Kafie Indonesia.jpg`. Replace it with a proper About photo when one is available. |
| A7 | Medium | `index.html` `<head>` | Empty meta description and keywords. The title was "Kafie Jaya", which does not match the brand name. | Added a description and keywords, and set the title to "Kafie Indonesia \| Indonesian Coffee, Coconut, Cocoa & Garlic Export". Review the wording. |
| A8 | Low | `index.html` | Typos: "Indo-Pasific", "dupe" (should be "drupe"), "individuals to sharing". | Corrected. |
| A9 | Medium (a11y) | `index.html` feature images | Content images had `alt=""`, so screen readers skip them. | Added descriptive alt text to the five homepage images. |
| A10 | High (UX) | `assets/css/main.css` (via new `assets/css/redesign.css`) | Nav links used `#D0B8A8` on white, roughly 1.9:1 contrast. Hero text sat on a bright sky photo with no overlay and was hard to read. | Redesign layer sets AA-compliant nav colours and darkens the hero photo. |
| A11 | High | `portfolio-details.html` image | Garlic image path `assets/img/portfolio/fresh-organic-garlic-cloves-bulk-kafie-indonesia.jpg` does not exist (404). The file is at `assets/img/`. | Path corrected. |

## B. Open: needs the owner's decision or content (not changed)

### B1. Contact and newsletter forms do not work (High)
- `forms/contact.php` and `forms/newsletter.php` send to `contact@example.com`, which is the template placeholder.
- They `include` `assets/vendor/php-email-form/php-email-form.php`. Only `validate.js` is in the repo. The PHP library is part of the paid template and is missing. On the server, every submission returns the text "Unable to load the PHP Email Form Library!".
- **Needed:** the real receiving address, and either the PHP library or a replacement such as PHPMailer, or a hosted form service.
- Also add server-side validation (`FILTER_VALIDATE_EMAIL`, length limits, strip newlines from name and subject to prevent mail-header injection), a honeypot or reCAPTCHA field, and a success path. `newsletter.php` also puts the subscriber's email in the "from name" and subject fields.

### B2. Template placeholder text is still visible (High)
- `about.html` (~line 106): "Lorem ipsum dolor sit amet…"
- `about.html` (~line 377): testimonial text "Fugiat enim eram quae cillum…"
- `services.html` (~line 120): "Ut autem aut autem non a…"
- `blog.html`, `blog-details.html`, `service-details.html`, `portfolio-details.html`: Lorem ipsum passages.
- **Needed:** real copy for each.

### B3. Unsupported medical claims on the homepage (High, legal/regulatory risk)
- "A natural antibiotic (Lauric acid)… helps the body combat a wide spectrum of bacteria and viruses."
- "…the oil is high in MCTs help lower the risk of heart disease."
- "Alzheimer's sufferers can utilize the ketones…"
- "Endometriosis diet friendly chocolate… suitable for those trying to follow the diet for endometriosis"
- **Needed:** remove, or replace with sourced, reviewed wording. Health claims about a food product should not go live as written.

### B4. Other copy problems on the homepage (Medium)
- "Examples add sparkling at fruits" (feature list, ~line 245).
- "Grown in Indonesia using sustainable farming practices sourced from the organic coconut." Grammar and meaning are unclear.
- "100% Indonesia coffee beans, sourced directly from farmers" and "organic" labels: confirm these are accurate claims before publishing.
- "Garlic… Click our products." is a dead-end CTA. It has two stretched links.

### B5. Dead or wrong links (Medium)
- TikTok icon in the footer on every page: `<a href="">` links to the current page.
- Team page (`team.html`): the Instagram icons for each member link to `#`.
- LinkedIn icon points to `https://shorturl.at/lfs4B`, a shortener. Replace it with the company's real LinkedIn URL, or remove the icon.

### B6. Accessibility (Medium)
- The mobile menu button is an `<i class="mobile-nav-toggle">` element, not a `<button>`. It cannot be reached or activated with a keyboard, and it has no accessible name.
- Team photos and other content images still use `alt=""` on the inner pages.

### B7. Inconsistent navigation (Low)
- The Blog link is commented out in the nav, but `blog.html` and `blog-details.html` exist. Decide whether they are public.
- The homepage newsletter form is commented out, but the footer newsletter forms on other pages are live and submit to the broken handler (see B1).

### B8. Template leftovers (Low)
- `contact.html` still has the comment "Purchase the pro version with working PHP/AJAX contact form: [buy-url]". Remove it with the template licence comments before launch.
- `<title>` is still the default on inner pages. Give each page its own title and description.

### B9. Live site vs repository (Info)
- The live site serves clean URLs (`/services`, `/team`). The repo uses `services.html`. Either the host rewrites `.html`, or the live build differs from this repo. Confirm which is deployed, because the repo is the source of truth for the redesign.
- Images referenced only in HTML comments (portfolio `app-2.jpg`, `books-1.jpg`, team `team-2.jpg`, `team-5.jpg`) return 404, but no visitor sees them.

## Verification
- All 11 pages render in Chromium (Playwright, local server) with no page errors. The one 404 found during that run (garlic image on `portfolio-details.html`) is fixed as A11.
- Homepage checked at 1280px and 390px.
- Of the 404s found on the live site, only `about.jpg` is an active reference (fixed in A6). The others sit inside HTML comments.
- `forms/*.php` were not executed, because the PHP library and a mail server are not available in this sandbox.
