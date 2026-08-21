# DEPLOY.md — putting this site online

Written for someone who has never used Netlify. Follow it top to bottom. The whole thing takes
about 30 minutes, most of which is waiting for DNS.

---

## Before you start: who owns what

**Technowizteam owns the Netlify account.** Every pilot site sits under a single Netlify team
belonging to Technowizteam Solutions, and Technowizteam bills each end client the J$10,000/month
care plan.

> **Do not deploy any of this under a personal or third-party account "just to test."** Moving a
> live site with a connected domain later means re-issuing the SSL certificate and a window of
> downtime for the client.

Set it up in this order, **before the first deploy**:

1. Create the GitHub repository under a **Technowizteam** GitHub account or organisation — not a
   personal one.
2. Create the Netlify team under `technowizteam@gmail.com`, on the **Pro** tier. Pro gives you
   unlimited members, one shared credit pool across every client site, and the headroom to absorb a
   client whose traffic suddenly spikes. The free tier's credit metering will throttle a site at
   the worst possible moment.
3. Name every site in Netlify as `client-{businessname}` so the dashboard stays readable once there
   are ten of them.
4. Register each end client's domain **in that client's business name**, with Technowizteam as the
   technical contact. The client owns their domain; Technowizteam manages it. Put this in writing
   in the care-plan agreement — it is the single thing that stops a hosting relationship turning
   sour.
5. Write the exit path into the care-plan agreement too (see [If a client leaves](#if-a-client-leaves)
   at the end of this file).

Because the same team hosts every pilot site, the marginal cost of one more client is close to
zero. The J$10,000/month is buying Technowizteam's time on updates, backups, monitoring and
support — not server space. Keep it worded that way in every conversation and on every invoice.

---

## 1. Push the repository to GitHub

Under the **Technowizteam** GitHub account, not a personal one.

```bash
git init
git add .
git commit -m "Technowizteam Solutions website"
git branch -M main
git remote add origin https://github.com/technowizteam/technowizteamsolutions.git
git push -u origin main
```

---

## 2. Create the site in Netlify

1. Go to <https://app.netlify.com> and sign in as `technowizteam@gmail.com`.
2. Click **Add new site → Import an existing project**.
3. Choose **GitHub** and authorise Netlify if it asks.
4. Pick the repository you just pushed.
5. Netlify shows build settings. Set them to:
   - **Branch to deploy:** `main`
   - **Build command:** *leave completely empty*
   - **Publish directory:** `.`
6. Click **Deploy site**.

That is it. There is no build step — Netlify copies the files up as they are. In about 30 seconds
you get a temporary address like `random-name-123456.netlify.app`. Open it and check the site
looks right.

7. Rename the site to something readable: **Site configuration → Change site name**.

---

## 3. Connect the domain

1. **Domain management → Add a domain** → type `technowizteamsolutions.com` → **Verify**.
2. Netlify then offers you two ways to point the domain at it. Pick one:

   **Option A — Netlify DNS (easier).** Netlify gives you four nameservers that look like
   `dns1.p03.nsone.net`. Log in to wherever the domain was bought (GoDaddy, Namecheap, etc.), find
   the nameserver settings, and replace what is there with Netlify's four. Save.

   **Option B — keep your existing DNS.** Netlify shows you the records to add at your registrar:
   an `A` record for the bare domain pointing at Netlify's load balancer, and a `CNAME` for `www`
   pointing at your `.netlify.app` address. Add them exactly as shown.

3. Wait. DNS changes usually take 10–60 minutes, occasionally up to 24 hours. Netlify's domain
   page shows a green tick when it can see the change.

---

## 4. Turn on HTTPS

1. **Domain management → HTTPS.** Netlify provisions a free Let's Encrypt certificate
   automatically once DNS resolves. This usually takes under an hour.
2. When the certificate says *Active*, switch on **Force HTTPS**. Every visitor is now redirected
   to the secure address.

Do not skip this. The site sends `Strict-Transport-Security` headers (set in `netlify.toml`), and
browsers will refuse an insecure connection once they have seen that header.

---

## 5. Set up the forms

The site has three forms: `lead-magnet`, `pilot-consultation` and `general-contact`.

1. Go to **Forms** in the Netlify sidebar. It may say "No forms yet" — that is normal.
2. Netlify only registers a form after it has seen a real submission on the live site. Open the
   live site and submit each of the three forms once with your own details:
   - `/resources/` — either download form
   - `/pilot/#book` — the consultation form
   - `/contact/` — the contact form
3. Refresh the Forms page. All three should now be listed, with your test submissions inside.
4. Delete your test submissions so the client's inbox starts clean.

### Email notifications (do this — otherwise nobody is told when a lead arrives)

1. **Forms → Form notifications → Add notification → Email notification.**
2. **Event to listen for:** New form submission
3. **Email to notify:** `technowizteam@gmail.com`
4. **Form:** repeat this for all three forms, or leave it set to "Any form" to cover everything.
5. Save, then submit one more test to confirm the email actually arrives. Check the spam folder
   the first time.

### Spam

Every form already has a honeypot field (`bot-field`) that catches most bots silently. If spam
still gets through, turn on **Forms → Spam filtering → reCAPTCHA** in the Netlify UI.

### Auto-responder with the PDF attached (optional, later)

Today the visitor gets the guide from the `/thanks/` page, which carries the download link, and
Technowizteam gets an email for every submission. That is enough for the pilot.

If you later want the guide emailed to them automatically, there is a stub ready at
`netlify/functions/send-blueprint.js`. It is **not wired up** and nothing calls it. The file's
header comment lists the six steps to enable it, including where to put the API key
(**Site configuration → Environment variables**, never in the repository).

---

## 6. Every future change

```bash
# edit a file
git add .
git commit -m "Update the pilot price"
git push
```

Netlify sees the push and redeploys in about 30 seconds. There is nothing else to click.

If a change does not appear, check **Deploys** in Netlify — the most recent deploy will show
either *Published* or an error.

---

## Checklist before you tell the client it is live

- [ ] The domain resolves at both `technowizteamsolutions.com` and `www.technowizteamsolutions.com`
- [ ] The padlock shows in the browser and **Force HTTPS** is on
- [ ] All three forms appear under **Forms** and email notifications are set to `technowizteam@gmail.com`
- [ ] A test submission arrives in the inbox
- [ ] The phone number and email are correct on every page and are tappable on a phone
- [ ] The pilot slot counter in `assets/js/main.js` shows a number you can honour
- [ ] The logo files in `assets/brand/` are the real artwork, not the generated placeholders
- [ ] The two PDFs in `assets/downloads/` are the real guides, not the placeholders
- [ ] Placeholder media has been reviewed with `?media=debug` — see `MEDIA-SWAP.md`
- [ ] The testimonial section still says *"Client testimonial to be added after launch."* — it must,
      until real clients have launched and given permission
- [ ] `/sitemap.xml` opens and lists all eight public pages
- [ ] Submit the sitemap in [Google Search Console](https://search.google.com/search-console)

---

## If a client leaves

The exit is clean, and saying so up front is a selling point. Two options, client's choice:

1. **Transfer the Netlify site to their own team.** In Netlify: *Site configuration → General →
   Transfer site*. They take over billing; the site never goes down.
2. **Hand over the repository.** Transfer the GitHub repo to them, or send them a zip of the files.
   They can deploy it to any host — there is no build step and no lock-in.

Either way their **domain stays theirs**, because it was registered in their business name from
day one. Give 30 days' notice both ways, as written into the care-plan agreement and the
[terms page](/terms/).
