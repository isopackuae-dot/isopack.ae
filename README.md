# Isopack website — how to put this live (free, no monthly/annual fees)

This is a complete, working website: homepage, product catalog, product pages
with a "Get a Quote" form, and a contact page. It also has a built-in admin
panel at `/admin` where you can add products, photos, and edit contact info
without touching code.

Everything below uses only free tiers — GitHub (free) and Netlify (free) —
with no subscription cost, ever, for a site this size.

## Part 1 — Put the code on GitHub (5 minutes)

1. Go to https://github.com and create a free account if you don't have one.
2. Click **New repository**. Name it `isopack-website`. Keep it **Public** or
   **Private**, either is fine. Click **Create repository**.
3. On the new repo's page, click **uploading an existing file**.
4. Drag in every file and folder from this project (keep the folder
   structure: `admin/`, `css/`, `data/`, `images/`, `js/`, plus the `.html`
   files at the top level).
5. Click **Commit changes**.

## Part 2 — Deploy it on Netlify (5 minutes, free forever)

1. Go to https://netlify.com and sign up free (you can sign up using your
   GitHub account, which makes step 3 easier).
2. Click **Add new site → Import an existing project**.
3. Choose **GitHub** and select your `isopack-website` repository.
4. Leave all build settings blank/default (this site has no build step) and
   click **Deploy**.
5. Netlify gives you a free address like `isopack.netlify.app` — your site is
   now live there.

## Part 3 — Connect isopack.ae (free)

1. In Netlify, open your site → **Domain management** → **Add a domain** →
   enter `isopack.ae`.
2. Netlify will show you either a set of DNS records to add, or offer to be
   your DNS host directly. The simplest option: let Netlify manage DNS — it
   gives you nameservers to paste into wherever you bought isopack.ae
   (its registrar's dashboard, under "Nameservers" or "DNS settings").
3. If you'd rather keep DNS at your current registrar, add the **A record**
   and **CNAME record** Netlify shows you there instead.
4. DNS changes can take a few hours to fully activate. Netlify also gives you
   free HTTPS (the padlock) automatically once it's connected — no extra
   charge.

## Part 4 — Turn on the admin panel (10 minutes, one-time)

The admin panel (`yoursite.com/admin`) needs two free Netlify features
turned on:

1. In Netlify: **Site configuration → Identity → Enable Identity.**
2. Still under Identity, click **Registration** and set it to
   **Invite only** (so random people can't sign up as admins).
3. Go to **Identity → Services → Git Gateway** and click **Enable Git
   Gateway**. This lets the admin panel save your changes back to GitHub
   automatically.
4. Go to the **Identity** tab (top of the Netlify site dashboard, not
   settings) and click **Invite users** — invite your own email address.
5. Check your email, accept the invite, set a password.
6. Now go to `https://isopack.ae/admin` (or your `.netlify.app` address if
   the domain isn't connected yet), log in, and you'll see **Products** and
   **Site Settings** — plain forms for adding products, photos, specs, and
   updating your phone/email/WhatsApp.

## Part 5 — Turn on the quote forms (2 minutes, free)

Netlify Forms is automatically detected — no setup needed. After your first
deploy, submissions from the "Get a Quote" and "Contact" forms will appear
under your site's **Forms** tab in Netlify. From there you can:
- Read submissions directly, or
- Go to **Forms → Form notifications** and add an email notification so
  every quote request lands straight in your inbox, free, up to a generous
  monthly limit that a small business site won't come close to hitting.

## Editing content day-to-day

Once set up, you (or anyone you invite) never need to touch code again:
- **Add a product** → `/admin` → Products → add a new row: name, category,
  photos, description, specs.
- **Change phone/email/WhatsApp** → `/admin` → Site Settings.
- Every save automatically re-publishes the live site within about a minute.

## What's already built in

- Homepage, full product catalog with category filters, individual product
  pages, and a contact page.
- A "Get a Quote" form on every product page that pre-fills the product name.
- A distinct visual identity (kraft paper + ink black + a spot teal, with a
  print "registration mark" motif) rather than a generic template look.
- Fully responsive down to mobile.
