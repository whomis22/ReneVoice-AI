# ReneVoice AI website

The ReneVoice AI website. `index.html` is the homepage (the Studio style), `portfolio/` holds the example sites, and `styles/` holds the source for the homepage and the two styles that weren't picked.

## Before going live

The email is currently a temporary Gmail address (`22intheshade@gmail.com`). To change it, edit `email` in the `CONFIG` block of `styles/src/core.js` and run `python3 styles/build.py`.

Open `styles/src/core.js` and fill in the `CONFIG` block at the top, then run `python3 styles/build.py` to rebuild `index.html`. (Quick option: edit the same `CONFIG` block inside `index.html` directly, but it will be overwritten the next time someone runs the build.)

| Setting | What it is |
|---|---|
| `email` | Where enquiries go, shown on the page |
| `address` | Business address, shown in the footer |
| `org` | Company registration number |
| `booking` | Booking page for 15-minute calls (Calendly, Cal.com…). Leave empty to hide the button |
| `formspree` | Your Formspree form endpoint. Leave empty and the form opens the visitor's email app instead |
| `linkedin` | Founder's LinkedIn profile |

### Contact form (Formspree)

1. Sign up free at https://formspree.io with the email you want enquiries sent to.
2. Create a new form and copy its endpoint (`https://formspree.io/f/xxxxxxx`).
3. Paste it into `CONFIG.formspree`.
4. Send a test enquiry from the live site and confirm it in your inbox (the first one asks you to verify).

## Deploy for free

All three options give free HTTPS and a custom domain. Pick one.

**Netlify (easiest)**
1. Go to https://app.netlify.com and sign in with GitHub.
2. Add new site → Import an existing project → pick `ReneVoice-AI`.
3. Leave build command empty and publish directory as `/`. Deploy.
4. Domain management → Add your domain and follow the DNS steps.

**Cloudflare Pages** (best if your domain's DNS is already on Cloudflare)
1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. Pick the repo, framework preset "None", build command empty, output directory `/`.
3. Custom domains → Set up a custom domain.

**Vercel**
1. https://vercel.com/new → Import the GitHub repo.
2. Framework preset "Other", no build command. Deploy.
3. Settings → Domains → add your domain.

Every push to `main` redeploys the site automatically.
