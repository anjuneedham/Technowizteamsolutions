# MEDIA-SWAP.md — how to change a picture or video on this site

**To change a picture or video on the site:** find the file in `assets/media/` with the same
name as the slot below, and replace it with your own file — keep the same file name and the
same shape (width × height). Push the change and Netlify rebuilds the site automatically.

You do not need to touch any HTML. The filename *is* the slot. Nothing else has to change.

---

## The 60-second version

1. Open the `assets/media/` folder in this repository.
2. Find the file named after the slot you want to change — for example `team-photo.jpg`.
3. Replace it with your own picture, **saved under exactly the same file name**.
4. Do the same for the `.webp` copy of that file if there is one (see "Two files per picture" below).
5. Commit and push. The site updates itself in about 30 seconds.

## Two files per picture

Every picture is stored twice, so the site loads fast on mobile data:

- `slot-name.webp` — the modern, smaller file most phones will download
- `slot-name.jpg` — the fallback for older browsers

Replace **both**, or the fallback will still show the old picture on some devices. Any free
converter (Squoosh.app, for example) will make a `.webp` from your `.jpg` in one click.

## Keep the shape

Use the same width × height listed below — or at least the same proportions (a 1200×800 photo
can be replaced by a 1800×1200 one, because both are 3:2). If the shape changes, the layout will
crop your picture rather than break, but the crop may not be where you want it.

## Check your work

Add `?media=debug` to the end of any page address — for example
`https://www.technowizteamsolutions.com/?media=debug` — and every picture and video on that page
is outlined with a dashed line and labelled with its slot name. Use it to see at a glance which
slots still hold placeholder art.

## Rules for whoever replaces these

- **Never publish an invented testimonial, client logo or statistic.** The three client logos and
  three testimonial avatars on the home page must stay as placeholders until real pilot clients
  have launched and given permission.
- Photographs should be your own, or licensed for commercial use (Pexels and Unsplash are both
  free for commercial use with no attribution required).
- Keep files small. Aim under 300 KB per picture; the whole home page should stay under 1.2 MB.

---

## Every media slot on this site

| Slot id | Page | Type | Dimensions | Files to replace | Stock search term | Replace with |
|---|---|---|---|---|---|---|
| `hero-video` | Home | video | 1920×1080 | `hero-video.mp4` + `hero-video-poster.jpg` | "small business owner phone laptop" | Founder/office b-roll |
| `hero-video-poster` | Home | image | 1920×1080 | `hero-video-poster.webp` + `hero-video-poster.jpg` | same as hero-video | First frame of real b-roll |
| `problem-visual` | Home | image | 1200×900 | `problem-visual.webp` + `problem-visual.jpg` | "phone social media notification" | Optional |
| `pdf-mockup` | Home | image | 1000×750 | `pdf-mockup.webp` + `pdf-mockup.jpg` | render from the real PDFs | Real PDF mockup |
| `pdf-cover-1` | Resources, Thanks | image | 600×850 | `pdf-cover-1.webp` + `pdf-cover-1.jpg` | page 1 of Social-to-Sale PDF | Real cover |
| `pdf-cover-2` | Resources, Thanks | image | 600×850 | `pdf-cover-2.webp` + `pdf-cover-2.jpg` | page 1 of Digital Sovereignty PDF | Real cover |
| `client-logo-1` | Home | image | 320×120 | `client-logo-1.webp` + `client-logo-1.jpg` | grey placeholder marks | Real client logos |
| `client-logo-2` | Home | image | 320×120 | `client-logo-2.webp` + `client-logo-2.jpg` | grey placeholder marks | Real client logos |
| `client-logo-3` | Home | image | 320×120 | `client-logo-3.webp` + `client-logo-3.jpg` | grey placeholder marks | Real client logos |
| `service-1` | Services | image | 1200×800 | `service-1.webp` + `service-1.jpg` | "web development" | Real project screenshots |
| `service-2` | Services | image | 1200×800 | `service-2.webp` + `service-2.jpg` | "e-commerce packaging" | Real project screenshots |
| `service-3` | Services | image | 1200×800 | `service-3.webp` + `service-3.jpg` | "mobile app screen" | Real project screenshots |
| `service-4` | Services | image | 1200×800 | `service-4.webp` + `service-4.jpg` | "software dashboard" | Real project screenshots |
| `service-5` | Services | image | 1200×800 | `service-5.webp` + `service-5.jpg` | "IT consultation meeting" | Real project screenshots |
| `process-1` | Home, Pilot | image | 800×600 | `process-1.webp` + `process-1.jpg` | "planning meeting" | Real process photos |
| `process-2` | Home, Pilot | image | 800×600 | `process-2.webp` + `process-2.jpg` | "designer screen" | Real process photos |
| `process-3` | Home, Pilot | image | 800×600 | `process-3.webp` + `process-3.jpg` | "code editor" | Real process photos |
| `process-4` | Home, Pilot | image | 800×600 | `process-4.webp` + `process-4.jpg` | "website launch" | Real process photos |
| `team-photo` | About | image | 1600×900 | `team-photo.webp` + `team-photo.jpg` | "professional team office" | Real team photo |
| `testimonial-avatar-1` | Home | image | 200×200 | `testimonial-avatar-1.webp` + `testimonial-avatar-1.jpg` | neutral avatar | Real client photos |
| `testimonial-avatar-2` | Home | image | 200×200 | `testimonial-avatar-2.webp` + `testimonial-avatar-2.jpg` | neutral avatar | Real client photos |
| `testimonial-avatar-3` | Home | image | 200×200 | `testimonial-avatar-3.webp` + `testimonial-avatar-3.jpg` | neutral avatar | Real client photos |
| `og-image` | All | image | 1200×630 | `og-image.webp` + `og-image.jpg` | brand-built | Brand-built card |

---

## Also replaceable, but not in `assets/media/`

| File | What it is | Notes |
|---|---|---|
| `assets/brand/technowizteam-logo.svg` | Header + footer logo lockup | **Placeholder — required replacement.** Generated from the brand colours, not the supplied artwork. Swap in the real logo file, keeping the file name. A `.png` of the same name sits beside it as a fallback. |
| `assets/brand/technowizteam-logo-white.svg` | White logo, used on the dark footer | **Placeholder — required replacement.** |
| `assets/brand/technowizteam-logo-full.svg` | Logo with the strapline underneath | For print, letterheads and social avatars. Not used on the site. |
| `assets/brand/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Browser tab and phone home-screen icons | Regenerate from the real TWS mark. |
| `assets/downloads/social-to-sale-blueprint.pdf` | The Social-to-Sale Blueprint | **Placeholder — required replacement.** Stand-in so the download flow can be tested. Replace with the real 10-page guide, same file name. |
| `assets/downloads/digital-sovereignty-blueprint.pdf` | The Digital Sovereignty Blueprint | **Placeholder — required replacement.** Replace with the real 7-page guide, same file name. |
| `assets/media/hero-video.vtt` | Captions for the hero video | The hero video is decorative and has no speech. If you replace it with footage that does, replace this file with a real transcript. |

## Status of what is in the repository today

Every file in `assets/media/` today is a **brand-built placeholder**, generated from the
Technowizteam colours and typefaces. None of it is a photograph, and none of it shows a real
person, a real client or a real project. Two of them are close to final and may not need
replacing at all:

- `og-image` — the social sharing card. Brand-built by design; replace only if the branding changes.
- `pdf-cover-1` / `pdf-cover-2` — cover art matching the real guide titles. Replace with the actual
  first page of each PDF when the real guides are finalised.
