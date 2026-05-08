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
  { _id: 'v2', title: 'Craft over churn',  body: 'The best campaigns we\'ve shipped took weeks of listening before a single asset was built. We protect that time.' },
  { _id: 'v3', title: 'Direct over layered', body: "You'll work with the people making the work. Always. No account managers, no Slack-tag chains." }
];

const TEAM = [
  { _id: 't1', role: 'Founder · Creative Director', name: 'Marcus Vega',  bio: 'Fifteen years between music marketing, brand, and directing. Started Neon Chorus to reclaim the time real campaigns need.' },
  { _id: 't2', role: 'Head of Content',             name: 'Aileen Park',  bio: 'Director and editor by trade, strategist by accident. Runs music videos, sessions, and short-form rollouts.' },
  { _id: 't3', role: 'Head of Strategy',            name: 'Dani Reeves',  bio: 'Former label A&R turned campaign strategist. Builds the rollout calendars and pitch decks that make releases land.' }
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
