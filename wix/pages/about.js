// =============================================================================
// Neon Chorus — About page (Wix Velo)
// Element IDs:
//   #valuesRepeater   — bound to VALUES
//   #teamRepeater     — bound to TEAM
//   #aboutCtaButton   — → /contact
// =============================================================================

import wixLocation from 'wix-location';

const VALUES = [
  { _id: 'v1', title: 'Real over scaled',  body: "We'd rather make one thing that means something than ten things that don't. Volume is the enemy of feel." },
  { _id: 'v2', title: 'Craft over churn',  body: "The best programs we've shipped took weeks of listening before a single asset was built. We protect that time." },
  { _id: 'v3', title: 'Direct over layered', body: "You'll work with the people making the work. Always. No account managers, no Slack-tag chains." }
];

const TEAM = [
  { _id: 't1', role: 'Co-founder · Strategy & Content', name: '[Your name]',     bio: 'Career background spanning Rivals.com (ex-Yahoo!), Mutual of Omaha, and content programs for B2B and consumer brands. Leads strategy, content, and SEO + GEO.' },
  { _id: 't2', role: 'Co-founder · Brand & Social',     name: "[Partner's name]", bio: 'Editor and brand-builder behind social video work for L.A. Vintage Gear, James Tyler Guitars, LovelySkin, and CompanyCam. Leads brand, social, and production.' }
];

$w.onReady(function () {

  if ($w('#valuesRepeater')) {
    $w('#valuesRepeater').data = VALUES;
    $w('#valuesRepeater').onItemReady(($item, item) => {
      if ($item('#valueTitle')) $item('#valueTitle').text = item.title;
      if ($item('#valueBody'))  $item('#valueBody').text  = item.body;
    });
  }

  if ($w('#teamRepeater')) {
    $w('#teamRepeater').data = TEAM;
    $w('#teamRepeater').onItemReady(($item, item) => {
      if ($item('#teamRole')) $item('#teamRole').text = item.role;
      if ($item('#teamName')) $item('#teamName').text = item.name;
      if ($item('#teamBio'))  $item('#teamBio').text  = item.bio;
    });
  }

  if ($w('#aboutCtaButton')) $w('#aboutCtaButton').onClick(() => wixLocation.to('/contact'));
});
