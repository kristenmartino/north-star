// Craft packet NS-1 (study-kit loadCraft), Phase 4b, outline approved by Kristen Nov 29, 2026. Markdown source
// craft-src/ns-1-first-90-days.md; numbers from math/num/ns1.js. Lattice Health and its people are fictional. Draft.
'use strict';
const FACTS = 'Every figure used traces to the packet or is labelled an assumption';
module.exports = { id: 'NS-1', file: 'ns-1-first-90-days.md', status: 'Draft', lane: 'chief-product-officer', section: 'cases', levels: ['director', 'vp', 'c-level'],
  kind: 'Operating case', title: 'First 90 days as Chief Product Officer: a messy roadmap, three competing priorities, no metrics', role: 'Chief Product Officer',
  // Linked from the other apps, on the packet page: the shared first 90 days module in Corner Office (approved Dec 1).
  outside: ['co-cx-1', 'co-fnd1-1'],
  stages: [
    { id: 'NS-1.1', level: 'director', title: 'Roadmap against real capacity', parts: [1], model: ['Stage 1', 'Capacity'], lessons: ['pom1-6', 'prm1-3'],
      checklist: ['Total capacity {{ns1.cap}} team-weeks, {{ns1.ktlo}} of them keep-the-lights-on, {{ns1.avail}} free', 'Requested {{ns1.ask}} team-weeks, {{ns1.over}} over', 'Says the cover note\'s {{ns1.draftOver}} leaves out keep-the-lights-on work', 'Shows trimming the small requests frees at most {{ns1.oWk}}, {{ns1.oContract}} of them contracted', 'Concludes one of the three large items must shrink or move', FACTS] },
    { id: 'NS-1.2', level: 'vp', title: 'Read the revenue figures and set first measures', parts: [2], model: ['Stage 2', 'Revenue figures', 'First measures'], lessons: ['pmb1-4', 'pmb1-1', 'pmb1-3'],
      checklist: ['Corrects churn to {{ns1.churnPct|%0}} of starting ARR from the slide\'s {{ns1.churnWrong|%1}}', 'Puts gross retention, {{ns1.grr|%0}}, beside the {{ns1.nrr|%0}} net figure', 'Sees three accounts supply {{ns1.exp3Share|%0}} of expansion; without them net is {{ns1.nrrNo3|%0}}', 'Proposes a north star tied to the value clinics get, with inputs the teams can move and a counter measure', 'Names a leading measure for renewals, such as scheduling use and errors at clinics up for renewal', 'Says "churn held" cannot be checked without last year\'s churn', 'Plans the event tracking the measures need', FACTS] },
    { id: 'NS-1.3', level: 'vp', title: 'Choose among the three priorities', parts: [3], model: ['Stage 3', 'Quarter plan'], lessons: ['psv1-3', 'psv1-4', 'pom1-4'],
      checklist: ['A quarter plan that fits {{ns1.avail}} team-weeks, with the arithmetic shown', 'Links scheduling to the {{ns1.schedShare|%0}} of lost ARR that named it and the {{ns1.atRisk|$}} of at-risk renewals with scheduling complaints, as association', 'Keeps Brightwater\'s June 30 single sign-on date as the one new dated commitment', 'Shrinks or delays the AI general release with a dated decision on use data, and sees that funding it in full would drop single sign-on and break Brightwater\'s contract', 'Says what is deferred and tells sales which requests wait', 'Gives each sponsor the reason in person and in their terms', 'Gives teams outcomes to reach', FACTS] },
    { id: 'NS-1.4', level: 'c-level', title: 'CEO note', parts: [4], model: ['Stage 4'], lessons: ['prm1-4', 'pcs1-4'],
      checklist: ['States capacity against what was requested', 'States what is funded and what moves, including the AI release', 'Gives the reason in revenue terms', 'Corrects the churn figure on the board slide', 'Names the next step and when the CEO hears again', 'Fits in three sentences', FACTS] }
  ] };
