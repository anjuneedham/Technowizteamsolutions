/**
 * send-blueprint.js — STUB. NOT WIRED UP. Nothing calls this today.
 * ---------------------------------------------------------------------------
 * The site does not need this function to work. Today the flow is:
 *
 *   1. Someone submits the lead-magnet form on /resources/.
 *   2. Netlify Forms stores the submission and emails technowizteam@gmail.com.
 *   3. The visitor lands on /thanks/?doc=... which carries the download link.
 *
 * That is enough for the pilot. Use this file only if you later decide the
 * visitor should ALSO receive an automatic email with the PDF attached or
 * linked — for example because people are closing the /thanks/ page before
 * downloading, or because you want the guide sitting in their inbox.
 *
 * TO TURN IT ON (roughly 30 minutes of work):
 *
 *   1. Pick a transactional email provider — Resend, SendGrid, Postmark and
 *      Mailgun all have a free tier that covers this volume.
 *   2. Add the API key in the Netlify UI:
 *      Site configuration > Environment variables > Add a variable
 *        Key:   EMAIL_API_KEY
 *        Value: (the key from your provider)
 *      Never commit the key to this repository.
 *   3. Install the provider's SDK, or use fetch() as sketched below.
 *   4. Connect it to the form. Netlify fires an event when a form is
 *      submitted, so rename this file to `submission-created.js` — Netlify
 *      calls that name automatically on every verified form submission.
 *   5. Test with a real submission, then check the function log under
 *      Netlify > Logs > Functions.
 *
 * Docs: https://docs.netlify.com/functions/overview/
 *       https://docs.netlify.com/forms/notifications/
 */

// TODO: not wired up. See the header comment above before enabling.

const GUIDES = {
  'social-to-sale': {
    title: 'The Social-to-Sale Blueprint',
    url: 'https://www.technowizteamsolutions.com/assets/downloads/social-to-sale-blueprint.pdf'
  },
  'digital-sovereignty': {
    title: 'The Digital Sovereignty Blueprint',
    url: 'https://www.technowizteamsolutions.com/assets/downloads/digital-sovereignty-blueprint.pdf'
  }
};

/* CommonJS on purpose. This file has no package.json declaring
   "type": "module" beside it, so `export default` would fail to bundle and take
   the whole deploy down with it — static pages included. If you switch to the
   newer function API (`export default async (request) => {}`), rename this file
   to send-blueprint.mjs at the same time. */
exports.handler = async function (event) {
  // TODO: remove this guard once the provider above is configured.
  return {
    statusCode: 501,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ok: false, reason: 'send-blueprint is a stub and is not enabled' })
  };

  // --- The shape the real implementation would take -------------------------
  //
  // const payload = JSON.parse(event.body);
  // const data = payload.payload ? payload.payload.data : payload;  // Netlify wraps it
  // const email = data.email || data['social-to-sale-email'] || data['digital-sovereignty-email'];
  // const name  = data.name  || data['social-to-sale-name']  || data['digital-sovereignty-name'] || 'there';
  // const guide = GUIDES[data.guideKey] || GUIDES['social-to-sale'];
  //
  // if (!email) {
  //   return { statusCode: 400, body: JSON.stringify({ ok: false, reason: 'no email in submission' }) };
  // }
  //
  // const res = await fetch('https://api.your-email-provider.com/v1/send', {
  //   method: 'POST',
  //   headers: {
  //     'authorization': `Bearer ${process.env.EMAIL_API_KEY}`,
  //     'content-type': 'application/json'
  //   },
  //   body: JSON.stringify({
  //     from: 'Technowizteam Solutions <technowizteam@gmail.com>',
  //     to: email,
  //     subject: `${guide.title} — your free download`,
  //     text: [
  //       `Hi ${name},`,
  //       ``,
  //       `Here is your copy of ${guide.title}:`,
  //       guide.url,
  //       ``,
  //       `If a website turns out to be the right next step, the pilot programme covers the`,
  //       `build for J$60,000: https://www.technowizteamsolutions.com/pilot/`,
  //       ``,
  //       `— Technowizteam Solutions`,
  //       `+1 876-810-1269 · technowizteam@gmail.com`
  //     ].join('\n')
  //   })
  // });
  //
  // return { statusCode: res.ok ? 200 : 502, body: JSON.stringify({ ok: res.ok }) };
};
