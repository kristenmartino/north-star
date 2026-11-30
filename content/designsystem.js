// Design system adoption (NSN-2). Design approved by Kristen Nov 29, 2026 (Phase 3 outline, decision 2A). Engine:
// math/designsystem.js, checked against math/designsystem.py on every build. {key} placeholders are filled by build.js from
// the checked engine, and build.js asserts each claim the lesson makes. Lattice Health is fictional.
// Links: dsy1 (design operations and the design system) and axg1 (accessibility as a governance program).
'use strict';
module.exports = {
  id: 'NSN-2', title: 'Design system adoption', status: 'Draft', levels: ['director', 'vp', 'c-level'],
  blurb: 'Staff the design system team at {company} for four half-years: how many people, and whether they build components, support adoption or do accessibility work.',
  briefing: [
    'You are the Chief Design Officer of {company}. Its {teams} product teams build their own screens, and you have funding for a design system team for the next four half-years. Each person on the team costs {person} a half-year.',
    'Each half-year you choose the team\'s size, from nobody to {maxPeople} people, and, if anyone is on the team, one focus for the half. Build components: the system covers more of the teams\' screens. Support adoption: docs, office hours and migration help, so more teams move onto the system. Accessibility work: audits and fixes, so the screens built from the system carry fewer accessibility defects. Each person works only on the half\'s focus. With nobody on the team, the components fall behind the product and coverage drops by {decayPct} of its level. The system starts with no components, no audits and no teams on it.',
    'Order within a half-year: the team\'s work lands first; then some of the teams not yet on the system move over, more when coverage is higher and when people are on adoption support; then the half is valued on where things stand at its end. A team on the system saves delivery time and avoids consistency defects on the share of its screens the system covers, and avoids accessibility defects in proportion to the share of components audited. Teams are counted as expected values, so a count can be fractional. All {nPlans} possible plans are computed (a half with nobody on the team has no focus).',
    'Scoring. Value is the benefit over the four half-years, plus {tail} more half-years held at the final state (the system keeps paying after your plan ends, with no team cost and no further change), minus what the team cost. Doing nothing is worth 0. A plan scores 100 × its value ÷ the best plan\'s value; a plan that loses money scores below 0. Every number in the model is the simulation\'s assumption, set out in its data, and none is a benchmark. There is no chance in the run.'
  ],
  lesson: [
    'The best plan: {bestText}. It costs {bestCost} and is worth {bestValue} after cost; by the end, {bestAdopted} of {teams} teams are on the system. (Computed) {nLose} of the {nPlans} plans lose money. (Computed)',
    'In the second half-year the best plan builds with {bestH2People} people, one fewer than it could. Coverage reaches 100% with them, so a fourth person adds nothing and costs {person}: the same plan with four people there is worth {alt4Value}. (Computed)',
    'Building components every half-year with the full team scores {coScore}, below doing nothing. Coverage is complete by the end of the second half-year, and still only {coAdopted} of {teams} teams have moved over by the end: at this model\'s adoption rate, teams move slowly when nobody helps them migrate. (Computed)',
    'Four people from day one, one half-year of building and then support for the rest, scores {btScore}. Support moves {btAdopted} teams onto the system, more than the best plan, but coverage stays at {btCoverage}, so each team gets the benefit on only that share of its screens. In this plan, support started before the components were worth moving to. (Computed)',
    'The best plan that never funds adoption support scores {nsScore}. The best plan that never funds accessibility work scores {naScore}: its fourth half-year goes to more support, and accessibility work there would have been worth {a11yGain} more. Part of that worth comes from the {tail} half-years held after the plan, which repeat the last half\'s benefit. (Computed)',
    'Order matters. The best plan with its last two half-years swapped, accessibility work before adoption support, is worth {swapValue}. Both orders end in the same place; the difference is the third half-year, where support first puts about {bestH3Adopted} teams on the system and the audit-first order has only {swapH3Adopted}. Accessibility work pays per adopted team, so it pays most once teams are on the system. (Computed)',
    'Real design systems do not come with these curves. The habits carry over: staff to the work left, fund adoption help once the components cover enough to be worth moving to, and schedule accessibility work where it reaches the most teams. dsy1 covers staffing models and adoption; axg1 covers accessibility as a program. (Inferred)'
  ],
  links: [['dsy1-1', 'Design operations and the design system as a program'], ['axg1-1', 'Accessibility as a governance program']],
  outside: [],
  sources: []
};
