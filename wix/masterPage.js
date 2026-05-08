// =============================================================================
// Neon Chorus — masterPage.js (Wix Velo)
// Site-wide behavior: scroll-aware nav, reveal-on-scroll, mobile menu wiring,
// page-load polish. Paste this into Wix Studio's "Code" panel for masterPage.js.
//
// Element IDs used (create matching IDs on the site header / master page):
//   #navContainer       — the entire fixed header strip (Container or Header)
//   #navLogoText        — the "Neon Chorus" wordmark (Text)
//   #navHomeLink, #navWorkLink, #navAboutLink, #navContactLink   — nav links
//   #navCtaButton       — the "Start a project" header button
//   #burgerButton       — the mobile burger button (icon button)
//   #mobileMenuStrip    — the mobile menu container (hidden by default)
//   #revealItem (repeating) — any element with the role "reveal" on a page
//
// Wix lets you add custom CSS via Studio CSS classes — match these to the
// classes defined in /assets/css/styles.css for consistent visuals.
// =============================================================================

import wixWindow from 'wix-window';
import wixLocation from 'wix-location';

$w.onReady(function () {

  // ---------------------------------------------------------------------------
  // 1. Active nav link highlight (based on current path)
  // ---------------------------------------------------------------------------
  const path = wixLocation.path[0] || 'home';
  const linkMap = {
    home:    '#navHomeLink',
    work:    '#navWorkLink',
    about:   '#navAboutLink',
    contact: '#navContactLink'
  };
  Object.entries(linkMap).forEach(([key, id]) => {
    if ($w(id)) {
      const isActive = (path === key) || (path === '' && key === 'home');
      // Apply via Wix's CSS class system. In Wix Studio, define a class
      // ".nav-link" with the muted color, and ".nav-link.is-active" with the
      // bright color. Then toggle here:
      if (isActive) {
        $w(id).customClassList.add('is-active');
      } else {
        $w(id).customClassList.remove('is-active');
      }
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Sticky-nav scroll state — adds a "is-scrolled" class to the header
  //    Wix doesn't expose a native scroll event on $w elements, so we use
  //    wix-window's scrollHandler instead.
  // ---------------------------------------------------------------------------
  if ($w('#navContainer')) {
    let scrolled = false;
    wixWindow.onWindowScroll((event) => {
      const shouldScroll = event.scrollY > 24;
      if (shouldScroll === scrolled) return;
      scrolled = shouldScroll;
      if (scrolled) {
        $w('#navContainer').customClassList.add('is-scrolled');
      } else {
        $w('#navContainer').customClassList.remove('is-scrolled');
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Mobile menu toggle
  // ---------------------------------------------------------------------------
  if ($w('#burgerButton') && $w('#mobileMenuStrip')) {
    let open = false;
    $w('#mobileMenuStrip').collapse();

    $w('#burgerButton').onClick(() => {
      open = !open;
      if (open) {
        $w('#mobileMenuStrip').expand();
        $w('#mobileMenuStrip').show('fade', { duration: 220 });
      } else {
        $w('#mobileMenuStrip').hide('fade', { duration: 180 })
          .then(() => $w('#mobileMenuStrip').collapse());
      }
    });

    // Auto-close on nav from mobile menu
    ['#mobileHomeLink', '#mobileWorkLink', '#mobileAboutLink', '#mobileContactLink']
      .forEach((id) => {
        if ($w(id)) {
          $w(id).onClick(() => {
            open = false;
            $w('#mobileMenuStrip').hide('fade', { duration: 180 })
              .then(() => $w('#mobileMenuStrip').collapse());
          });
        }
      });
  }

  // ---------------------------------------------------------------------------
  // 4. Reveal-on-scroll for any element with class "nc-reveal"
  //    Wix Velo: use Effects Library or manually fade/slide in via $w().show()
  //    when the element enters the viewport.
  //
  //    Approach: tag your reveal elements with the Wix custom class "nc-reveal"
  //    AND give them IDs starting with "reveal_" (e.g. #reveal_heroTitle).
  //    Below, all matching elements get an entrance effect on view.
  // ---------------------------------------------------------------------------
  $w('Element').forEach((el) => {
    if (!el.id || !el.id.startsWith('reveal_')) return;
    if (typeof el.onViewportEnter !== 'function') return;
    el.hide();
    el.onViewportEnter(() => {
      el.show('fade', { duration: 700, delay: 80 });
    });
  });

  // ---------------------------------------------------------------------------
  // 5. Year stamp in footer
  // ---------------------------------------------------------------------------
  if ($w('#footerYear')) {
    $w('#footerYear').text = String(new Date().getFullYear());
  }
});
