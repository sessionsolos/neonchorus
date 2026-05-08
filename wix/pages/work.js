// =============================================================================
// Neon Chorus — Work page (Wix Velo)
// Element IDs:
//   #filterAll, #filterMusic, #filterBrand, #filterCampaign,
//   #filterWeb, #filterLive       — filter buttons
//   #workRepeater                  — repeater bound to ALL_WORK
//   #ctaButton                     — "Tell us about it" → /contact
// =============================================================================

import wixLocation from 'wix-location';

const ALL_WORK = [
  { _id: 'mutual', category: 'content',  tag: 'Financial services · Fortune 500', title: 'Mutual of Omaha',          meta: 'Content strategy & production for an enterprise brand',  size: 'wide'   },
  { _id: 'lovely', category: 'content',  tag: 'Beauty / DTC',                     title: 'LovelySkin',               meta: 'Content engine & digital strategy',                       size: 'narrow' },
  { _id: 'cc',     category: 'seo',      tag: 'SaaS · Construction tech',         title: 'CompanyCam',               meta: 'Content strategy & SEO program',                          size: 'half'   },
  { _id: 'rivals', category: 'perf',     tag: 'Sports media · ex-Yahoo!',         title: 'Rivals.com',               meta: 'Digital marketing & growth',                              size: 'half'   },
  { _id: 'lavg',   category: 'social',   tag: 'Creator brand · Music gear',       title: 'L.A. Vintage Gear',        meta: 'Social video editing & channel ops',                      size: 'narrow' },
  { _id: 'jtg',    category: 'social',   tag: 'Boutique guitars · Creator',       title: 'James Tyler Guitars',      meta: 'Social video & brand storytelling',                       size: 'wide'   },
  { _id: 'arch',   category: 'brand',    tag: 'Architecture · B2B',               title: 'Architecture firms (NDA)', meta: 'Content & marketing strategy',                            size: 'half'   },
  { _id: 'indie',  category: 'brand',    tag: 'Indie founders · Various',         title: 'Independent brands',       meta: 'Brand, content, and launch programs',                     size: 'half'   }
];

const FILTERS = [
  { btn: '#filterAll',         key: null      },
  { btn: '#filterContent',     key: 'content' },
  { btn: '#filterBrand',       key: 'brand'   },
  { btn: '#filterSocial',      key: 'social'  },
  { btn: '#filterSeo',         key: 'seo'     },
  { btn: '#filterPerformance', key: 'perf'    }
];

$w.onReady(function () {

  if ($w('#workRepeater')) {
    $w('#workRepeater').data = ALL_WORK;
    $w('#workRepeater').onItemReady(($item, item) => {
      if ($item('#workTag'))   $item('#workTag').text   = item.tag;
      if ($item('#workTitle')) $item('#workTitle').text = item.title;
      if ($item('#workMeta'))  $item('#workMeta').text  = item.meta;
      if ($item('#workCard')) {
        ['is-wide','is-narrow','is-half'].forEach(c => $item('#workCard').customClassList.remove(c));
        $item('#workCard').customClassList.add(`is-${item.size}`);
      }
    });
  }

  // Filter wiring
  FILTERS.forEach(({ btn, key }) => {
    if (!$w(btn)) return;
    $w(btn).onClick(() => {
      // Visual active state
      FILTERS.forEach(({ btn: b }) => {
        if ($w(b)) $w(b).customClassList.remove('is-active');
      });
      $w(btn).customClassList.add('is-active');

      // Filter data
      const next = key ? ALL_WORK.filter(w => w.category === key) : ALL_WORK;
      $w('#workRepeater').data = next;
    });
  });

  if ($w('#ctaButton')) $w('#ctaButton').onClick(() => wixLocation.to('/contact'));
});
