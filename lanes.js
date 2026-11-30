// Lanes, levels and planned topics. Ids are link ids: once published they never change (published-ids.json).
// Lane names use full titles (naming rule, claude/c-suite-series-plan.md); colliding acronyms never appear alone.
// Lane order is the build order in claude/product-design-app-plan.md (approved Nov 29): Chief Product Officer, then
// Chief Design Officer, then Chief Digital Officer.
'use strict';
// ---- PHASE 1 DECKS SWITCH. false until content/pom1.js and content/dio1.js exist and pass DECKCHECK=pom1,dio1; the build
// fails on a section whose deck file is missing. Set to true to place both decks in their lanes.
const DECKS_ON = true;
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
    { id: 'chief-design-officer', name: 'Chief Design Officer', short: 'Chief Design Officer', active: true, leveled: true, color: '--s-pink',
      blurb: 'Design in the org, design operations and design systems, research operations, measuring design, accessibility as a program, design leadership.' },
    { id: 'chief-digital-officer', name: 'Chief Digital Officer', short: 'Chief Digital Officer', active: true, leveled: true, color: '--s-mint',
      blurb: 'What the chair owns, digital transformation programs, digital channels and e-commerce, platforms and ecosystems, the digital operating model.' }
  ],
  // Built sections, by lane. Section ids are link ids (lane-section) and never change once published. Phase 1 outline
  // approved Nov 29: the operating model deck (pom1) and the portfolio sim (NSN-1) in the Chief Product Officer lane, the
  // design in the org deck (dio1) in the Chief Design Officer lane.
  sections: {
    'chief-product-officer': [
      // ---- PHASE 1 DECKS (switch on with DECKS_ON below once content/pom1.js passes DECKCHECK=pom1) ----
      ...(DECKS_ON ? [{ id: 'operating-model', title: 'The product operating model', kind: 'Deck', deck: 'pom1', phase: 1 }] : []),
      { id: 'portfolio-sim', title: 'Product portfolio allocation', kind: 'Simulation', route: '#run-nsn-1', phase: 1 },
      // Phase 2 (outline claude/north-star-phase2-proposal.md, approved Nov 29).
      { id: 'strategy', title: 'Product strategy and vision', kind: 'Deck', deck: 'psv1', phase: 2 },
      { id: 'portfolio', title: 'Portfolio and investment', kind: 'Deck', deck: 'ppi1', phase: 2 },
      { id: 'roadmaps', title: 'Roadmaps for boards and customers', kind: 'Deck', deck: 'prm1', phase: 2 },
      { id: 'org', title: 'Product org design and leveling', kind: 'Deck', deck: 'pog1', phase: 2 },
      { id: 'metrics', title: 'Product metrics at board level', kind: 'Deck', deck: 'pmb1', phase: 2 },
      { id: 'c-suite', title: 'The Chief Product Officer and the C-suite', kind: 'Deck', deck: 'pcs1', phase: 2 },
      // Phase 4b (decision 4B, Nov 29): this chair's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ],
    'chief-design-officer': [
      // ---- PHASE 1 DECKS (switch on with DECKS_ON below once content/dio1.js passes DECKCHECK=dio1) ----
      ...(DECKS_ON ? [{ id: 'design-in-the-org', title: 'Design in the org', kind: 'Deck', deck: 'dio1', phase: 1 }] : []),
      // Phase 3 (outline claude/north-star-phase3-proposal.md, approved Nov 29).
      { id: 'design-ops', title: 'Design operations and the design system as a program', kind: 'Deck', deck: 'dsy1', phase: 3 },
      { id: 'design-system-sim', title: 'Design system adoption', kind: 'Simulation', route: '#run-nsn-2', phase: 3 },
      { id: 'research-ops', title: 'Research operations', kind: 'Deck', deck: 'rso1', phase: 3 },
      { id: 'measuring-design', title: 'Measuring design', kind: 'Deck', deck: 'dms1', phase: 3 },
      { id: 'accessibility', title: 'Accessibility as a governance program', kind: 'Deck', deck: 'axg1', phase: 3 },
      { id: 'leadership', title: 'Design leadership, critique and leveling', kind: 'Deck', deck: 'dlh1', phase: 3 },
      { id: 'c-suite', title: 'The Chief Design Officer and the C-suite', kind: 'Deck', deck: 'dcs1', phase: 3 },
      // Phase 4b (decision 4B, Nov 29): this chair's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ],
    // Phase 4a (outline claude/north-star-phase4-proposal.md, approved Nov 29).
    'chief-digital-officer': [
      { id: 'chair', title: 'The Chief Digital Officer chair', kind: 'Deck', deck: 'cdc1', phase: 4 },
      { id: 'transformation', title: 'Digital transformation programs', kind: 'Deck', deck: 'dtp1', phase: 4 },
      { id: 'transformation-sim', title: 'Digital transformation program', kind: 'Simulation', route: '#run-nsn-3', phase: 4 },
      { id: 'channels', title: 'Digital channels and e-commerce', kind: 'Deck', deck: 'dce1', phase: 4 },
      { id: 'platforms', title: 'Platforms and ecosystems', kind: 'Deck', deck: 'pes1', phase: 4 },
      { id: 'operating-model', title: 'The digital operating model', kind: 'Deck', deck: 'dom1', phase: 4 },
      { id: 'measuring', title: 'Measuring transformation', kind: 'Deck', deck: 'dmt1', phase: 4 },
      // Phase 4b (decision 4B, Nov 29): this chair's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ]
  },
  // Planned topics shown on a lane screen until they are built. Text only: no link ids. From the plan's lanes and phases
  // (Read, claude/product-design-app-plan.md). Phase 1 is built (its rows moved to sections above).
  planned: { 'chief-product-officer': [], 'chief-design-officer': [], 'chief-digital-officer': [] },
  exam: {}
};
