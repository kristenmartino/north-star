// Links into the other study apps. Link, never copy (Decision 22 and the topic homes in claude/study-apps-index.md).
// Each address must be checked in that app's repo before it is added here (Measured, with the date and commit).
// build.js refuses a lesson or sim link whose key is not here. Empty to start (Phase 1).
'use strict';
const DR = 'https://claude.ai/artifact/1kZMmGtxwBPidFEo3Uwfea',   // Dry Run
  GC = 'https://claude.ai/artifact/FA9wJXoytrZgYyirLzyhtC',        // Going Concern
  IA = 'https://claude.ai/artifact/QYnRq1waW4tqzRKHHVBD7H',        // Inspect & Adapt
  RR = 'https://claude.ai/artifact/KykV6ysX5EGn7ayaYZt6xy',        // Run Rate
  BR = 'https://claude.ai/artifact/QbeJDU4G7k8QAM4pEM5DJw',         // Blast Radius
  CO = 'https://claude.ai/artifact/N2VEiETpzMSibw2kviFcvN';        // Corner Office
// Phase 2 links. Dry Run card ids Read in dry-run-app decks/pa_cards.py (order gives the number; Run Rate's links to
// LC-03..08 and EN-01 use the same numbering); Going Concern deck keys in tools/decks.py; Run Rate deck ids in its
// lanes.js; Blast Radius lesson ids in content/board.js (local clone 8689fba). All Nov 29.
module.exports = {
  'dr-lc-01': ['Dry Run: AARRR, pirate metrics (LC-01)', DR + '#dk-lc-01'],
  'dr-lc-02': ['Dry Run: What Amplitude warns about AARRR (LC-02)', DR + '#dk-lc-02'],
  'dr-lc-05': ['Dry Run: Net MRR retention (LC-05)', DR + '#dk-lc-05'],
  'dr-lc-06': ['Dry Run: Gross MRR retention (LC-06)', DR + '#dk-lc-06'],
  'dr-en-01': ['Dry Run: Activation rate (EN-01)', DR + '#dk-en-01'],
  'dr-en-03': ['Dry Run: Free-to-paid conversion (EN-03)', DR + '#dk-en-03'],
  'dr-en-04': ['Dry Run: DAU/MAU (EN-04)', DR + '#dk-en-04'],
  'dr-en-05': ['Dry Run: Where DAU/MAU misleads (EN-05)', DR + '#dk-en-05'],
  'dr-ux-01': ['Dry Run: The HEART categories (UX-01)', DR + '#dk-ux-01'],
  'dr-ux-02': ['Dry Run: Goals, signals, metrics (UX-02)', DR + '#dk-ux-02'],
  'gc-strategy': ['Going Concern: Strategy deck (five forces, generic strategies, moats, network effects, build or buy)', GC + '#deck-strategy'],
  'gc-ma': ['Going Concern: Management accounting deck (budgeting and variances)', GC + '#deck-ma'],
  'rr-gm1': ['Run Rate: Choosing a go-to-market motion (gm1)', RR + '#deck-gm1'],
  'rr-og1': ['Run Rate: Org design and span of control (og1)', RR + '#deck-og1'],
  'br-bd-1': ['Blast Radius: What the board needs from you (bd-1)', BR + '#lesson-bd-1'],
  'br-bd-3': ['Blast Radius: The quarterly board update (bd-3)', BR + '#lesson-bd-3'],
  // Phase 3 links (Nov 29): UX-03..08 Read in dry-run-app decks/decks.json; #dash is the Dashboard Critique route in
  // app/index.html; pc-2 Read in blast-radius content (people module).
  'dr-ux-03': ['Dry Run: PULSE and why HEART exists (UX-03)', DR + '#dk-ux-03'],
  'dr-ux-04': ['Dry Run: Picking HEART categories (UX-04)', DR + '#dk-ux-04'],
  'dr-ux-05': ['Dry Run: Five users and the problem-discovery curve (UX-05)', DR + '#dk-ux-05'],
  'dr-ux-06': ['Dry Run: Three studies of five (UX-06)', DR + '#dk-ux-06'],
  'dr-ux-07': ['Dry Run: Attitudinal and behavioral research (UX-07)', DR + '#dk-ux-07'],
  'dr-ux-08': ['Dry Run: Qualitative and quantitative research (UX-08)', DR + '#dk-ux-08'],
  'dr-dash': ['Dry Run: Dashboard Critique (accessibility flaws among the planted ones)', DR + '#dash'],
  'br-pc-2': ['Blast Radius: Hiring, levelling and career ladders (pc-2)', BR + '#lesson-pc-2'],
  // Phase 4a links (Nov 29): Blast Radius lesson ids Read in content/opmodel.js, techstrat.js and people.js (clone ac9e11a);
  // Run Rate deck dl1 Read in lanes.js (clone 9130d4e).
  'br-om-1': ['Blast Radius: Who owns what: the technology chairs (om-1)', BR + '#lesson-om-1'],
  'br-om-2': ['Blast Radius: Centralized, decentralized, hybrid, hub-and-spoke (om-2)', BR + '#lesson-om-2'],
  'br-ts-5': ['Blast Radius: Modernization sequencing: strangler fig, rewrite, retire (ts-5)', BR + '#lesson-ts-5'],
  'br-pc-3': ['Blast Radius: ADKAR: how one person changes (pc-3)', BR + '#lesson-pc-3'],
  'br-pc-4': ['Blast Radius: The ACMP Standard for change management (pc-4)', BR + '#lesson-pc-4'],
  'rr-dl1': ['Run Rate: Delivering the value offering (dl1)', RR + '#deck-dl1'],
  // Shared first 90 days module (approved Dec 1): its home is Corner Office. Packet CX-1 Read in content/craft/cx-1.js and
  // lesson fnd1-1 in content/fnd1.js (corner-office origin/main a3489cd, Dec 1); routes #packet-<slug> (study-kit) and
  // #lesson-<id> (its index.src.html). NS-1 links them.
  'co-cx-1': ['Corner Office: First 90 days as CEO, the shared first 90 days module (CX-1)', CO + '#packet-cx-1'],
  'co-fnd1-1': ['Corner Office: Reading the situation: start-up, turnaround, realignment and sustaining success (fnd1-1)', CO + '#lesson-fnd1-1']
};
// The app bases, for entries added later: e.g. 'dr-fn-08': ['Dry Run: CAC payback (FN-08)', DR + '#dk-fn-08'].
Object.defineProperty(module.exports, 'BASES', { value: { DR, GC, IA, RR, BR, CO }, enumerable: false });
