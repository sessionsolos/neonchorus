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
  { _id: 'jtw',   category: 'music',    tag: 'Music · Album · 2025', title: 'James Tyler White — "Rooms"', meta: 'Identity, three music videos, paid rollout', size: 'wide'   },
  { _id: 'lavg',  category: 'brand',    tag: 'Brand · 2025',         title: 'LAVG',                         meta: 'Identity & web',                              size: 'narrow' },
  { _id: 'tour',  category: 'campaign', tag: 'Campaign · 2024',      title: 'Heartland Tour Series',        meta: 'Regional tour marketing for 6 acts',         size: 'half'   },
  { _id: 'lumen', category: 'web',      tag: 'Site · 2024',          title: 'Lumen Records',                meta: 'Label site, catalog, EPK platform',          size: 'half'   },
  { _id: 'apex',  category: 'live',     tag: 'Live · 2024',          title: 'Apex Sessions',                meta: 'Live performance series',                     size: 'narrow' },
  { _id: 'holl',  category: 'music',    tag: 'Music · Single · 2024',title: 'Hollow Drive — "Carry On"',    meta: 'Single rollout, music video, paid social',   size: 'wide'   },
  { _id: 'dual',  category: 'brand',    tag: 'Brand · 2023',         title: 'Dual / Form',                  meta: 'Studio identity & launch site',              size: 'half'   },
  { _id: 'rnf',   category: 'campaign', tag: 'Campaign · 2023',      title: 'River North Festival',         meta: 'Festival branding & ticket campaign',         size: 'half'   }
];

const FILTERS = [
  { btn: '#filterAll',      key: null       },
  { btn: '#filterMusic',    key: 'music'    },
  { btn: '#filterBrand',    key: 'brand'    },
  { btn: '#filterCampaign', key: 'campaign' },
  { btn: '#filterWeb',      key: 'web'      },
  { btn: '#filterLive',     key: 'live'     }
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
