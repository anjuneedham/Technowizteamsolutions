# Technowizteam Solutions — website

The marketing website for **Technowizteam Solutions**, a Jamaican software and web development
company. Static HTML, CSS and vanilla JavaScript. No framework, no build step, no dependencies.

**Live at:** https://www.technowizteamsolutions.com
**Tagline:** *Elevating Possibilities, One Byte at a Time.*

---

## What this site is for

It has one job: turn a Jamaican business owner who does not yet have a website into either

1. a **free blueprint download**, or
2. a **booked consultation** for the pilot offer — a J$60,000 website build plus J$10,000/month
   hosting and care.

Every page is written for that person: someone reading on a phone, on data, who is not sure a
website is worth the money.

---

## Running it locally

There is nothing to install and nothing to compile. You need any static file server, because the
pages link to each other with absolute paths (`/pilot/`, `/assets/css/styles.css`) which do not
resolve when you open the files straight from your hard drive.

```bash
# Python (already on macOS and Linux)
python3 -m http.server 8000

# or Node
npx serve .
```

Then open <http://localhost:8000>.

To preview it exactly as Netlify will serve it — redirects, headers, forms and all:

```bash
npm install -g netlify-cli
netlify dev
```

---

## Layout of the repository

```
/
├── index.html               Home — the pilot offer pitch, top to bottom
├── pilot/index.html         The pilot offer in full: inclusions, pricing, FAQ, booking form
├── services/index.html      The wider service menu
├── resources/index.html     The two free PDF blueprints, each behind an email form
├── about/index.html         Who Technowizteam is, the process, the guarantee
├── contact/index.html       Form + WhatsApp + phone + email
├── thanks/index.html        Post-download thank-you (noindex)
├── thanks-booking/index.html Post-enquiry thank-you (noindex)
├── privacy/index.html       Privacy policy
├── terms/index.html         Terms of service
├── 404.html                 Custom 404
├── netlify.toml             Hosting config: publish dir, redirects, security headers
├── robots.txt               Allows everything except the two thank-you pages
├── sitemap.xml              All eight public pages
├── site.webmanifest         Icons and colours for phone home screens
├── favicon.ico
├── DEPLOY.md                Step-by-step deployment, written for a first-time Netlify user
├── MEDIA-SWAP.md            How to replace any picture or video on the site
└── assets/
    ├── css/styles.css       The entire stylesheet
    ├── js/main.js           The entire script
    ├── brand/               Logo (light + white), favicons
    ├── fonts/               Montserrat + Inter, self-hosted, subset to latin
    ├── media/               Every picture and video, named by slot id
    └── downloads/           The two blueprint PDFs
```

---

## Editing the copy

All the text lives directly in the HTML files. Open the page, find the sentence, change it, save,
push. There is no CMS, no template layer, and nothing to rebuild.

The one thing to keep consistent: the header and footer are repeated in every page file. If you
change a nav link or a phone number, change it in **all eleven** HTML files. A find-and-replace
across the folder is the safe way to do it.

### Things that must stay accurate

| What | Value |
|---|---|
| Phone | `+1 876-810-1269` — always a real `tel:` link |
| Email | `technowizteam@gmail.com` — always a real `mailto:` link |
| Build price | `J$60,000` |
| Care plan | `J$10,000` per month |
| Prepay 3 months | `J$28,500` (save `J$1,500`) |
| Prepay 6 months | `J$54,000` (save `J$6,000`) |
| Prepay 12 months | `J$96,000` (save `J$24,000`) |

**Never publish an invented testimonial, client name, client logo or statistic.** The proof strip
on the home page is deliberately filled with placeholder text and carries a code comment saying so.
It stays that way until real pilot clients have launched and given permission.

---

## The pilot slot counter

The counter that reads `PILOT SLOTS REMAINING: 10 of 10` is driven by a single number at the top of
`assets/js/main.js`:

```js
var PILOT_SLOTS_REMAINING = 10;
```

Change that number as slots fill, and every counter on the site updates. **Never let it show a
number you cannot honour.** When it reaches `0`, the counter automatically switches to
*"Pilot programme full — join the waitlist"*, the call-to-action buttons change to
*"Join the waitlist"*, and the consultation form changes its subject line to match.

There are no countdown timers and nothing decrements on its own. The number is honest because a
person sets it.

---

## Forms

Three [Netlify Forms](https://docs.netlify.com/forms/setup/), all of which work without JavaScript:

| Form name | Where | Goes to |
|---|---|---|
| `lead-magnet` | `/resources/` | `/thanks/?doc=…` |
| `pilot-consultation` | `/pilot/#book` | `/thanks-booking/` |
| `general-contact` | `/contact/` | `/thanks-booking/` |

Each has a hidden `form-name` field, a honeypot (`bot-field`) for spam, and inline client-side
validation that is a convenience only — if the JavaScript fails, the form still submits and
Netlify still validates it.

Submissions appear under **Netlify → Forms**. See `DEPLOY.md` for turning on email notifications.

---

## Media

Every picture and video in `assets/media/` today is a **brand-built placeholder**. Replacing them
is a file-copy job, not an HTML job — see **MEDIA-SWAP.md** for the full table and instructions.

Add `?media=debug` to any page address to outline and label every media slot on that page.

---

## Analytics

No tracker is installed. Every page has a marked, empty block in its `<head>`:

```html
<!-- ANALYTICS -->
<!-- Paste the GA4 or Plausible snippet here, on every page. -->
<!-- /ANALYTICS -->
```

Paste the snippet into all eleven pages when the client decides which one they want, and update
the cookies section of `/privacy/` at the same time — the privacy policy currently states that
nothing is tracked.

---

## How it is built

| Decision | Choice |
|---|---|
| Framework | None. HTML5, CSS3, vanilla ES6 |
| CSS | One `styles.css`, CSS custom properties for every brand token |
| JS | One `main.js`, progressive enhancement only — the site works fully with JS disabled |
| Fonts | Self-hosted Montserrat (headings) + Inter (body), variable, subset to latin, ~40 KB total |
| Icons | Inline SVG. No icon library |
| Forms | Netlify Forms |
| Analytics | None yet — a marked placeholder block in every `<head>` |

Browser support: last two versions of Chrome, Safari, Firefox and Edge, plus iOS Safari 15+.

### Accessibility

Semantic landmarks, one `<h1>` per page, a skip-to-content link as the first focusable element,
visible focus rings everywhere, real `<label>` elements on every input, and a focus-trapped mobile
menu that closes on Escape. `--tw-silver` fails contrast on white and is used only for dividers,
large display numerals and decoration — readable secondary text uses `--tw-ink-muted`.

The FAQ accordions are native `<details>`/`<summary>`, so they open and close without JavaScript.

---

## Deploying

See **DEPLOY.md**. In short: push to GitHub, connect the repo in Netlify, publish directory `.`,
no build command.
