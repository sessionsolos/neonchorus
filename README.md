# Neon Chorus — Site Redesign

> Authentic creation in an artificial era.

A complete redesign of [neonchorus.com](https://www.neonchorus.com/) — dark, sleek, neon-lit. Positions Neon Chorus as a boutique digital marketing studio: content strategy, brand marketing, social video, SEO + GEO, performance, and advisory — for brands ranging from indie founders to the Fortune 500. Built so it can drop into Wix's Developer Mode (Velo) at three different levels of depth, depending on how much you want to rebuild natively versus embed.

## What's in this repo

```
.
├── index.html              # Standalone redesigned home page
├── work.html               # Standalone "Our Work"
├── about.html              # Standalone "About"
├── contact.html            # Standalone "Contact" + form
├── assets/
│   ├── css/styles.css      # Full design system (tokens, components, layouts)
│   └── js/main.js          # Reveal-on-scroll, sticky nav, mobile menu, form
├── wix/
│   ├── masterPage.js       # Velo: site-wide nav, scroll, mobile menu
│   ├── pages/
│   │   ├── home.js
│   │   ├── work.js
│   │   ├── about.js
│   │   └── contact.js
│   ├── backend/
│   │   └── contact.jsw     # Inquiry submission via wix-crm-backend
│   ├── embeds/
│   │   ├── hero-embed.html     # Drop-in HTML iframe widgets
│   │   ├── marquee-embed.html
│   │   └── cta-embed.html
│   ├── custom-elements/
│   │   └── neon-hero.js    # <neon-hero> Web Component
│   └── wix-studio.css      # Site CSS to paste into Wix Studio's CSS panel
└── INTEGRATION.md          # Step-by-step Wix Developer Mode setup
```

## Preview the design

Open `index.html` in any browser — the whole site is static and self-contained. No build step.

```bash
# Mac / Linux
open index.html
# or run a quick local server
python3 -m http.server 8000
# → http://localhost:8000
```

## Three ways to ship this on Wix

You don't have to pick one — most Neon Chorus pages will end up using a mix.

### 1. Quick embed (fastest, lowest control)
Use `wix/embeds/*.html` — paste into Wix's **Embed HTML / iframe** widget. Self-contained, no Velo required, looks identical to the standalone site.

### 2. Custom Element (medium effort, scoped styling)
Host `wix/custom-elements/neon-hero.js` on a CDN or in the site's Public folder, then add a **Custom Element** widget pointing to it. Pass content via attributes. Shadow DOM keeps it out of Wix's CSS chaos.

### 3. Native Wix Studio + Velo (most effort, fully integrated)
Build the layout natively in Wix Studio, paste `wix/wix-studio.css` into the Site CSS panel, and wire up `wix/masterPage.js` + `wix/pages/*.js` for behavior. This is how you'd ship the long-term version — every section editable in the Wix UI, animations and form handling in Velo.

See **[INTEGRATION.md](./INTEGRATION.md)** for step-by-step instructions.

## Design system at a glance

| Token | Value |
|---|---|
| Primary background | `#05060a` (deep ink) |
| Foreground | `#f4f5fa` |
| Neon cyan | `#00f0ff` |
| Neon magenta | `#ff2fa8` |
| Violet | `#8b5cf6` |
| Display font | Space Grotesk (500 / 600) |
| Body font | Inter (400 / 500) |
| Mono / eyebrow | JetBrains Mono (500) |
| Radius | 8 / 14 / 24 / 36 px |
| Container width | 1240 px |

The hero gradient is `linear-gradient(135deg, #00f0ff 0%, #8b5cf6 50%, #ff2fa8 100%)` — used on the accent line in the headline, on primary buttons, and on the gradient text class.

## Pages

- **Home** — Hero, capability marquee, six-up service grid (Content / Brand / Social / SEO + GEO / Performance / Advisory), manifesto quote, four-stat strip, four-step process, four-card work preview (Mutual of Omaha, LovelySkin, CompanyCam, Rivals.com), gradient CTA, footer.
- **Our Work** — Filter pills (Content / Brand / Social / SEO+GEO / Performance), eight-card asymmetric grid with real past partners, gradient CTA.
- **About** — Story split (visual + copy), three-up values, two-up co-founder grid, CTA.
- **Contact** — Two-column layout: studio info on the left, full inquiry form on the right (name, email, project type, budget, message).

All pages share the sticky-blur nav, the noise-grain backdrop, and the section-of-eyebrow + heading + lede pattern.
