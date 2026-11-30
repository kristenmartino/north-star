// Roadmaps for boards and customers (prm1), Chief Product Officer lane. Phase 2, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Builds on pom1-4 (outcome roadmaps) and pom1-6 (dated commitments after discovery); does not repeat them.
// Boundaries: board communication is Blast Radius's module (linked once); PM roadmap craft is Inspect & Adapt's and Dry Run's.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'prm1', lane: 'chief-product-officer', title: 'Roadmaps for boards and customers', prefix: 'prm1', qPrefix: 'PRM1', cPrefix: 'PRM1C' },
  sources: {
    prm1a: ['Aha!, How to customize the right roadmap for your audience (updated Apr 2024)', 'https://www.aha.io/roadmapping/guide/product-roadmap/how-do-product-managers-build-the-right-roadmap', 'Read'],
    prm1b: ['ProductPlan Learning Center, How and when to share your product roadmap (no date shown)', 'https://www.productplan.com/learn/share-product-roadmap', 'Read'],
    prm1c: ['R. Mironov, Your audience\'s real roadmap questions (Dec 31, 2017)', 'https://mironov.com/roadmapq', 'Read'],
    prm1d: ['ProductPlan Learning Center, Tips for presenting your product roadmap to investors and the board (no date shown)', 'https://www.productplan.com/learn/presenting-product-roadmap-to-investors', 'Read'],
    prm1e: ['Insight Partners, S. Perry, 5 ways scaleup product leaders can wow their board of directors (Oct 25, 2018)', 'https://www.insightpartners.com/ideas/5-ways-growth-stage-product-leaders-can-wow-their-board-of-directors/', 'Read'],
    prm1f: ['ProdPad, J. Bastow, Why product roadmaps don\'t need deadlines (Jun 19, 2026)', 'https://www.prodpad.com/blog/product-roadmaps-dont-need-deadlines/', 'Read'],
    prm1g: ['Product Talk, T. Torres, Ask Teresa: my leaders still want roadmaps with timelines (Oct 4, 2023)', 'https://www.producttalk.org/2023/10/roadmaps-with-timelines/', 'Read'],
    prm1h: ['SVPG, M. Cagan, The alternative to roadmaps (Sep 7, 2015)', 'https://www.svpg.com/the-alternative-to-roadmaps/', 'Read'],
    prm1i: ['UserTesting blog, J. Semick, How to communicate product roadmap changes no one wants to hear (Jul 1, 2019)', 'https://www.usertesting.com/blog/communicate-roadmap-changes', 'Read'],
    prm1j: ['Aha! blog, R. Yang, How good product managers deliver bad news (Nov 28, 2017)', 'https://www.aha.io/blog/how-good-product-managers-deliver-bad-news', 'Read']
  },
  lessons: [
    { id: 'prm1-1', title: 'One plan, a roadmap for each audience', status: D, levels: [DIR, VP, C], sources: ['prm1a', 'prm1b', 'prm1c'], links: [], body: [
      'Aha! says product managers often keep several versions of the roadmap, one per audience, and that no single format fits every case. Executives get vision, key initiatives and timelines for major bodies of work. Sales gets upcoming releases. Customer success gets in-progress features, dates and status so it can answer customers. Engineering gets the most detail: planned features, internal due dates and dependencies. (Read, Aha!, 2024) Aha! sells roadmapping software, so its advice to keep many views may also serve as a product pitch. (Inferred)',
      'ProductPlan gives similar advice: broad timeframes and few details for executives, enough timelines and dependencies for engineering to plan, and for sales the upcoming features and the reason for each, with costs and resourcing left out. It warns that sales reps can treat an estimated date as an implied promise even when it is labeled an estimate. (Read, ProductPlan, no date)',
      'Rich Mironov argues that each function asks a different real question of the roadmap. Sales asks about its own accounts, marketing wants new features and stories, executives ask why more is not getting done, support wants fixes, engineering wants to know it is building the right things, and long-contract customers want proof of a sensible plan. He answers executives with trades between items and shows each customer the three to five items that matter most to them. (Read, Mironov, 2017)',
      'For a product leader, the versions are views of one plan. pom1-4 sets that plan as outcomes; each audience view then shows the part of it that audience can act on, and every view changes when the plan does. Two versions that disagree on an item are a planning problem. (Inferred)'
    ] },
    { id: 'prm1-2', title: 'The board and investor roadmap', status: D, levels: [VP, C], sources: ['prm1d', 'prm1e'], links: ['br-bd-1'], body: [
      'ProductPlan says board members care about long-term company value, competitive position, growth and technology that could matter in an acquisition, while current investors care about return and viability. Its advice: keep it brief, like a memo, with a few metrics and no data dumps; leave technical debt and usability for other forums; present product choices as investments and say how they are expected to pay off over the next 6, 12 and 24 months, a breakdown it relays from Steven Jones. (Read, ProductPlan, no date, with the horizons Relayed)',
      'Shelley Perry of Insight Partners tells product leaders to tie the product story to the CEO\'s company priorities, connect each product metric to revenue or cost, and show a roadmap that explains why each investment matters, what it costs and what it should return. She also suggests showing how technology spend splits across innovation, maintenance, quality and security, and naming the risks to the plan with a mitigation for each. (Read, Insight Partners, 2018)',
      'Both sources ask product leaders to align the deck with the CEO and other leaders before the board sees it: ProductPlan says to send the leadership team the materials in advance, and Insight Partners says to check them against the CEO\'s and other leaders\' decks. (Read, ProductPlan; Read, Insight Partners) How the board update itself is built and delivered belongs to Blast Radius\'s board lessons. (Inferred)',
      'A board roadmap, read this way, is an investment view: themes, money, expected return and risk, on horizons of a year or more. A feature list with dates answers a question the board rarely asks and creates commitments it will remember. (Inferred)'
    ] },
    { id: 'prm1-3', title: 'Commitments and what they cost', status: D, levels: [DIR, VP, C], sources: ['prm1f', 'prm1g', 'prm1h', 'prm1b'], links: [], body: [
      'Cagan says any replacement for a roadmap must still meet management\'s two needs: confidence that teams work on the highest-value items, and a way to track the date commitments the business must make. pom1-6 covers his answer, a dated commitment made only after discovery. (Read, SVPG, 2015)',
      'Janna Bastow argues that once a roadmap shows dates, people read it as a commitment. She lists what imposed deadlines tend to produce: padded estimates, cut scope, cut quality, or a missed date anyway. Her rule keeps problems and outcomes fixed and leaves features, solutions and dates flexible, with real dates reserved for external constraints such as regulation or contracts. Her Now, Next, Later format sorts items by confidence. (Read, ProdPad, 2026)',
      'Teresa Torres says date-based feature roadmaps rarely hold and erode trust when they slip; teams can commit to outcomes, and features by date are the part to avoid. Where leaders insist on timelines, she advises starting from the timeline they want and adding outcomes to it over time. (Read, Product Talk, 2023)',
      'Each commitment has a cost the leader should name before making it: the padding and scope cuts Bastow lists, the options the team gives up once a feature is promised, and the trust spent if the date slips. A Chief Product Officer who tracks every external date the company has made can see this total. (Inferred)'
    ] },
    { id: 'prm1-4', title: 'Communicating change and delay', status: D, levels: [DIR, VP, C], sources: ['prm1i', 'prm1j', 'prm1g'], links: [], body: [
      'Jim Semick advises stating a delay plainly, with no hedging, and owning it; showing that you understand why it matters to that person; and giving the reason in terms that audience cares about. Executives can hear about resource constraints. Customers should hear how the delay protects them from something not yet stable, since internal resource moves do not reassure them. He also warns that a delay can upset trade shows and sales meetings. (Read, UserTesting, 2019)',
      'Ron Yang\'s advice: share bad news early, be direct and stop talking, explain the reasoning, say "we", acknowledge the disappointment, and bring a plan to get back on track or a workaround. Deliver it in person where possible and take questions. (Read, Aha!, 2017)',
      'Torres suggests explaining a descoped or delayed solution in terms of the opportunity and outcome it serves, and telling customers mostly about the next release, since they care far less about distant quarters than the product team does. (Read, Product Talk, 2023) Semick adds that roadmaps with broad timeframes and regular roadmap reviews with sales, marketing, customer success and executives reduce surprises. (Read, UserTesting, 2019)',
      'Neither Semick nor Yang sets an order for who hears first. A common sense order is the people who must act or repeat the message, sales and customer success, before customers hear it, so the field is not caught out. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'PRM1-01', lesson: 'prm1-1', level: 'Understand', stem: 'According to Aha!, which audience needs the most detailed roadmap?',
      options: ['The board, which needs every feature to approve funding', 'Customers, who need dates to plan their own work', 'Engineering: features, internal dates and dependencies', 'Executives, who need each team\'s full backlog'], answer: 2,
      why: 'Aha! describes the engineering view as the most granular: features, internal due dates and dependencies.',
      whyNot: { 0: 'Aha! gives executives and leadership a high-level view.', 1: 'Customer views are high level in every source here.', 3: 'Executives get vision, initiatives and major timelines.' } },
    { id: 'PRM1-02', lesson: 'prm1-1', level: 'Apply', stem: 'A sales leader wants the engineering roadmap with all estimated dates to share with reps. What does ProductPlan warn?',
      options: ['Reps can read estimated dates as an implied promise', 'Reps will stop using a roadmap that leaves out development costs', 'Engineering dates are always too late for sales', 'Sales should see dates only after legal review'], answer: 0,
      why: 'ProductPlan warns reps may treat estimates as promises even when labeled as estimates.',
      whyNot: { 1: 'ProductPlan says to leave costs out of the sales view.', 2: 'The warning is about how reps read estimated dates.', 3: 'Legal review is not part of its advice.' } },
    { id: 'PRM1-03', lesson: 'prm1-1', level: 'Analyze', stem: 'The sales roadmap and the engineering roadmap show the same item in different quarters. What does this show?',
      options: ['Normal tailoring, since each audience needs its own set of facts', 'A sales problem, since reps should not see dates at all', 'An engineering problem, since estimates should be padded', 'A planning problem: the views no longer share one plan'], answer: 3,
      why: 'Audience views should differ in detail, never in the facts of the plan they come from.',
      whyNot: { 0: 'Tailoring changes detail; it does not change when an item ships.', 1: 'Hiding dates from sales does not fix the disagreement.', 2: 'Padding hides the gap and adds the costs Bastow lists.' } },
    { id: 'PRM1-04', lesson: 'prm1-2', level: 'Apply', stem: 'You have twenty minutes with the board for the product update. What should the roadmap show?',
      options: ['Every feature planned for the year with its ship date', 'Investment themes, cost, expected return and risks', 'The technical debt backlog and the usability issues found', 'Each team\'s sprint goals for the coming quarter'], answer: 1,
      why: 'ProductPlan and Insight Partners both frame the board roadmap as investments with cost, return and risk.',
      whyNot: { 0: 'A dated feature list creates commitments the board will remember.', 2: 'ProductPlan saves technical debt and usability for other forums.', 3: 'Sprint goals are far below the board\'s horizon.' } },
    { id: 'PRM1-05', lesson: 'prm1-2', level: 'Remember', stem: 'What does Insight Partners tell product leaders to connect every product metric to?',
      options: ['Revenue or cost', 'Daily active users', 'Engineering velocity', 'Net promoter score'], answer: 0,
      why: 'Perry says board members track revenue and cost most closely, so product metrics should tie to them.',
      whyNot: { 1: 'Usage is an input; the board wants its link to revenue or cost.', 2: 'Velocity measures team output.', 3: 'Perry does not name it as the anchor.' } },
    { id: 'PRM1-06', lesson: 'prm1-2', level: 'Evaluate', stem: 'The CEO has not seen your board roadmap and the meeting is tomorrow. What do both sources advise?',
      options: ['Present it as drafted, since product owns the roadmap', 'Send it to board members directly tonight so they can prepare in advance', 'Align it with the CEO and leaders before the board sees it', 'Cut it from the deck and show it at the next meeting'], answer: 2,
      why: 'ProductPlan and Insight Partners both ask for alignment with the CEO and leadership before the board sees it.',
      whyNot: { 0: 'Owning the roadmap does not remove the need for one story.', 1: 'Going around the CEO risks contradicting management.', 3: 'Dropping it avoids the work the sources ask for.' } },
    { id: 'PRM1-07', lesson: 'prm1-3', level: 'Understand', stem: 'Under Bastow\'s rule, which roadmap elements stay fixed and which stay flexible?',
      options: ['Dates fixed so sales can plan; outcomes flexible as teams learn', 'Features fixed; problems flexible', 'Problems and outcomes fixed; features and dates flexible', 'Everything flexible until the quarter\'s planning starts'], answer: 2,
      why: 'Bastow keeps problems and outcomes fixed, with features, solutions and dates flexible.',
      whyNot: { 0: 'That reverses her rule.', 1: 'That also reverses it.', 3: 'Her rule keeps outcomes fixed.' } },
    { id: 'PRM1-08', lesson: 'prm1-3', level: 'Apply', stem: 'A regulator sets a compliance deadline for a feature. How should the roadmap treat it?',
      options: ['Keep it in Later until discovery is complete', 'Show it with a real date, since the constraint is external', 'Remove the date so sales cannot repeat it', 'Commit to an earlier internal date and pad the estimate to be safe'], answer: 1,
      why: 'Bastow reserves real dates for external constraints such as regulation or contracts.',
      whyNot: { 0: 'The deadline is fixed whatever the confidence column says.', 2: 'Hiding a real external date helps no one.', 3: 'Padding is one of the costs she lists.' } },
    { id: 'PRM1-09', lesson: 'prm1-4', level: 'Apply', stem: 'A promised feature will miss its date. What should you tell the affected customer about the reason?',
      options: ['That its engineers were moved onto another team\'s urgent project', 'That the date was always only an estimate', 'Nothing, until a new date is certain', 'That the delay keeps an unstable feature from reaching them'], answer: 3,
      why: 'Semick says internal resource moves do not reassure customers; explain how the delay protects them.',
      whyNot: { 0: 'Semick reserves resource explanations for executives.', 1: 'This hedges and does not own the delay.', 2: 'Yang says share bad news early.' } },
    { id: 'PRM1-10', lesson: 'prm1-4', level: 'Evaluate', stem: 'You learn on Monday that a launch will slip a month. When and how should you tell stakeholders?',
      options: ['Now, plainly, with the reason and a recovery plan', 'At the original launch date, once the slip is fully certain', 'Next quarter\'s roadmap review, to avoid alarm', 'By an updated roadmap file with no message'], answer: 0,
      why: 'Yang and Semick: tell early, be direct, give the reason and bring a plan or workaround.',
      whyNot: { 1: 'Waiting leaves less room to recover.', 2: 'A late surprise costs more trust.', 3: 'A silent file change is hedging by omission.' } }
  ],
  cards: [
    { id: 'PRM1C-01', front: 'Roadmap views by audience (Aha!, ProductPlan)', back: 'Executives: vision, initiatives, broad timeframes. Sales: upcoming features and why. Customer success: status and dates. Engineering: features, internal dates, dependencies.' },
    { id: 'PRM1C-02', front: 'The sales-date risk (ProductPlan)', back: 'Reps can read an estimated date as an implied promise, even when it is labeled an estimate.' },
    { id: 'PRM1C-03', front: 'Each audience\'s real question (Mironov)', back: 'Sales: my accounts. Executives: why not more. Customers: show me a sensible plan, with the three to five items that matter to them.' },
    { id: 'PRM1C-04', front: 'Board roadmap (ProductPlan)', back: 'Brief, a few metrics, choices framed as investments with payoff over 6, 12 and 24 months; technical debt and usability elsewhere.' },
    { id: 'PRM1C-05', front: 'Board roadmap (Insight Partners)', back: 'Tie to the CEO\'s priorities; metrics to revenue or cost; why, cost and return per investment; spend split; risks with mitigations.' },
    { id: 'PRM1C-06', front: 'Fixed and flexible (Bastow)', back: 'Problems and outcomes fixed; features, solutions and dates flexible; real dates for external constraints.' },
    { id: 'PRM1C-07', front: 'What imposed deadlines produce (Bastow)', back: 'Padded estimates, cut scope, cut quality, or a missed date anyway.' },
    { id: 'PRM1C-08', front: 'Delivering a delay (Semick, Yang)', back: 'Early, plain, owned; the reason in the audience\'s terms; a recovery plan or workaround.' }
  ]
};
