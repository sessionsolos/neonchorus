// =============================================================================
// Neon Chorus — Home page (Wix Velo)
// Paste into the Code panel for the Home page.
//
// Required element IDs (create them in Wix Studio editor):
//   #heroEyebrow           Text  — "Digital marketing studio · Omaha, NE"
//   #heroTitle             Text  — H1, four lines, last line uses gradient class
//   #heroLede              Text  — paragraph
//   #heroCtaPrimary        Button — "See what we do" → /work
//   #heroCtaGhost          Button — "Start a project" → /contact
//   #marqueeHtml           HTML iframe — paste embeds/marquee-embed.html
//   #servicesRepeater      Repeater — bound to local data (see SERVICES below)
//   #processRepeater       Repeater — bound to PROCESS
//   #workRepeater          Repeater — bound to WORK_PREVIEW
//   #ctaSection            Container with the gradient CTA
//   #ctaPrimaryButton      Button → /contact
// =============================================================================

import wixLocation from 'wix-location';

const SERVICES = [
  { _id: '01', num: '01 / Brand',     title: 'Identity & World',      desc: 'Names, marks, type systems, and the visual language that makes a project feel inevitable.', tags: ['Brand strategy','Logo & wordmark','Type & color','Style guides'] },
  { _id: '02', num: '02 / Content',   title: 'Music & Video',          desc: "Performance films, music videos, EPK reels, and short-form that doesn't look like every other short-form.", tags: ['Music videos','Live sessions','Short-form / reels','Photo direction'] },
  { _id: '03', num: '03 / Growth',    title: 'Release & Rollout',      desc: 'End-to-end release strategy: rollout calendar, asset systems, paid amplification, DSP pitching.', tags: ['Release campaigns','Paid social','DSP pitching','Tour marketing'] },
  { _id: '04', num: '04 / Web',       title: 'Sites & Stores',         desc: 'Artist sites, EPKs, merch shops, and landing pages built fast — designed to convert without feeling like a funnel.', tags: ['Artist & band sites','Merch & e-comm','Landing pages','EPK platforms'] },
  { _id: '05', num: '05 / Social',    title: 'Social Systems',         desc: 'Sustainable content systems that fit how an artist actually lives — not 30 reels a day, but the ones that move people.', tags: ['Channel strategy','Content production','Community ops','Analytics'] },
  { _id: '06', num: '06 / Advisory',  title: 'Studio Advisory',        desc: 'Embedded strategy days for labels and management. We sit on your side of the table and leave a plan.', tags: ['Strategy sprints','Workshops','Audit & roadmap','Fractional CMO'] }
];

const PROCESS = [
  { _id: '01', step: 'Step 01', title: 'Listen', desc: 'We start with the music, the message, and the moment. Two weeks of conversations and references before we propose a single deliverable.' },
  { _id: '02', step: 'Step 02', title: 'Plot',   desc: 'Then we map the campaign — calendar, channels, assets, budgets, metrics. You see exactly what we ship and why.' },
  { _id: '03', step: 'Step 03', title: 'Make',   desc: 'Production runs in tight sprints with weekly check-ins. Assets ship in batches so nothing waits on a single deliverable.' },
  { _id: '04', step: 'Step 04', title: 'Tune',   desc: 'Once it\'s live we tune. Real numbers, real feedback, the willingness to scrap what isn\'t working — and amplify what is.' }
];

const WORK_PREVIEW = [
  { _id: 'jtw',   tag: 'Music · 2025',    title: 'James Tyler White — "Rooms"', meta: 'Identity, music videos, paid campaign', size: 'wide' },
  { _id: 'lavg',  tag: 'Brand · 2025',    title: 'LAVG',                         meta: 'Identity & website',                    size: 'narrow' },
  { _id: 'tour',  tag: 'Campaign · 2024', title: 'Heartland Tour Series',        meta: 'Regional tour marketing',               size: 'half'   },
  { _id: 'lumen', tag: 'Site · 2024',     title: 'Lumen Records',                meta: 'Label site & catalog',                  size: 'half'   }
];

$w.onReady(function () {

  // ---------- Hero CTAs ------------------------------------------------------
  if ($w('#heroCtaPrimary')) $w('#heroCtaPrimary').onClick(() => wixLocation.to('/work'));
  if ($w('#heroCtaGhost'))   $w('#heroCtaGhost').onClick(()   => wixLocation.to('/contact'));
  if ($w('#ctaPrimaryButton')) $w('#ctaPrimaryButton').onClick(() => wixLocation.to('/contact'));

  // ---------- Services repeater ---------------------------------------------
  if ($w('#servicesRepeater')) {
    $w('#servicesRepeater').data = SERVICES;
    $w('#servicesRepeater').onItemReady(($item, item) => {
      if ($item('#serviceNum'))   $item('#serviceNum').text   = item.num;
      if ($item('#serviceTitle')) $item('#serviceTitle').text = item.title;
      if ($item('#serviceDesc'))  $item('#serviceDesc').text  = item.desc;
      if ($item('#serviceTags'))  $item('#serviceTags').text  = item.tags.join('  ·  ');
    });
  }

  // ---------- Process repeater ----------------------------------------------
  if ($w('#processRepeater')) {
    $w('#processRepeater').data = PROCESS;
    $w('#processRepeater').onItemReady(($item, item) => {
      if ($item('#processStep'))  $item('#processStep').text  = item.step;
      if ($item('#processTitle')) $item('#processTitle').text = item.title;
      if ($item('#processDesc'))  $item('#processDesc').text  = item.desc;
    });
  }

  // ---------- Work preview repeater -----------------------------------------
  if ($w('#workRepeater')) {
    $w('#workRepeater').data = WORK_PREVIEW;
    $w('#workRepeater').onItemReady(($item, item) => {
      if ($item('#workTag'))   $item('#workTag').text   = item.tag;
      if ($item('#workTitle')) $item('#workTitle').text = item.title;
      if ($item('#workMeta'))  $item('#workMeta').text  = item.meta;
      if ($item('#workCard')) {
        $item('#workCard').onClick(() => wixLocation.to('/work'));
        // Apply size class so the grid spans correctly.
        ['is-wide','is-narrow','is-half'].forEach(c => $item('#workCard').customClassList.remove(c));
        $item('#workCard').customClassList.add(`is-${item.size}`);
      }
    });
  }
});
