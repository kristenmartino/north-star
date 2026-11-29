// Lanes, levels and planned topics. Ids are link ids: once published they never change (published-ids.json).
// Lane names use full titles (naming rule, claude/c-suite-series-plan.md); colliding acronyms never appear alone.
// Lane order is the build order in claude/product-design-app-plan.md (approved Nov 29): Chief Product Officer, then
// Chief Design Officer, then Chief Digital Officer.
'use strict';
module.exports = {
  // Level tags, the same three as Blast Radius, Throughput and Run Rate. Items in leveled lanes carry one or more.
  levels: [
    { id: 'director', name: 'Director', scope: 'Runs a product area, a design team or a program' },
    { id: 'vp', name: 'VP', scope: 'Owns the portfolio, the budget and the org' },
    { id: 'c-level', name: 'C-level', scope: 'Owns the strategy and the board update' }
  ],
  lanes: [
    { id: 'chief-product-officer', name: 'Chief Product Officer', short: 'Chief Product Officer', active: true, leveled: true, color: '--s-sky',
      blurb: 'Product strategy and portfolio, the product operating model, roadmaps for boards and customers, product org design, product metrics at board level.' },
    { id: 'chief-design-officer', name: 'Chief Design Officer', short: 'Chief Design Officer', active: false, leveled: true, color: '--s-pink',
      blurb: 'Design in the org, design operations and design systems, research operations, measuring design, accessibility as a program, design leadership.' },
    { id: 'chief-digital-officer', name: 'Chief Digital Officer', short: 'Chief Digital Officer', active: false, leveled: true, color: '--s-mint',
      blurb: 'What the chair owns, digital transformation programs, digital channels and e-commerce, platforms and ecosystems, the digital operating model.' }
  ],
  // Built sections, by lane. Section ids are link ids (lane-section) and never change once published. None yet (Phase 0):
  // section ids are claimed when a phase's outline is approved, so no id is published before its content is agreed.
  sections: {},
  // Planned topics shown on a lane screen until they are built. Text only: no link ids. From the plan's lanes and phases
  // (Read, claude/product-design-app-plan.md). Phase 1 is the approved taster; its outline comes next.
  planned: {
    'chief-product-officer': [
      { title: 'The product operating model', kind: 'Deck', phase: 1 },
      { title: 'Product portfolio allocation', kind: 'Simulation', phase: 1 },
      { title: 'Strategy and vision, portfolio and investment, roadmaps, org design, product metrics, working across the C-suite', kind: 'Decks', phase: 2 }
    ],
    'chief-design-officer': [
      { title: 'Design in the org', kind: 'Deck', phase: 1 },
      { title: 'Design operations, design systems, research operations, measuring design, accessibility, design leadership', kind: 'Decks', phase: 3 },
      { title: 'Design system adoption', kind: 'Simulation', phase: 3 }
    ],
    'chief-digital-officer': [
      { title: 'The chair, transformation programs, channels and e-commerce, platforms, the digital operating model', kind: 'Decks', phase: 4 },
      { title: 'Digital transformation program', kind: 'Simulation', phase: 4 },
      { title: 'Craft packets and role-plays', kind: 'Practice', phase: 4 }
    ]
  },
  exam: {}
};
