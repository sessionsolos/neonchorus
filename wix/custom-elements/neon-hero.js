// =============================================================================
// Neon Chorus — Custom Element <neon-hero>
//
// Wix Studio supports Custom Elements (Web Components) on Velo-enabled sites.
// To use:
//   1. Upload this file to your site's Public folder (or host it on a CDN).
//   2. In the editor, add a "Custom Element" widget to the page.
//   3. Set the source to this file's URL and the tag name to "neon-hero".
//   4. Optionally pass attributes:
//        eyebrow="Digital marketing studio · Omaha, NE"
//        line-1="Authentic" line-2="creation" line-3="in an" line-4="artificial era."
//        cta-primary-label="See what we do"  cta-primary-href="/work"
//        cta-ghost-label="Start a project"   cta-ghost-href="/contact"
//
// The element is a Shadow DOM-encapsulated standalone hero — no globals.
// =============================================================================

class NeonHero extends HTMLElement {
  static get observedAttributes() {
    return [
      'eyebrow',
      'line-1','line-2','line-3','line-4',
      'lede',
      'cta-primary-label','cta-primary-href',
      'cta-ghost-label','cta-ghost-href'
    ];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback()       { this.render(); }
  attributeChangedCallback() { this.render(); }

  get _attr() {
    return {
      eyebrow:       this.getAttribute('eyebrow')        || 'Digital marketing studio · Omaha, NE',
      l1:            this.getAttribute('line-1')         || 'Authentic',
      l2:            this.getAttribute('line-2')         || 'creation',
      l3:            this.getAttribute('line-3')         || 'in an',
      l4:            this.getAttribute('line-4')         || 'artificial era.',
      lede:          this.getAttribute('lede')           || 'We build the brand stories, content engines, and platform strategies that help musicians and creative companies cut through an internet drowning in noise. Real ideas. Real craft. Real people.',
      ctaPrimary:    this.getAttribute('cta-primary-label') || 'See what we do',
      ctaPrimaryUrl: this.getAttribute('cta-primary-href')  || '/work',
      ctaGhost:      this.getAttribute('cta-ghost-label')   || 'Start a project',
      ctaGhostUrl:   this.getAttribute('cta-ghost-href')    || '/contact'
    };
  }

  render() {
    const a = this._attr;
    this.shadowRoot.innerHTML = `
      <style>
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&family=JetBrains+Mono:wght@500&display=swap");
        :host{
          --ink:#05060a; --fg:#f4f5fa; --mute:#a7adbe; --soft:#6c7488;
          --line:rgba(255,255,255,.08); --line-2:rgba(255,255,255,.14);
          --cyan:#00f0ff; --magenta:#ff2fa8; --violet:#8b5cf6;
          --grad:linear-gradient(135deg,#00f0ff 0%,#8b5cf6 50%,#ff2fa8 100%);
          --display:"Space Grotesk",system-ui,sans-serif;
          --body:"Inter",system-ui,sans-serif;
          --mono:"JetBrains Mono",ui-monospace,monospace;
          --ease:cubic-bezier(.16,1,.3,1);
          display:block;background:var(--ink);color:var(--fg);font-family:var(--body);
          position:relative;overflow:hidden;min-height:100vh;
        }
        :host::before{
          content:"";position:absolute;inset:0;pointer-events:none;
          background:
            radial-gradient(900px 600px at 12% -10%,rgba(0,240,255,.14),transparent 60%),
            radial-gradient(700px 500px at 92% 10%,rgba(255,47,168,.12),transparent 60%);
        }
        .grid{position:absolute;inset:0;pointer-events:none;
          background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);
          background-size:64px 64px;opacity:.55;
          -webkit-mask-image:radial-gradient(ellipse 80% 60% at 50% 50%,black 30%,transparent 80%);
                  mask-image:radial-gradient(ellipse 80% 60% at 50% 50%,black 30%,transparent 80%);
        }
        .wrap{position:relative;z-index:2;max-width:1240px;margin:0 auto;padding:120px clamp(20px,4vw,40px) 80px;display:flex;flex-direction:column;gap:32px;justify-content:center;min-height:100vh}
        .eyebrow{align-self:flex-start;display:inline-flex;align-items:center;gap:10px;font-family:var(--mono);font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:var(--cyan);padding:8px 14px;border:1px solid var(--line);border-radius:999px;background:rgba(0,240,255,.04)}
        .eyebrow::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--cyan);box-shadow:0 0 10px var(--cyan)}
        h1{font-family:var(--display);font-weight:600;letter-spacing:-.04em;line-height:.94;font-size:clamp(56px,11vw,168px);margin:0}
        h1 .word{display:block}
        h1 .accent{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;font-style:italic;font-weight:500;position:relative}
        h1 .accent::after{content:"";position:absolute;left:0;right:0;bottom:-.05em;height:6px;background:var(--grad);filter:blur(18px);opacity:.55}
        .row{display:flex;flex-wrap:wrap;gap:28px;align-items:end;justify-content:space-between}
        .lede{max-width:52ch;color:var(--mute);font-size:clamp(16px,1.4vw,19px);line-height:1.65;margin:0}
        .ctas{display:flex;gap:12px;flex-wrap:wrap}
        .btn{display:inline-flex;align-items:center;gap:10px;padding:14px 22px;border-radius:999px;font-family:var(--display);font-weight:600;font-size:15px;border:1px solid transparent;cursor:pointer;text-decoration:none;transition:all .25s var(--ease)}
        .btn svg{width:16px;height:16px;transition:transform .25s var(--ease)}
        .btn:hover svg{transform:translateX(3px)}
        .primary{background:var(--grad);color:#06070d;box-shadow:0 8px 24px rgba(0,240,255,.25),0 8px 24px rgba(255,47,168,.18)}
        .primary:hover{transform:translateY(-2px)}
        .ghost{background:transparent;color:var(--fg);border-color:var(--line-2)}
        .ghost:hover{border-color:var(--cyan);color:var(--cyan)}
        .reveal{opacity:0;transform:translateY(28px);transition:opacity .9s var(--ease),transform .9s var(--ease)}
        .reveal.in{opacity:1;transform:none}
        .reveal[data-d="1"]{transition-delay:.08s}
        .reveal[data-d="2"]{transition-delay:.16s}
        @media (prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none}}
      </style>
      <div class="grid"></div>
      <div class="wrap">
        <span class="eyebrow reveal">${escape(a.eyebrow)}</span>
        <h1 class="reveal" data-d="1">
          <span class="word">${escape(a.l1)}</span>
          <span class="word">${escape(a.l2)}</span>
          <span class="word">${escape(a.l3)}</span>
          <span class="word accent">${escape(a.l4)}</span>
        </h1>
        <div class="row reveal" data-d="2">
          <p class="lede">${escape(a.lede)}</p>
          <div class="ctas">
            <a class="btn primary" href="${escape(a.ctaPrimaryUrl)}" target="_top">
              ${escape(a.ctaPrimary)}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
            <a class="btn ghost" href="${escape(a.ctaGhostUrl)}" target="_top">${escape(a.ctaGhost)}</a>
          </div>
        </div>
      </div>
    `;

    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.1 }
    );
    this.shadowRoot.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }
}

function escape(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[c]);
}

if (!customElements.get('neon-hero')) {
  customElements.define('neon-hero', NeonHero);
}
