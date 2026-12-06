# Graduation website — setup (about 10 minutes)

Files: `index.html` (the site), `graduate.webp` (edited photo), `google-apps-script.gs` (RSVP collector).

## 1. Add his name (optional)
Open `index.html`, scroll to `const CONFIG` near the bottom, and fill in `graduateName` (and `degree` if you like).

## 2. Connect RSVPs to a Google Sheet (free)
1. Create a new Google Sheet (sheets.new). Name it "Graduation RSVPs".
2. Extensions → Apps Script. Delete the sample code and paste everything from `google-apps-script.gs`. Save.
3. Deploy → New deployment → gear icon → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click Deploy, authorize with your Google account (click "Advanced → Go to project" if warned).
5. Copy the **Web app URL** (ends in `/exec`) and paste it into `rsvpEndpoint` in `index.html`.

Every RSVP now appears as a new row in the "RSVPs" tab: time, name, contact number, Yes/No, guests, total people.

## 3. Host on Vercel (free, no domain needed)
**Easiest (no Git):**
1. Sign in at vercel.com (GitHub/Google).
2. Install the CLI: `npm i -g vercel`, then in this folder run `vercel --prod`.
   You'll get a link like `https://grad-2026.vercel.app`.

**Or with GitHub:** push this folder to a repo → vercel.com → Add New → Project → import the repo → Deploy (no build settings needed).

To rename the link: Vercel project → Settings → Domains → edit the `*.vercel.app` name (e.g. `rahul-graduation.vercel.app`).

## Test
Submit one RSVP yourself and check the sheet. If edits to the script don't show up, use Deploy → Manage deployments → Edit → New version.

## 4. Share on WhatsApp
1. In `index.html`, replace both `YOUR-SITE.vercel.app` (in the `og:url` and `og:image` tags near the top) with your real Vercel address, then redeploy. WhatsApp will now show the `og-card.jpg` preview card whenever the link is pasted.
2. Open `whatsapp-message.txt`, put your real address in the link, and send it along with the `Graduation-Invite-WhatsApp.jpg` card.
3. The link ends in `#rsvp`, so tapping it opens the website with the RSVP form already open.
Guests can also forward the invite using the "Share on WhatsApp" button on the site — it picks up the site's address automatically.
