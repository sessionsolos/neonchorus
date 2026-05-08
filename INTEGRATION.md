# Wix Developer Mode (Velo) — Integration Guide

This guide walks through getting the redesign live on neonchorus.com via Wix's Velo platform. It assumes you're using **Wix Studio** (Wix's newer editor, which has the full CSS / Custom Element / Velo capabilities). If you're on the classic Wix Editor, switch to Wix Studio first — the editor migration is in the Wix dashboard.

---

## 0. Turn on Developer Mode (Velo)

1. Open the site in Wix Studio.
2. Top menu → **Code** → **Turn on Velo**.
3. The left sidebar gains a `</>` Code panel. That's where everything below lives.

---

## 1. Quickest path: drop-in HTML embeds

The fastest way to see the redesign live.

### A. Hero on the home page

1. In Wix Studio, open the **Home** page.
2. Add an **Embed HTML / iframe** widget. Stretch it full-width.
3. Set its mode to **Code** (not URL).
4. Paste the entire contents of `wix/embeds/hero-embed.html`.
5. Set the widget min-height to 720 px and tick "Allow scroll" off.

Repeat for the other embeds:
- `wix/embeds/marquee-embed.html` → place below the hero, ~80 px tall.
- `wix/embeds/cta-embed.html` → place near the bottom of any page, ~360 px tall.

> Note: iframe-embedded buttons can't directly navigate the parent Wix page without `target="_top"`, which is already set on the anchors in the embed code.

---

## 2. Mid path: Custom Element

For the hero specifically, the Web Component version (`wix/custom-elements/neon-hero.js`) is cleaner than an iframe — it inherits the page's scroll context and integrates better with Wix's responsiveness.

1. **Host the JS file.** Two options:
   - **Site Public folder.** In the Code panel, expand **Public & Backend** → **Public**. Right-click → **New File** → name it `neon-hero.js`. Paste the contents of `wix/custom-elements/neon-hero.js`. The file is reachable at `https://yoursite.wix.com/_partials/wix-thunderbolt/dist/clientWorker.bundle.js`-style URLs — easier is to host externally.
   - **External CDN.** Push it to a GitHub Gist + jsDelivr, or a Cloudflare Pages drop. Copy the public URL.
2. In Wix Studio, on the page, add a **Custom Element** widget (Add → Embed Code → Custom Element).
3. Set:
   - **Tag name:** `neon-hero`
   - **Source:** the URL from step 1.
4. In the right-hand panel, add attributes (each maps to a slot in the component):
   - `eyebrow` = `Digital marketing studio · Omaha, NE`
   - `line-1` = `Authentic`
   - `line-2` = `creation`
   - `line-3` = `in an`
   - `line-4` = `artificial era.`
   - `lede` = your hero paragraph
   - `cta-primary-label` = `See what we do`
   - `cta-primary-href` = `/work`
   - `cta-ghost-label` = `Start a project`
   - `cta-ghost-href` = `/contact`
5. Set the widget min-height to 720 px.

---

## 3. Long path: native Wix Studio + Velo

This is what we recommend for the final state — every text block editable in the Wix UI, every animation and form handler in Velo, no iframes.

### Step 1: Add the design system CSS

1. Code panel → **Site** → **Site CSS**.
2. Paste the entire contents of `wix/wix-studio.css`.
3. Save.

That gives you these reusable classes you can apply to any element via the right-hand panel's **Custom Class** field:
- `nc-eyebrow` — the small uppercase pill
- `nc-text-grad` — gradient-fill on text
- `nc-btn-primary` — neon gradient button
- `nc-btn-ghost` — outlined button with cyan hover
- `nc-card` — service / case-study card with hover lift
- `nc-reveal` — fade-up reveal (combine with `is-in` toggled by code)
- `is-wide` / `is-half` / `is-narrow` — column spans for the work grid

### Step 2: Set up the master page

1. Code panel → **Pages & Folders** → click the **masterPage.js** file (it controls every page).
2. Paste the contents of `wix/masterPage.js`.
3. In the editor, on the header strip, give each element these IDs (right panel → "Properties & Events"):
   - Header container → `navContainer`
   - Wordmark text → `navLogoText`
   - Each nav link → `navHomeLink`, `navWorkLink`, `navAboutLink`, `navContactLink`
   - Header CTA button → `navCtaButton`
   - Mobile burger button → `burgerButton`
   - Mobile menu container → `mobileMenuStrip`
   - Mobile menu links → `mobileHomeLink`, `mobileWorkLink`, `mobileAboutLink`, `mobileContactLink`
   - Footer year text → `footerYear`
4. Apply the `nav-link` custom class to each link so the active-state CSS hits.

### Step 3: Wire each page

For each page, paste the matching file from `wix/pages/`:
- Home → `wix/pages/home.js`
- Work → `wix/pages/work.js`
- About → `wix/pages/about.js`
- Contact → `wix/pages/contact.js`

Each file has a comment block at the top listing the **element IDs** the code expects. In the editor, build the layout natively (Wix containers, repeaters, text blocks, buttons, dropdowns, inputs) and assign those IDs.

The repeater pattern: drop in a Wix **Repeater**, design one item (with the IDs the code references — e.g., `#serviceNum`, `#serviceTitle`), and the Velo code populates the data.

### Step 4: Build the contact form backend

1. Code panel → **Public & Backend** → **Backend** → right-click → **New .jsw File** → name it `contact.jsw`.
2. Paste the contents of `wix/backend/contact.jsw`.
3. In the Wix dashboard, go to **CRM Tools → Triggered Emails** and create a triggered email with ID `neon-inquiry` (matching `TRIGGERED_EMAIL_ID` in the file). Use variables `{{name}}`, `{{email}}`, `{{project}}`, `{{budget}}`, `{{message}}` in the email body.
4. Set the recipient on the triggered email to `hello@neonchorus.com`.

That's it — submitting the form upserts a Wix CRM contact and fires the email to your inbox.

---

## 4. Match the standalone site exactly

If you want pixel-parity with `index.html`:

- **Page background:** in Wix Studio → page settings → set background color `#05060a`.
- **Body font:** site fonts → primary "Inter", display "Space Grotesk", mono "JetBrains Mono". Wix lets you upload Google Fonts directly.
- **Page padding:** sections set to vertical padding `clamp(80px, 12vw, 160px)`.
- **Container width:** 1240 px max with 24–40 px gutter.

The full set of tokens and components is defined in `assets/css/styles.css` — it's the canonical reference.

---

## 5. Going live — checklist

- [ ] Domain still pointing at Wix.
- [ ] Old pages either replaced in place or new pages set as the home page.
- [ ] Triggered email connected and tested with a real submission.
- [ ] Social links in the footer updated (currently placeholder `#`).
- [ ] Email address `hello@neonchorus.com` confirmed (or swapped for your real address).
- [ ] OG image set in Wix's site SEO panel — use a screenshot of the hero.
- [ ] Favicon updated to the Neon Chorus mark (the gradient square in the logo).
- [ ] Test on mobile — every page is built mobile-first and should breathe down to 360 px.

---

## Questions while integrating?

The `assets/css/styles.css` file is the source of truth for design tokens. If something looks off in Wix, compare to the standalone HTML pages — they're the spec.
