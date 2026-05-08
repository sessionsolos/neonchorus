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
  { _id: '01', num: '01 / Content',     title: 'Content Strategy',            desc: 'Editorial systems, content programs, and distribution plans built around the audience you actually want — not the one the algorithm hands you.', tags: ['Editorial systems','Content ops','Voice & narrative','Distribution'] },
  { _id: '02', num: '02 / Brand',       title: 'Brand Marketing',             desc: 'Strategy, positioning, narrative, and identity that hold up across every surface — from a billboard to a 9-second reel.', tags: ['Brand strategy','Positioning & naming','Identity systems','Launch campaigns'] },
  { _id: '03', num: '03 / Social',      title: 'Social Video & Optimization', desc: 'Short-form video editing, channel strategy, and the social ops that make a feed feel like a brand instead of a content treadmill.', tags: ['Short-form editing','Channel strategy','Production direction','Community ops'] },
  { _id: '04', num: '04 / Search',      title: 'SEO + GEO',                   desc: "Organic search and generative engine optimization — earning the spot in Google's results AND getting cited inside ChatGPT, Perplexity, and Google AI Overviews.", tags: ['Technical SEO','Content SEO','GEO / AI visibility','Topic authority'] },
  { _id: '05', num: '05 / Performance', title: 'Performance & Paid',          desc: 'Paid social, paid search, and the creative testing engine behind them. Numbers that move because the work behind them is good.', tags: ['Paid social & search','Creative testing','Conversion design','Measurement'] },
  { _id: '06', num: '06 / Advisory',    title: 'Studio Advisory',             desc: 'Embedded strategy for marketing leaders and founders. We sit on your side of the table for a sprint and leave a plan you can run.', tags: ['Strategy sprints','Audit & roadmap','Workshops','Fractional CMO'] }
];

const PROCESS = [
  { _id: '01', step: 'Step 01', title: 'Listen', desc: 'We start with the brand, the audience, and the stakes. Two weeks of conversations and references before we propose a single deliverable.' },
  { _id: '02', step: 'Step 02', title: 'Plot',   desc: 'Then we map the program — content calendar, channels, SEO targets, paid plan, metrics. You see exactly what we ship and why.' },
  { _id: '03', step: 'Step 03', title: 'Make',   desc: 'Production runs in tight sprints with weekly check-ins. Assets ship in batches so nothing waits on a single deliverable.' },
  { _id: '04', step: 'Step 04', title: 'Tune',   desc: 'Once it\'s live we tune. Real numbers, real feedback, the willingness to scrap what isn\'t working — and double down on what is.' }
];

const WORK_PREVIEW = [
  { _id: 'mutual', tag: 'Financial services · Fortune 500', title: 'Mutual of Omaha', meta: 'Content strategy & production',     size: 'wide'   },
  { _id: 'lovely', tag: 'Beauty / DTC',                     title: 'LovelySkin',      meta: 'Content engine & digital strategy', size: 'narrow' },
  { _id: 'cc',     tag: 'SaaS · Construction tech',         title: 'CompanyCam',      meta: 'Content strategy & SEO',            size: 'half'   },
  { _id: 'rivals', tag: 'Sports media · ex-Yahoo!',         title: 'Rivals.com',      meta: 'Digital marketing & growth',        size: 'half'   }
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
