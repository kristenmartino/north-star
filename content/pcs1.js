// The Chief Product Officer and the C-suite (pcs1), Chief Product Officer lane. Phase 2, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: board communication is Blast Radius's module (linked once); the go-to-market motion and revenue org design
// are Run Rate's (gm1, og1); metric formulas are Dry Run's.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'pcs1', lane: 'chief-product-officer', title: 'The Chief Product Officer and the C-suite', prefix: 'pcs1', qPrefix: 'PCS1', cPrefix: 'PCS1C' },
  sources: {
    pcs1a: ['ProductPlan, The role of the Chief Product Officer (no date shown)', 'https://www.productplan.com/learn/role-chief-product-officer', 'Read'],
    pcs1b: ['Wikipedia, Chief product officer (accessed Nov 29, 2026)', 'https://en.wikipedia.org/wiki/Head_of_product', 'Read'],
    pcs1c: ['Pave, M. Schulman, Who should the head of product report to? (Oct 24, 2024; updated Aug 14, 2026)', 'https://pave.com/blog-posts/who-should-head-of-product-report-to', 'Read'],
    pcs1d: ['Pendo, J. Sorofman, Product management reporting lines (Mar 7, 2018)', 'https://www.pendo.io/pendo-blog/product-management-reporting-lines/', 'Read'],
    pcs1e: ['Aha!, B. de Haaff, The Chief Product Officer vs. the Chief Technology Officer (May 14, 2018)', 'https://www.aha.io/blog/the-chief-product-officer-vs-the-chief-technology-officer', 'Read'],
    pcs1f: ['Egon Zehnder, Does your company need a Chief Product and Technology Officer? (Apr 2024)', 'https://www.egonzehnder.com/functions/technology-officers/chief-product-officers/insights/does-your-company-need-a-chief-product-and-technology-officer', 'Read'],
    pcs1g: ['Mind the Product, L. Pratt, The evolution and future of the CPTO (Aug 10, 2026)', 'https://www.mindtheproduct.com/the-rise-and-the-future-of-the-cpto-role/', 'Read'],
    pcs1h: ['McKinsey, McKinsey on Building Products podcast, Varun Parmar on how chief product officers are shaping the future of sales (Nov 6, 2024)', 'https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/varun-parmar-on-how-cpos-are-shaping-the-future-of-sales', 'Read'],
    pcs1i: ['TechCrunch, A. Heim, Where should sales sit in product-led companies? (Jan 28, 2023)', 'https://techcrunch.com/2023/01/28/where-should-sales-sit-in-product-led-companies', 'Read'],
    pcs1j: ['Pragmatic Institute, J. Mecke and J. Gatrell, The strategic product manager and the CFO (no date shown)', 'https://www.pragmaticinstitute.com/resources/articles/product/the-strategic-product-manager-and-the-cfo/', 'Read'],
    pcs1k: ['Notes from Ellis, The strategic partnership between product leaders and finance (Nov 12, 2024)', 'https://world.hey.com/egivens/the-strategic-partnership-between-product-leaders-and-finance-daaa265e', 'Read'],
    pcs1l: ['Insight Partners, S. Perry, 5 ways scaleup product leaders can wow their board of directors (Oct 25, 2018; modified Jan 4, 2024)', 'https://www.insightpartners.com/?p=7500', 'Read'],
    pcs1m: ['Gainsight, N. Mehta, Product metrics your board members care about (Oct 17, 2019)', 'https://www.gainsight.com/?p=27483', 'Read']
  },
  lessons: [
    { id: 'pcs1-1', title: 'What the Chief Product Officer owns and whom the role reports to', status: D, levels: [VP, C], sources: ['pcs1a', 'pcs1b', 'pcs1c', 'pcs1d'], links: [], body: [
      'ProductPlan lists the Chief Product Officer\'s areas as product strategy and vision, hiring product directors and managers, the budget and the profit and loss for the product portfolio, market insight, customer advocacy, and communicating the strategy and roadmap, including to the board. Its direct reports for the role are directors of product management, UX and product analytics, with product operations appearing more often. (Read, ProductPlan) Wikipedia calls the role the counterpart to the CTO for the business\'s product, most common in technology companies and in firms where technology is central to serving customers, such as banks. (Read, Wikipedia)',
      'Pave looked at the senior-most product leader in its data on 2,411 companies. About 90% report to the CEO at seed stage and about 75% at companies that have raised $500 million or more; reporting through engineering grows with maturity and stays the minority path. (Read, Pave, 2024, updated 2026) These figures are one compensation vendor\'s customer data, a single source. (Inferred)',
      'Pave describes the trade. A product head under the CEO stays closer to vision and go-to-market; one under engineering tends to build a more rigorous product but can be slower to hear commercial signals. Pave says the choice depends on where the biggest execution risk sits and on the CEO\'s strengths. Pendo\'s Jake Sorofman argued in 2018 for a product organization led by a Chief Product Officer who reports to the CEO. (Read, Pave, 2024; Read, Pendo, 2018)',
      'The title alone says little. A Chief Product Officer who owns the product P&L, design and analytics holds a different job from one who owns roadmaps while design and the budget sit elsewhere, so ask what the role owns and whom it reports to before judging its scope. (Inferred)'
    ] },
    { id: 'pcs1-2', title: 'The Chief Technology Officer and the combined product and technology role', status: D, levels: [VP, C], sources: ['pcs1e', 'pcs1f', 'pcs1g'], links: [], body: [
      'Aha!\'s Brian de Haaff splits the two roles: the Chief Product Officer owns the why, what and when, and the CTO owns the how. The Chief Product Officer tracks product experience measures such as growth, engagement and retention; the CTO tracks performance and development health such as defects and cycle time. He argues that clear boundaries cut overlap between the two teams. (Read, Aha!, 2018)',
      'Egon Zehnder says one chief product and technology officer fits a highly technical product, weak collaboration between product and engineering, a private-equity owner who wants one accountable leader, and a CEO without a product or engineering background. Separate roles fit a less technical product, strong existing teams that a merger could disrupt, or needs deep enough to want a specialist on each side. The combined role risks burnout, a hard search and neglect of one side; separate roles risk misalignment and slower decisions. (Read, Egon Zehnder, 2024)',
      'Mind the Product relays Live Data Technologies figures: combined product and technology titles were about 4.7% of new appointments in 2018 and about 7.5% by 2025, never above 8% in any year (single source). (Relayed, Mind the Product, 2026) The article also notes that engineering teams are usually much larger than product teams, which makes a combined role hard to lead from the product side. (Read, Mind the Product, 2026)',
      'Mind the Product names keeping decisions from escalating to the CEO as one reason companies combine the roles. (Read, Mind the Product, 2026) Where the roles stay separate, a working test of the partnership is whether the Chief Product Officer and the CTO can settle a trade between new features and technical debt without taking it to the CEO. (Inferred)'
    ] },
    { id: 'pcs1-3', title: 'Working with the Chief Revenue Officer and the CFO', status: D, levels: [VP, C], sources: ['pcs1a', 'pcs1h', 'pcs1i', 'pcs1j', 'pcs1k'], links: ['rr-gm1', 'rr-og1'], body: [
      'ProductPlan says the Chief Product Officer partners with the Chief Revenue Officer to measure how product drives revenue, and with the CFO to fund headcount, tools and research. (Read, ProductPlan) In a 2024 McKinsey podcast, Adobe\'s Varun Parmar describes product-led growth as product, marketing and sales sharing accountability, with product running the funnel from acquisition to expansion and all three aligned on one north star metric. (Read, McKinsey, 2024)',
      'Where sales sits in a product-led company is unsettled. TechCrunch\'s Anna Heim reports models from sales under an expansion product team, which her sources called rare, to a head of growth reporting to the Chief Revenue Officer, which Hila Qu says reduces conflict. Channel conflict appears when reps see self-serve growth cutting into their commissions; quota relief or a reorganization can ease it. (Read, TechCrunch, 2023) The go-to-market motion sets how closely product and revenue have to work, which is why Run Rate\'s motion and org design decks are linked here. (Inferred)',
      'Pragmatic Institute\'s John Mecke and Jon Gatrell say a strategic CFO wants the drivers behind changes in bookings, deal size, retention and margin, and wants product numbers that reconcile to finance\'s figures, since those are the numbers the board uses. (Read, Pragmatic Institute) A practitioner blog, Notes from Ellis, recommends bringing finance in at planning, setting shared goals such as customer lifetime value paired with cost, and funding in phases tied to outcomes. (Read, Notes from Ellis, 2024; one practitioner\'s view)',
      'pom1-6 covers how stable team funding and a quarterly value review fit the annual budget. With the CFO, the Chief Product Officer starts from finance\'s numbers and explains product changes in them; with the Chief Revenue Officer, the two agree which product measures feed the revenue forecast. (Inferred)'
    ] },
    { id: 'pcs1-4', title: 'Product\'s part in the board update', status: D, levels: [VP, C], sources: ['pcs1l', 'pcs1m', 'pcs1a'], links: ['br-bd-3'], body: [
      'Insight Partners\' Shelley Perry notes that the product section often comes last, when attention is lowest, and that most board members come from finance, sales or marketing. Her advice: repeat the CEO\'s priorities in the product section, show product\'s financial effect such as cost of goods sold and lifetime value by segment, chart trends against goals, say why each roadmap investment is made and what it should return, and show how technology resources split between new work and maintenance. (Read, Insight Partners, 2018)',
      'Gainsight\'s Nick Mehta names active customers and users, retention cohorts, dashboards for company initiatives and feature-level retention as the product metrics boards want, and says quantified metrics let board members give useful feedback. (Read, Gainsight, 2019) pmb1 covers how to choose those measures. (Inferred)',
      'How to build the quarterly board update is Blast Radius\'s module, linked below. Inside that update the product section has one job: show the board, in its own terms, that product investment follows company strategy and is paying back. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'PCS1-01', lesson: 'pcs1-1', level: 'Remember', stem: 'In Pave\'s data, roughly what share of seed-stage senior product leaders report to the CEO?',
      options: ['About 25%', 'About 50%', 'About 90%', 'About 10%'], answer: 2,
      why: 'Pave found about 90% at seed stage, falling to about 75% at companies with $500 million or more raised.',
      whyNot: { 0: 'Far below what Pave found at any stage.', 1: 'Below even the late-stage figure of about 75%.', 3: 'Reporting through engineering is the minority path, but not this small a share for the CEO.' } },
    { id: 'PCS1-02', lesson: 'pcs1-1', level: 'Apply', stem: 'A Chief Product Officer candidate learns that design and the product P&L sit outside the role. What should the candidate clarify first?',
      options: ['What the role owns, its budget, and whom it reports to', 'Which roadmap tool the company uses for planning each quarter', 'How many product managers were promoted in the last year', 'Whether the title can be changed to Senior VP of Product later'], answer: 0,
      why: 'Scope and reporting line decide what the job is; the title alone says little.',
      whyNot: { 1: 'Tooling does not change the role\'s scope.', 2: 'Promotion history matters later, after scope is known.', 3: 'A title change does not change what the role owns.' } },
    { id: 'PCS1-03', lesson: 'pcs1-1', level: 'Analyze', stem: 'A late-stage company moves its head of product under the CTO. Which risk does Pave describe?',
      options: ['The product may become less technically rigorous over time', 'Slower response to commercial signals from the market', 'The CEO will lose any say over the company\'s direction', 'Engineering will stop estimating work for product teams'], answer: 1,
      why: 'Pave says a product head under engineering can be less customer-facing and slower to hear commercial signals.',
      whyNot: { 0: 'Pave says this line tends to make the product more rigorous.', 2: 'The CEO still runs the company.', 3: 'Pave raises no such effect.' } },
    { id: 'PCS1-04', lesson: 'pcs1-2', level: 'Understand', stem: 'How does Aha!\'s Brian de Haaff split the product and technology chiefs\' roles?',
      options: ['Product owns the how; technology owns the why and what', 'Product owns the budget; technology owns the roadmap', 'Product owns why, what and when; technology owns how', 'Product owns customers; technology owns all the metrics'], answer: 2,
      why: 'De Haaff gives the Chief Product Officer the why, what and when, and the CTO the how.',
      whyNot: { 0: 'This reverses his split.', 1: 'He puts the roadmap with the product team.', 3: 'He gives each role its own metrics.' } },
    { id: 'PCS1-05', lesson: 'pcs1-2', level: 'Apply', stem: 'A private-equity owner wants one accountable leader for a highly technical product. What does Egon Zehnder suggest?',
      options: ['Keep two separate leaders so each side gets specialist depth', 'Have the CFO run both product and engineering for a year', 'Have product report to sales so that revenue drives the roadmap', 'A combined chief product and technology officer role'], answer: 3,
      why: 'Egon Zehnder names technical products and owners who want one accountable leader as cases for a combined role.',
      whyNot: { 0: 'Separate roles fit when specialist depth is the main need, which is not this case.', 1: 'Egon Zehnder raises no such option.', 2: 'This does not give one leader over product and technology.' } },
    { id: 'PCS1-06', lesson: 'pcs1-2', level: 'Evaluate', stem: 'A board asks whether to merge product and technology under one executive at a firm with strong, separate teams. What is the best answer?',
      options: ['Combine now, since combined roles are the norm at most firms', 'Probably keep them separate to avoid disrupting strong teams', 'Combine, since a combined role carries no risk of burnout', 'Combine, since the search for such a leader is quick and cheap'], answer: 1,
      why: 'Egon Zehnder lists strong existing teams as a reason to keep the roles separate.',
      whyNot: { 0: 'Live Data figures put combined titles near 7.5% of new appointments in 2025.', 2: 'Burnout is a named risk of the combined role.', 3: 'Egon Zehnder says such candidates are hard and costly to find.' } },
    { id: 'PCS1-07', lesson: 'pcs1-3', level: 'Apply', stem: 'Self-serve sign-ups are growing and sales reps say it cuts their commissions. What does TechCrunch\'s reporting point to?',
      options: ['Shut down self-serve so all deals go through the sales team', 'Move every sales rep under the Chief Product Officer at once', 'Quota relief or a reorganization to ease channel conflict', 'Ignore it, since product-led companies have no sales teams'], answer: 2,
      why: 'Heim reports quota relief or reorganization as ways to reduce this channel conflict.',
      whyNot: { 0: 'Closing self-serve throws away the product-led motion.', 1: 'Her sources called sales under product rare and extreme.', 3: 'Product-led companies still run sales teams.' } },
    { id: 'PCS1-08', lesson: 'pcs1-3', level: 'Apply', stem: 'The CFO asks why product\'s revenue figures differ from finance\'s. What does Pragmatic Institute advise?',
      options: ['Start from finance\'s numbers and reconcile before presenting', 'Present product\'s own figures, since product knows customers best', 'Drop revenue from product reviews and show only usage data', 'Ask the board to choose which set of numbers it prefers'], answer: 0,
      why: 'Finance\'s figures are what the board uses, so product reconciles to them first.',
      whyNot: { 1: 'Two sets of numbers undercut product with the CFO.', 2: 'The CFO wants the revenue drivers explained.', 3: 'This pushes a reconciliation job onto the board.' } },
    { id: 'PCS1-09', lesson: 'pcs1-4', level: 'Apply', stem: 'The product section comes last in the board deck and gets little attention. Which change does Perry recommend?',
      options: ['Add more feature detail so the board sees how much shipped', 'Tie product work to the CEO\'s priorities and financial effect', 'Ask to move product first and skip the financial measures', 'Show a Gantt roadmap of every release for the coming year'], answer: 1,
      why: 'Perry repeats the CEO\'s priorities in the product section and shows product\'s financial effect.',
      whyNot: { 0: 'More detail does not answer the board\'s so-what question.', 2: 'She adds financial measures to the section.', 3: 'She calls Gantt-style roadmaps a common mistake.' } },
    { id: 'PCS1-10', lesson: 'pcs1-4', level: 'Analyze', stem: 'Which product metric does Gainsight\'s Mehta say helps a board judge R&D\'s effect on retention?',
      options: ['Total story points delivered by all teams in the quarter', 'Number of features released since the last board meeting', 'Lines of code written across engineering in the quarter', 'Retention for accounts that used the new features'], answer: 3,
      why: 'Mehta compares retention for accounts that engaged with new features to discuss R&D impact.',
      whyNot: { 0: 'Story points measure output.', 1: 'A feature count says nothing about retention.', 2: 'Lines of code measure activity.' } }
  ],
  cards: [
    { id: 'PCS1C-01', front: 'What the Chief Product Officer owns (ProductPlan)', back: 'Strategy and vision, hiring product leaders, product budget and P&L, market insight, customer advocacy, roadmap communication including to the board.' },
    { id: 'PCS1C-02', front: 'Whom the senior product leader reports to (Pave, 2,411 companies)', back: 'CEO: about 90% at seed, about 75% at $500M+ raised. Single source.' },
    { id: 'PCS1C-03', front: 'Under the CEO or under engineering (Pave)', back: 'CEO: closer to vision and go-to-market. Engineering: more rigorous product, slower to hear commercial signals.' },
    { id: 'PCS1C-04', front: 'Chief Product Officer and CTO (de Haaff)', back: 'Product owns why, what and when; technology owns how.' },
    { id: 'PCS1C-05', front: 'When to combine product and technology (Egon Zehnder)', back: 'Highly technical product, weak collaboration, a private-equity owner wanting one leader, a CEO without a product or engineering background.' },
    { id: 'PCS1C-06', front: 'Share of combined product and technology titles', back: 'About 4.7% of new appointments in 2018, about 7.5% by 2025 (Live Data Technologies via Mind the Product; single source).' },
    { id: 'PCS1C-07', front: 'What the CFO wants from product (Pragmatic Institute)', back: 'Drivers of changes in bookings, deal size, retention and margin, reconciled to finance\'s numbers.' },
    { id: 'PCS1C-08', front: 'Product in the board update (Perry, Mehta)', back: 'CEO\'s priorities, financial effect, trends against goals, why each investment; active users, cohorts, feature-level retention.' }
  ]
};
