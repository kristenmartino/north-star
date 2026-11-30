// Digital transformation programs (dtp1), Chief Digital Officer lane. Phase 4a, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: modernization sequencing is Blast Radius ts-5 and ADKAR is pc-3 (each linked once); measuring transformation is dmt1;
// the digital operating model and persistent-team funding are dom1 and pom1-6; the chair itself is cdc1.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'dtp1', lane: 'chief-digital-officer', title: 'Digital transformation programs', prefix: 'dtp1', qPrefix: 'DTP1', cPrefix: 'DTP1C' },
  sources: {
    dtp1a: ['MIT Sloan School of Management, press release, Only 22% of companies have undergone significant digital business transformation, and they have higher revenue growth and net margins (Oct 18, 2022)', 'https://mitsloan.mit.edu/press/only-22-companies-have-undergone-significant-digital-business-transformation-and-they-have-higher-revenue-growth-and-net-margins', 'Read'],
    dtp1b: ['MIT CISR Research Briefing, S. L. Woerner, I. M. Sebastian and P. Weill, Getting over a digital business transformation slowdown (Dec 21, 2023), abstract page', 'https://dspace.mit.edu/entities/publication/4853b336-af78-4323-9d37-9449644a02b8', 'Read'],
    dtp1c: ['McKinsey & Company, H. de la Boutetière, A. Montagner and A. Reich, Unlocking success in digital transformations (Oct 29, 2018)', 'https://www.mckinsey.com/capabilities/people-and-organization/our-insights/unlocking-success-in-digital-transformations', 'Read'],
    dtp1d: ['BCG, P. Forth, T. Reichert, R. de Laubier and S. Chakraborty, Flipping the odds of digital transformation success (Oct 29, 2020)', 'https://www.bcg.com/publications/2020/increasing-odds-of-success-in-digital-transformation', 'Read'],
    dtp1e: ['Gartner, press release, Gartner survey reveals leader and manager effectiveness tops HR leaders\' list of priorities for 2023 (Oct 12, 2022)', 'https://www.gartner.com/en/newsroom/press-releases/2022-10-12-gartner-survey-reveals-leader-and-manager-effectiveness-tops-hr-leaders-list-of-priorities-for-2023', 'Read'],
    dtp1f: ['GOV.UK Service Manual, Governance principles for agile service delivery (last updated May 23, 2016)', 'https://www.gov.uk/service-manual/agile-delivery/governance-principles-for-agile-service-delivery', 'Read'],
    dtp1g: ['GOV.UK Service Manual, How the alpha phase works (last updated May 8, 2019)', 'https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works', 'Read'],
    dtp1h: ['TechTarget, C. Hashemi-Pour, R. Karjian and L. Tucci, What is a chief digital officer? (Oct 17, 2023)', 'https://www.techtarget.com/searchcio/definition/Chief-Digital-Officer-CDO', 'Read']
  },
  lessons: [
    { id: 'dtp1-1', title: 'What counts as a digital transformation', status: D, levels: [DIR, VP, C], sources: ['dtp1h', 'dtp1a'], links: [], body: [
      'TechTarget describes digital transformation as the shift from analog to data-centric business models. (Read, TechTarget, 2023) MIT CISR\'s Future Ready research, summarized in a 2022 MIT Sloan press release, studied 1,311 firms and calls a firm future ready when it has transformed and can innovate, engage customers and cut costs at once. 22% qualified, and they averaged revenue growth 17.3 points and net margins 14.0 points above their industry averages. Single source; the page does not say how the financial figures were measured, and some inputs are firms\' own assessments. (Read, MIT Sloan, 2022)',
      'The research names four pathways: industrialize, when the customer experience is good enough and efficiency is the goal; delight customers first, when the customer experience is well below average or new competitors are daunting; alternate the two like stair steps, when both must improve under a high threat; and create a new unit, when changing the existing firm looks too hard. (Read, MIT Sloan, 2022)',
      'A program counts as a transformation when it changes how the company creates value or runs its core operations, and its measures are revenue, cost or customer outcomes. A system replacement or a new app that changes neither the business model nor the processes is a project inside a transformation. Name the pathway first, then the initiatives. (Inferred)'
    ] },
    { id: 'dtp1-2', title: 'Why programs stall', status: D, levels: [DIR, VP, C], sources: ['dtp1c', 'dtp1d', 'dtp1b'], links: [], body: [
      'McKinsey\'s online survey of 1,793 respondents, fielded in January 2018 and weighted by GDP, counted a digital transformation a success when respondents rated it very or completely successful at both improving performance and sustaining the gains. 16% met that bar. (Read, McKinsey, 2018)',
      'BCG\'s 2020 report drew on its work with 70 companies and a survey of 825 senior executives who rated their own programs. 30% met or beat their target value with sustained change, 44% created some value but missed targets, and 26% delivered less than half the target value. (Read, BCG, 2020) The two figures come from different samples and definitions, both rest on self-ratings, and both firms sell transformation work. Read together, they say most programs fall short. (Inferred)',
      'BCG found no link between the amount spent and the outcome, found that companies covering only three or four of its six success factors still failed, and named resistance in the "frozen middle" of management as a common cause. McKinsey found the odds of success more than tripled, in respondents\' own ratings, when leaders told a clear change story. (Read, BCG, 2020; Read, McKinsey, 2018)',
      'MIT CISR reports that the transformation progress it had measured since 2017 was stalling by the end of 2022, as transformation became one of several priorities alongside generative AI. (Read, MIT CISR briefing abstract, 2023)'
    ] },
    { id: 'dtp1-3', title: 'Sequencing and dependencies', status: D, levels: [DIR, VP, C], sources: ['dtp1d', 'dtp1a'], links: ['br-ts-5'], body: [
      'BCG advises configuring for success first and then going big: pick one or two lighthouse use cases, build a minimum viable solution, test and iterate, then scale, and build the platforms needed for scale once the use case proves out. It found that program scope did not change the odds, and that waiting until every success factor is in place is impractical. (Read, BCG, 2020)',
      'MIT CISR found 22% of firms pursuing more than one pathway at once. Those that coordinated their pathways were on average 59% of the way through their transformation, against 30% for those that did not; progress is self-assessed and the link is a correlation. Single source. (Read, MIT Sloan, 2022)',
      'Map dependencies before dating initiatives. Shared data, platform and process changes come before the customer features that rely on them, and two initiatives that need the same teams or the same customers go in different quarters. Blast Radius ts-5 covers how to sequence legacy modernization. (Inferred)'
    ] },
    { id: 'dtp1-4', title: 'Change capacity', status: D, levels: [DIR, VP, C], sources: ['dtp1e', 'dtp1c', 'dtp1d'], links: ['br-pc-3'], body: [
      'Gartner\'s July 2022 survey of 860 HR leaders found 45% said their employees were fatigued from continuous disruption. Gartner also reports that open-source change strategies, which involve employees throughout, cut the risk of change fatigue by 29 percentage points; the release does not show its method or baseline. Single source; Gartner sells this research. (Read, Gartner, 2022)',
      'McKinsey\'s 2018 survey found the odds of success rose when employees helped decide where to apply digital tools. (Read, McKinsey, 2018) BCG names middle managers as a common source of resistance and advises involving them in planning and making the value clear to them. (Read, BCG, 2020)',
      'Treat change capacity as a budget. Each business unit can absorb a limited amount of change per quarter, every initiative draws on it, and initiatives that hit the same people should be staggered. The transformation sim NSN-3 practices this: you schedule six initiatives across eight quarters within a change-capacity limit. Blast Radius pc-3 covers ADKAR, how one person moves through a change. (Inferred)'
    ] },
    { id: 'dtp1-5', title: 'Funding and governance', status: D, levels: [VP, C], sources: ['dtp1d', 'dtp1c', 'dtp1f', 'dtp1g'], links: [], body: [
      'BCG found that programs which missed their targets spent about as much as the winners. In its account, governance that works has leaders act as escalation points, for example with a standing weekly impediments item, and adapts as the context changes. (Read, BCG, 2020) McKinsey lists engaging a full-time leader for the transformation office among the practices tied to success. (Read, McKinsey, 2018)',
      'The UK Government Digital Service\'s governance principles say governance should not slow delivery, should make decisions when needed at the right level, should have leaders go and see the teams\' work, should do things only if they add value, and should trust and verify. (Read, GOV.UK, 2016) Its alpha guidance has teams decide from evidence whether to move to beta, repeat discovery or alpha, or stop altogether. (Read, GOV.UK, 2019)',
      'Fund in stages tied to evidence: release the next tranche when the previous stage shows its measures moving, and make stopping a normal outcome. Steering reviews look at outcome measures and open blockers each month. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'DTP1-01', lesson: 'dtp1-1', level: 'Remember', stem: 'In MIT CISR\'s Future Ready research, what share of the 1,311 firms were future ready?',
      options: ['About 7% of the firms', 'About 45% of the firms', 'About 22% of the firms', 'About 61% of the firms'], answer: 2,
      why: 'The 2022 press release says 22% of firms were future ready.',
      whyNot: { 0: '7% is the share on the create-a-new-unit pathway.', 1: 'The research reports 22%.', 3: 'The research reports 22%.' } },
    { id: 'DTP1-02', lesson: 'dtp1-1', level: 'Apply', stem: 'A firm\'s customer experience is far below its rivals\' and daunting new entrants are winning share. Which MIT CISR pathway fits?',
      options: ['Delight customers first', 'Industrialize the operations first', 'Create a new unit outside the firm', 'Alternate the focus like stair steps'], answer: 0,
      why: 'Delight customers first fits when the customer experience is well below average or new competitors are daunting.',
      whyNot: { 1: 'Industrialize fits when the customer experience is already good enough.', 2: 'A new unit fits when changing the existing firm looks too hard.', 3: 'Stair steps fits when both experience and efficiency must improve together.' } },
    { id: 'DTP1-03', lesson: 'dtp1-1', level: 'Analyze', stem: 'The CIO calls a core-system replacement a transformation, though processes and the business model stay the same. What does the lesson call it?',
      options: ['A full transformation, because of its large budget', 'A transformation, since it touches every unit', 'A failed program, since nothing will change at all', 'A project inside a transformation, at most'], answer: 3,
      why: 'The lesson counts a program as a transformation only when it changes how the company creates value or runs core operations.',
      whyNot: { 0: 'Budget size does not make a program a transformation.', 1: 'Reach across units does not change the business model.', 2: 'The project may succeed on its own terms.' } },
    { id: 'DTP1-04', lesson: 'dtp1-2', level: 'Remember', stem: 'How did McKinsey\'s 2018 survey define a successful digital transformation?',
      options: ['Delivered on time and within the approved budget', 'Rated a success at improving and sustaining gains', 'Met every target set in the original business case', 'Raised the share price against peers for two years'], answer: 1,
      why: 'Respondents had to rate it very or completely successful at both improving performance and sustaining the gains.',
      whyNot: { 0: 'Time and budget were not the test.', 2: 'The test was a self-rating; no check against the business case was made.', 3: 'Share price was not the test.' } },
    { id: 'DTP1-05', lesson: 'dtp1-2', level: 'Apply', stem: 'A board member states as settled fact that most transformations fail. How should you present the evidence?',
      options: ['As settled fact, confirmed by many independent audits of programs', 'As a myth that has no data behind it at all', 'As two self-rated surveys, by firms that sell this work', 'As one survey that all the consulting firms agree on'], answer: 2,
      why: 'McKinsey (16% success) and BCG (30%) use different samples and definitions, rest on self-ratings, and both sell transformation work.',
      whyNot: { 0: 'Both figures come from consulting firms\' surveys; no audits are cited.', 1: 'Two surveys do support the claim that most programs fall short.', 3: 'McKinsey reported 16% success; the 30% figure is BCG\'s.' } },
    { id: 'DTP1-06', lesson: 'dtp1-2', level: 'Analyze', stem: 'A program had double its peers\' budget and still missed its targets. Which BCG finding fits?',
      options: ['Spending showed no link to the outcome', 'Bigger budgets reliably raised the odds', 'Program scope drove most of the failures', 'Smaller firms spent more per employee'], answer: 0,
      why: 'BCG found no link between the amount spent and the outcome.',
      whyNot: { 1: 'BCG found no such link.', 2: 'BCG found scope did not change the odds.', 3: 'BCG reports nothing on spend per employee.' } },
    { id: 'DTP1-07', lesson: 'dtp1-3', level: 'Apply', stem: 'A new program plans to launch twelve initiatives at once across every business unit. What does BCG advise?',
      options: ['Build every shared platform before any use case', 'Launch all twelve, since a wider scope raises the odds', 'Wait until all six success factors are in place', 'Start with one or two lighthouse use cases'], answer: 3,
      why: 'BCG advises one or two lighthouse use cases, a minimum viable solution, iteration, then scale.',
      whyNot: { 0: 'BCG builds the platforms for scale after the use case proves out.', 1: 'BCG found scope did not change the odds.', 2: 'BCG calls waiting for every factor impractical.' } },
    { id: 'DTP1-08', lesson: 'dtp1-3', level: 'Analyze', stem: 'A customer app feature depends on a new customer data platform scheduled for the same quarter. What does the lesson suggest?',
      options: ['Ship both together in one release and fix gaps after launch', 'Schedule the data platform ahead of the feature', 'Drop the data platform to protect the feature', 'Ask each team to plan its own dates separately'], answer: 1,
      why: 'Shared data and platform changes come before the customer features that rely on them.',
      whyNot: { 0: 'Same-quarter launch ignores the dependency.', 2: 'The feature cannot work without the platform it depends on.', 3: 'Separate plans hide the dependency.' } },
    { id: 'DTP1-09', lesson: 'dtp1-4', level: 'Apply', stem: 'Three initiatives all change the branch staff\'s daily work in the same quarter. What does the lesson recommend?',
      options: ['Run all three at once so the disruption ends sooner', 'Cut the change training to save the staff time', 'Stagger them so the same people absorb less at once', 'Hand the timing decision to each branch manager alone'], answer: 2,
      why: 'The lesson treats change capacity as a budget and staggers initiatives that hit the same people.',
      whyNot: { 0: 'Stacking them draws the same people\'s capacity three times in one quarter.', 1: 'Less support does not add capacity.', 3: 'Local decisions do not coordinate the load.' } },
    { id: 'DTP1-10', lesson: 'dtp1-4', level: 'Remember', stem: 'In Gartner\'s July 2022 survey of 860 HR leaders, what share said employees were fatigued?',
      options: ['About 45%', 'About 16%', 'About 74%', 'About 29%'], answer: 0,
      why: '45% of HR leaders said their employees were fatigued from continuous disruption.',
      whyNot: { 1: '16% is McKinsey\'s 2018 success rate.', 2: 'The lesson gives 45%.', 3: '29 percentage points is the cut in fatigue risk from open-source change strategies.' } },
    { id: 'DTP1-11', lesson: 'dtp1-5', level: 'Apply', stem: 'An alpha prototype shows the team cannot meet user needs at a sensible cost. What does the GOV.UK guidance allow?',
      options: ['Move to beta, since the alpha is complete', 'Skip to live to recover the money spent', 'Extend the alpha until a solution appears', 'Stop, or repeat discovery or the alpha'], answer: 3,
      why: 'If the team is not confident, the guidance says it can stop altogether or repeat discovery or alpha.',
      whyNot: { 0: 'Moving to beta needs confidence the service can meet needs cost-effectively.', 1: 'Skipping phases to recover sunk cost is not in the guidance.', 2: 'The guidance ends alpha at a decision, typically after 6 to 8 weeks.' } },
    { id: 'DTP1-12', lesson: 'dtp1-5', level: 'Understand', stem: 'Which of these is one of GOV.UK\'s governance principles for agile delivery?',
      options: ['Approve every change at the steering board', 'Go and see the teams\' work for yourself', 'Fund each project for its full life up front', 'Report each team\'s status by color weekly'], answer: 1,
      why: 'Go see for yourself is one of the six principles: leaders visit teams and attend their reviews.',
      whyNot: { 0: 'The principles ask for decisions at the right level and governance that does not slow delivery.', 2: 'The principles say to do things only if they add value; up-front funding is not among them.', 3: 'Color status reports are not among the principles.' } }
  ],
  cards: [
    { id: 'DTP1C-01', front: 'Digital transformation (TechTarget, 2023)', back: 'The shift from analog to data-centric business models.' },
    { id: 'DTP1C-02', front: 'Future ready (MIT CISR, 1,311 firms; single source)', back: '22% future ready; on average 17.3 points higher revenue growth and 14.0 points higher net margins than industry.' },
    { id: 'DTP1C-03', front: 'MIT CISR\'s four pathways', back: 'Industrialize; delight customers first; alternate like stair steps; create a new unit.' },
    { id: 'DTP1C-04', front: 'Transformation success rates (two sources, both sellers)', back: 'McKinsey 2018: 16% improved and sustained (1,793 respondents, self-rated). BCG 2020: 30% met target value with sustained change (825 executives, 70 companies).' },
    { id: 'DTP1C-05', front: 'BCG on spend and scope (2020)', back: 'No link between amount spent and outcome; scope did not change the odds; three or four of six factors still failed.' },
    { id: 'DTP1C-06', front: 'Lighthouse sequencing (BCG, 2020)', back: 'One or two lighthouse use cases, a minimum viable solution, iterate, then scale; build platforms for scale once the use case proves out.' },
    { id: 'DTP1C-07', front: 'Coordinating pathways (MIT CISR; single source)', back: 'Coordinated multi-pathway firms averaged 59% complete; uncoordinated ones 30% (self-assessed; a correlation).' },
    { id: 'DTP1C-08', front: 'Change fatigue (Gartner, 860 HR leaders, July 2022; single source)', back: '45% said employees were fatigued. Gartner reports open-source change strategies cut fatigue risk by 29 percentage points (method not shown).' },
    { id: 'DTP1C-09', front: 'GOV.UK governance principles (2016)', back: 'Do not slow delivery; decide when needed at the right level; go see for yourself; only if it adds value; trust and verify.' },
    { id: 'DTP1C-10', front: 'Stage funding (Inferred)', back: 'Release the next tranche when the last stage shows its measures moving; stopping is a normal outcome, as in GOV.UK\'s alpha decision.' }
  ]
};
