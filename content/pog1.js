// Product org design and leveling (pog1), Chief Product Officer lane. Phase 2, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers; source figures stated as Read with source and year.
// Builds on pom1-5 (what product operations is). Design's place in the org is dio1. Revenue org design is Run Rate's og1.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'pog1', lane: 'chief-product-officer', title: 'Product org design and leveling', prefix: 'pog1', qPrefix: 'POG1', cPrefix: 'POG1C' },
  sources: {
    pog1a: ['Mind the Product, M. Eriksson, Understanding product manager levels: job titles, career path, and responsibilities explained (Jul 9, 2018)', 'https://mindtheproduct.com/product-management-hierarchy', 'Read'],
    pog1b: ['GitLab Handbook, Job description library: Product Management - Leadership (modified Apr 9, 2026)', 'https://handbook.gitlab.com/job-description-library/product/product-management-leadership/', 'Read'],
    pog1c: ['a16z, C. Horn, C. Hubbard and J. Zucker, Hiring a Chief Product Officer (Jun 14, 2023; modified Feb 12, 2025)', 'https://a16z.com/hiring-a-chief-product-officer/', 'Read'],
    pog1d: ['SVPG, M. Cagan, The product model and org design (Jul 30, 2024)', 'https://www.svpg.com/the-product-model-and-org-design/', 'Read'],
    pog1e: ['Mind the Product, P. Goros, Why you should organize product teams around customer experiences (Feb 26, 2019)', 'https://mindtheproduct.com/why-you-should-organize-product-teams-around-customer-experiences', 'Read'],
    pog1f: ['Mind the Product, E. Ayer, Product leaders\' guide to team topologies (Dec 14, 2023)', 'https://www.mindtheproduct.com/product-leaders-guide-to-team-topologies', 'Read'],
    pog1g: ['Pave, R&D team structure benchmarks: engineer-to-PM ratios by company size (Dec 23, 2024)', 'https://pave.com/blog-posts/research-development-org-structure-benchmarks', 'Read'],
    pog1h: ['K. Norton, The ideal ratio of engineers to product managers (Mar 27, 2017)', 'https://bringthedonuts.com/newsletter/ideal-ratio-engineers-to-product-managers.html', 'Read'],
    pog1i: ['Nielsen Norman Group, K. Kaplan, Typical designer-to-developer and researcher-to-designer ratios (Nov 15, 2020)', 'https://www.nngroup.com/articles/ux-developer-ratio/', 'Read'],
    pog1j: ['Egon Zehnder, How to avoid common mistakes in hiring product leaders (Aug 2024)', 'https://www.egonzehnder.com/functions/technology-officers/product-officers/insights/the-top-mistakes-executive-recruiters-make-when-hiring-product-leaders', 'Read'],
    pog1k: ['SVPG, Product coaching (service page, modified Dec 6, 2024)', 'https://www.svpg.com/product-coaching/', 'Read'],
    pog1l: ['SVPG, M. Cagan, Product ops overview (Dec 20, 2021)', 'https://www.svpg.com/product-ops-overview/', 'Read'],
    pog1m: ['Product-Led Alliance, The state of product operations report 2025 (May 29, 2025)', 'https://www.productledalliance.com/state-product-operations-report-2025/', 'Read'],
    pog1n: ['Pendo glossary, Product operations (Jul 29, 2025; modified Sep 17, 2026)', 'https://www.pendo.io/glossary/product-operations/', 'Read']
  },
  lessons: [
    { id: 'pog1-1', title: 'Scope at each level, from product manager to Chief Product Officer', status: D, levels: [VP, C], sources: ['pog1a', 'pog1b', 'pog1c'], links: [], body: [
      'Martin Eriksson\'s ladder at Mind the Product: a product manager owns a product or customer journey and leads one team\'s work; a senior product manager does the same work with more weight or some mentoring; a product director or group product manager moves from owning a product to leading other product managers and alignment; a VP of Product manages product managers, usually owns a budget and sometimes a P&L; the Chief Product Officer manages several product teams, owns product strategy and represents product at the executive table. He also names a senior individual track, the lead product manager, who manages no one. (Read, Mind the Product, 2018)',
      'GitLab\'s public job library shows scope by time horizon. A group product manager plans 2 to 4 quarters ahead; a senior group product manager 4 to 6 quarters with a 2 to 3 year vision; a director 12 to 18 months with a 3 year vision and typically 4 to 6 direct reports; a senior director 2 to 3 years, acting as a strategic peer to VPs and the C-suite. (Read, GitLab, 2026) These are one company\'s levels. (Inferred)',
      'a16z lists what a Chief Product Officer usually owns: product roadmap and strategy, customer insights and product analytics. Product marketing and design may report to the role depending on the person\'s strengths, and user research usually sits with design. (Read, a16z, 2023)',
      'Read together, each step up widens three things: the time horizon, the number of teams whose outcomes you answer for, and how much of your work is through other managers. Eriksson notes smaller companies merge tiers, so a title alone does not show the scope. (Read, Mind the Product, 2018, for merged tiers; Inferred for the three dimensions)'
    ] },
    { id: 'pog1-2', title: 'Team topology: by customer, by journey or by platform', status: D, levels: [VP, C], sources: ['pog1d', 'pog1e', 'pog1f'], links: [], body: [
      'Cagan separates org structure, meaning who reports to whom, from team topology, meaning what each product team owns and how cross-functional teams work together. The two can change independently. Every topology makes some things easier and others harder, and the main inputs to the choice are business strategy, product vision and product strategy. He adds that adopting the product model does not by itself require a reorg. (Read, SVPG, 2024)',
      'Panagiotis Goros argues for teams that own a whole customer experience. When several product managers each own a slice, no one owns the journey, and the product shows the seams of the org. The costs he names: harder planning and integration as more teams touch one experience, shared components that no team owns and that decay, inconsistent handling of the same feature, and some loss of delivery efficiency. (Read, Mind the Product, 2019)',
      'Elizabeth Ayer applies Team Topologies to product orgs. Stream-aligned teams serve external customers; platform, enabling and complicated-subsystem teams serve internal ones, and each must trace back to a stream-aligned team. Her design principles: a clear purpose per team tied to a customer outcome, limited team size, low cognitive load and few handoffs. Warning signs include teams blocked by other teams and unclear ownership of customer issues. (Read, Mind the Product, 2023)',
      'The three common cuts are by customer segment, by journey and by platform. A segment cut fits when segments need different things, a journey cut when one experience crosses many products, and platform teams when several stream-aligned teams depend on the same capability. Most large product orgs mix them. (Inferred)'
    ] },
    { id: 'pog1-3', title: 'Ratios to engineering and design', status: D, levels: [VP, C], sources: ['pog1g', 'pog1h', 'pog1i'], links: [], body: [
      'Pave\'s 2024 benchmark, from about 233,000 R&D employees at 4,195 companies, found around 5 engineers per product manager at companies of 1 to 100 employees and around 11 at companies of 3,000 or more. Product managers were about 13% of R&D at the small end and about 7% at the large end. Pave says the right ratio depends on the company and product. (Read, Pave, 2024)',
      'Ken Norton\'s 2017 figure is 5 to 9 engineers per product manager, from an informal Twitter poll of more than 50 replies and his own best teams. He says the number should follow the count of product surfaces, including APIs and internal tools, the product managers\' seniority and the product\'s stage, and that too few product managers is better than too many. (Read, Norton, 2017)',
      'The two sources are independent and use different methods, a payroll dataset and a poll, and their ranges overlap at the small end. Pave\'s large-company figure sits above Norton\'s range. (Read, Pave and Norton, for the figures; Inferred for the comparison)',
      'For design, Nielsen Norman Group\'s 2020 survey (377 answered the ratio questions) found the most common answer was one designer per 10 or fewer developers, and it found no clear link between the ratio and self-reported impact or maturity. Norton prefers one designer per product manager on user-facing surfaces and gives no data for it. These measure different things, so they are two views, one survey and one practitioner\'s rule. dio1 covers where design reports. (Read, Nielsen Norman Group, 2020; Read, Norton, 2017; Inferred for the comparison)'
    ] },
    { id: 'pog1-4', title: 'Hiring and growing product leaders', status: D, levels: [VP, C], sources: ['pog1c', 'pog1j', 'pog1k'], links: [], body: [
      'a16z lists signs a company needs a Chief Product Officer: a move from one product to several, more opportunities than capacity, new markets, a disjointed customer experience with rising churn, and a gap between sales and engineering. Its main hiring mistake is a candidate from a celebrated product company who never owned the roadmap and its trade-offs; it suggests probing for that ownership, a working session with engineering, and references from strong engineers. (Read, a16z, 2023)',
      'Egon Zehnder lists mistakes recruiters make with product leaders: treating team size as success when a big team may have done mostly maintenance, trusting brand names, overweighting technical skill, using generic competency models, assuming success in a startup carries over to a larger company, and under-testing strategic thinking. (Read, Egon Zehnder, 2024)',
      'SVPG says managers of product managers, designers and engineers should treat coaching as their main responsibility, and that many leaders are still learning to coach. (Read, SVPG, product coaching page, 2024) SVPG sells coaching referrals on that page, so the emphasis is partly a pitch. (Inferred)',
      'Growing leaders from inside follows from the level map in pog1-1: give a strong product manager a wider horizon or a second team before the title, and coach the move from doing the work to leading through others. (Inferred)'
    ] },
    { id: 'pog1-5', title: 'Where product operations reports and how big it is', status: D, levels: [VP, C], sources: ['pog1l', 'pog1m', 'pog1n'], links: [], body: [
      'pom1-5 covers what product operations does. On placement, Cagan\'s force-multiplier model puts product operations at the same level as product management and product design. (Read, SVPG, 2021) That places it under the product leader. (Inferred) He asks for senior staff, often a principal product manager for the best-practices work, and warns against staffing it with very junior people. (Read, SVPG, 2021)',
      'The Product-Led Alliance\'s 2025 survey found almost half of dedicated product operations teams report directly to the Chief Product Officer and three quarters work as a central team. Role clarity was the top challenge, and one in five teams had no formal way to measure the function. The page gives no sample size. (Read, Product-Led Alliance, 2025)',
      'On size, no source opened here gives a headcount or a ratio to product managers. Pendo says companies often start the function at 5 to 10 product managers or after Series B, with no data behind it. (Read, Pendo, 2025) Treat that as one vendor\'s rule of thumb. (Inferred)',
      'Two sources are consistent with placement near the product leader, from different angles: Cagan as a design principle and the Product-Led Alliance as a survey result in which almost half report to the Chief Product Officer. Size is single-source and unsupported, so a leader should size product operations from the work pom1-5 lists. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'POG1-01', lesson: 'pog1-1', level: 'Understand', stem: 'In Eriksson\'s ladder, what changes at the director or group product manager step?',
      options: ['Starts owning a product and a team for the very first time', 'Moves from owning a product to leading product managers', 'Takes on a full P&L for the business unit', 'Stops working day to day with engineering and design'], answer: 1,
      why: 'Eriksson describes the director or group product manager step as moving from owning a product to leading others and alignment.',
      whyNot: { 0: 'Owning a product starts at product manager.', 2: 'Eriksson puts budgets and some P&Ls at VP.', 3: 'Leading product managers still means working across functions.' } },
    { id: 'POG1-02', lesson: 'pog1-1', level: 'Apply', stem: 'A candidate\'s title was VP of Product at a 30-person startup. What should you check before leveling them?',
      options: ['Nothing more, since the title already sets the level', 'Only whether the startup raised a large funding round', 'Only how many engineers worked at the company', 'Their horizon, teams answered for and managers led'], answer: 3,
      why: 'Small companies merge tiers, so scope shows in horizon, teams and leading through managers.',
      whyNot: { 0: 'Eriksson notes titles at small companies merge tiers.', 1: 'Funding says little about the person\'s scope.', 2: 'Headcount alone does not show what they led.' } },
    { id: 'POG1-03', lesson: 'pog1-1', level: 'Remember', stem: 'According to a16z, which functions does a Chief Product Officer usually own?',
      options: ['Roadmap and strategy, customer insights, product analytics', 'Engineering, IT operations and information security', 'Sales operations, the pricing desk and the deal desk', 'Customer support, onboarding programs and contract renewals'], answer: 0,
      why: 'a16z names roadmap and strategy, customer insights and product analytics as core.',
      whyNot: { 1: 'Those sit with technology leaders.', 2: 'Those are revenue functions.', 3: 'Those sit with customer success.' } },
    { id: 'POG1-04', lesson: 'pog1-2', level: 'Understand', stem: 'How does Cagan separate team topology from org structure?',
      options: ['Topology is the reporting chart; structure is the office floor layout', 'They are the same thing described by different functions', 'Structure is who reports to whom; topology is what each team owns', 'Topology applies to engineering only; structure to everyone'], answer: 2,
      why: 'Cagan: org structure is reporting lines; topology is ownership and collaboration, and they change independently.',
      whyNot: { 0: 'Reporting lines are what Cagan calls structure.', 1: 'He treats them as separate and able to change apart.', 3: 'Topology covers cross-functional product teams.' } },
    { id: 'POG1-05', lesson: 'pog1-2', level: 'Analyze', stem: 'Checkout feels stitched together because four product managers each own one screen. What does Goros suggest?',
      options: ['Hire a fifth product manager to coordinate the four', 'Move all four product managers under engineering', 'Freeze checkout changes until the next annual plan', 'Give one team the whole checkout experience'], answer: 3,
      why: 'Goros argues for teams owning a whole customer experience so the product does not show org seams.',
      whyNot: { 0: 'A coordinator adds a handoff; no one still owns the journey.', 1: 'A reporting move does not change ownership of the journey.', 2: 'Freezing work leaves the cause in place.' } },
    { id: 'POG1-06', lesson: 'pog1-2', level: 'Apply', stem: 'Three customer-facing teams all build their own identity and login code. Which team type fits the shared need?',
      options: ['A platform team serving the three as internal customers', 'A fourth stream-aligned team for a new customer segment', 'An enabling team that decides each team\'s roadmap', 'No change, since duplication is the cost of autonomy'], answer: 0,
      why: 'Ayer\'s platform teams serve internal customers and trace back to stream-aligned teams.',
      whyNot: { 1: 'Stream-aligned teams serve external customers.', 2: 'Ayer\'s enabling teams support; they do not set roadmaps.', 3: 'Goros warns shared components no team owns tend to decay.' } },
    { id: 'POG1-07', lesson: 'pog1-3', level: 'Remember', stem: 'What engineer-to-product-manager figures did Pave report for the smallest and largest companies?',
      options: ['About 2 at the smallest and about 4 at the largest', 'About 5 at the smallest and about 11 at the largest', 'About 11 at the smallest and about 5 at the largest', 'About 9 at both ends of the range'], answer: 1,
      why: 'Pave 2024: around 5 at 1 to 100 employees, around 11 at 3,000 or more.',
      whyNot: { 0: 'Those are far below Pave\'s figures.', 2: 'This reverses the direction.', 3: 'Pave found the ratio grows with size.' } },
    { id: 'POG1-08', lesson: 'pog1-3', level: 'Evaluate', stem: 'A CFO wants to cut product managers to one per fifteen engineers, citing industry norms. What is the fairest reply?',
      options: ['Agree, since Pave shows large companies run at fifteen', 'Refuse, since Norton proves seven is the only right number for any team', 'Two sources suggest 5 to 11; it should track surfaces and seniority', 'Agree, since fewer product managers is always better'], answer: 2,
      why: 'Pave and Norton overlap around 5 to 11, and Norton ties the ratio to surfaces, seniority and stage.',
      whyNot: { 0: 'Pave reports about 11 at the largest companies.', 1: 'Norton gives a 5 to 9 range from a poll and says it depends.', 3: 'Norton prefers too few to too many, within a range.' } },
    { id: 'POG1-09', lesson: 'pog1-4', level: 'Apply', stem: 'A candidate led a 200-person product org at a famous company. What should you probe first?',
      options: ['Whether the brand will impress the board', 'How many people they managed at the peak of their tenure', 'Which tools their teams used for roadmaps', 'Whether they owned the roadmap and its trade-offs'], answer: 3,
      why: 'a16z and Egon Zehnder both warn against brand and team size; probe real ownership.',
      whyNot: { 0: 'Egon Zehnder warns against trusting brand names.', 1: 'Team size may reflect maintenance work.', 2: 'Tools say little about leadership.' } },
    { id: 'POG1-10', lesson: 'pog1-4', level: 'Understand', stem: 'What does SVPG say a manager of product managers should treat as the main job?',
      options: ['Coaching the people on their teams', 'Writing the requirements for each team', 'Approving every release before launch', 'Running the quarterly budget process'], answer: 0,
      why: 'SVPG names coaching as the primary responsibility of managers of product managers, designers and engineers.',
      whyNot: { 1: 'That is the product manager\'s or team\'s work.', 2: 'Approvals are not the role SVPG describes.', 3: 'SVPG does not name budgeting as the main job.' } },
    { id: 'POG1-11', lesson: 'pog1-5', level: 'Remember', stem: 'What did the Product-Led Alliance 2025 survey find about product operations reporting?',
      options: ['Most teams report to the chief operating officer', 'Almost half report to the Chief Product Officer', 'Nearly all report to the head of engineering', 'Most report to the customer success leader'], answer: 1,
      why: 'Almost half of dedicated product operations teams report directly to the Chief Product Officer.',
      whyNot: { 0: 'The page gives no figure for operations leaders.', 2: 'The page names no engineering reporting share.', 3: 'Customer success is not named as a reporting line.' } },
    { id: 'POG1-12', lesson: 'pog1-5', level: 'Evaluate', stem: 'An adviser says product operations should be one person per five product managers. How should you treat that?',
      options: ['As a benchmark, since vendors publish these figures from data', 'As Cagan\'s rule from his force-multiplier model', 'As unsupported: no source here gives a headcount ratio', 'As the Product-Led Alliance survey median'], answer: 2,
      why: 'Neither Cagan nor the Product-Led Alliance gives a size, and Pendo\'s threshold has no data.',
      whyNot: { 0: 'Pendo\'s threshold has no data behind it.', 1: 'Cagan gives no headcount or ratio.', 3: 'The survey page gives no team sizes.' } }
  ],
  cards: [
    { id: 'POG1C-01', front: 'Product ladder (Eriksson)', back: 'PM owns a product; director or group PM leads PMs; VP owns a budget, sometimes a P&L; Chief Product Officer owns strategy and sits at the executive table.' },
    { id: 'POG1C-02', front: 'Horizon by level (GitLab)', back: 'Group PM 2 to 4 quarters; senior group PM 4 to 6; director 12 to 18 months, 4 to 6 reports; senior director 2 to 3 years.' },
    { id: 'POG1C-03', front: 'What a Chief Product Officer owns (a16z)', back: 'Roadmap and strategy, customer insights, product analytics; product marketing and design depending on the person.' },
    { id: 'POG1C-04', front: 'Structure and topology (Cagan)', back: 'Structure: who reports to whom. Topology: what each team owns. They change independently; strategy drives both.' },
    { id: 'POG1C-05', front: 'Team types (Ayer, Team Topologies)', back: 'Stream-aligned for external customers; platform, enabling and complicated-subsystem for internal ones, each tracing to a stream-aligned team.' },
    { id: 'POG1C-06', front: 'Engineers per product manager (two sources)', back: 'Pave 2024: about 5 at small companies, about 11 at 3,000+. Norton 2017: 5 to 9 from an informal poll.' },
    { id: 'POG1C-07', front: 'Design ratios (two views)', back: 'Nielsen Norman Group 2020: most common, one designer per 10 or fewer developers. Norton: one designer per PM on user-facing surfaces, a preference.' },
    { id: 'POG1C-08', front: 'Hiring mistakes (a16z, Egon Zehnder)', back: 'Brand without ownership, team size as success, overweighting technical skill, assuming startup success transfers.' },
    { id: 'POG1C-09', front: 'Where product operations reports', back: 'Cagan: same level as product management and design. Product-Led Alliance 2025: almost half report to the Chief Product Officer.' },
    { id: 'POG1C-10', front: 'Product operations size', back: 'No sourced headcount or ratio. Pendo: often started at 5 to 10 PMs or after Series B, with no data.' }
  ]
};
