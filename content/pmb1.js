// Product metrics at board level (pmb1), Chief Product Officer lane. Phase 2, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundary: every metric formula lives in Dry Run (Decision 22). This deck says what each metric measures and links the card.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'pmb1', lane: 'chief-product-officer', title: 'Product metrics at board level', prefix: 'pmb1', qPrefix: 'PMB1', cPrefix: 'PMB1C' },
  sources: {
    pmb1a: ['Amplitude, J. Sholtz, What makes a good vs bad North Star Metric (Aug 15, 2024; page shows Jul 15, 2026)', 'https://www.amplitude.com/blog/good-bad-north-star-metric', 'Read'],
    pmb1b: ['Future (a16z), L. Rachitsky, Choosing your North Star Metric (Jun 15, 2021)', 'https://future.com/north-star-metrics/', 'Read'],
    pmb1c: ['B. Balfour, Don\'t let your North Star Metric deceive you (Jan 11, 2018)', 'https://brianbalfour.com/essays/north-star-metric-growth', 'Read'],
    pmb1d: ['Amplitude, A. Xu Leung, Leading vs. lagging indicators (Jul 24, 2024; page shows Jul 28, 2025)', 'https://amplitude.com/en-us/blog/leading-lagging-indicators', 'Read'],
    pmb1e: ['Amplitude, product metric pitfalls, excerpt from C. Stukan, The Insights Driven Product Manager (no date shown)', 'https://amplitude.com/en-us/blog/product-metric-pitfalls.md', 'Read'],
    pmb1f: ['Reforge, B. Balfour, Retention, engagement and growth: the silent killer (Nov 28, 2017)', 'https://www.reforge.com/blog/retention-engagement-growth-silent-killer', 'Read'],
    pmb1g: ['McKinsey, A. Pulido, B. Erdogan and J. Berliner, The net revenue retention advantage: driving success in B2B tech (Nov 19, 2025)', 'https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/the-net-revenue-retention-advantage-driving-success-in-b2b-tech', 'Read'],
    pmb1h: ['CRV, What is net revenue retention (NRR)? Formula and benchmarks (Mar 1, 2026)', 'https://crv.com/content/net-revenue-retention', 'Read'],
    pmb1i: ['Lenny\'s Newsletter, L. Rachitsky and Y. Timen, What is a good activation rate (Oct 25, 2022)', 'https://www.lennysnewsletter.com/p/what-is-a-good-activation-rate', 'Read'],
    pmb1j: ['PostHog newsletter, I. Vanagas, WTF is activation and why should engineers care? (Feb 6, 2025)', 'https://posthog.com/newsletter/wtf-is-activation', 'Read'],
    pmb1k: ['LogRocket blog, B. Krawczyk, Goodhart\'s law and product metrics (Oct 21, 2026)', 'https://blog.logrocket.com/product-management/goodharts-law-product-metrics/', 'Read'],
    pmb1l: ['Gainsight, N. Mehta, Product metrics your board members care about (Oct 17, 2019)', 'https://www.gainsight.com/?p=27483', 'Read']
  },
  lessons: [
    { id: 'pmb1-1', title: 'Choosing a north star metric and its input metrics', status: D, levels: [VP, C], sources: ['pmb1a', 'pmb1b', 'pmb1c'], links: [], body: [
      'Amplitude\'s Julia Sholtz lists what a good north star metric does: it reflects the value customers get, the team can influence and measure it, it leads revenue and reflects the company\'s strategy, and it moves as a result of the team\'s inputs, so nobody can move it directly. Her list of poor choices includes ARR and MRR, daily active users, downloads, page views, registered users and story points delivered. (Read, Amplitude, 2024)',
      'Lenny Rachitsky surveyed people at more than 40 growth-stage companies for a16z\'s Future in 2021. About half used a revenue measure as their north star, about 35% customer growth, and about 30% each consumption and engagement; a company could fall in more than one group. His opening question is which metric, if it rose today, would most speed up the business\'s flywheel. Most companies used one primary metric broken into input metrics that teams can act on, and about a quarter had recently changed theirs or were about to. (Read, Future, 2021) The shares come from one survey of about 40 companies. (Inferred)',
      'Rachitsky warns against revenue as the only north star: it is spiky, hard to act on and can push pricing decisions too early. He also suggests counting active paid users, since inactive ones will likely churn. Brian Balfour of Reforge goes further: one output metric lags, covers one dimension and hides trade-offs. He recommends a small set of outputs across retention, engagement and monetization, inputs that teams can move, and counter metrics that catch damage elsewhere. (Read, Future, 2021; Read, Brian Balfour, 2018)',
      'For a Chief Product Officer, picking the north star is a strategy choice: it names the customer value the company is betting on. The inputs become team outcomes (pom1-4), and the executive team reviews the counter metrics so that no team reaches its input by hurting another. (Inferred)'
    ] },
    { id: 'pmb1-2', title: 'Activation, retention and expansion as the board sees them', status: D, levels: [VP, C], sources: ['pmb1i', 'pmb1j', 'pmb1f', 'pmb1g', 'pmb1h', 'pmb1l'], links: ['dr-en-01', 'dr-lc-05', 'dr-lc-06'], body: [
      'Rachitsky and Yuriy Timen define the activation milestone as the earliest point in onboarding that shows the product\'s value and predicts long-term retention. Their survey of more than 500 respondents put the average activation rate at 34% and the median at 25%, with SaaS averaging 36% (single source, 2022). (Read, Lenny\'s Newsletter, 2022) PostHog\'s Ian Vanagas warns that activation benchmarks transfer poorly because each product defines its milestone differently; he picks the milestone whose users retain better than average. (Read, PostHog, 2025) The activation formula is on Dry Run\'s card, linked below. (Inferred)',
      'In a Reforge essay, Balfour models a company that acquires half as many users a month as a rival but keeps 85% of them a month against the rival\'s 65%; it passes the rival in monthly active users after about a year. He calls retention breadth (who is still active) and engagement depth (how active they are), and reads a retention curve that flattens as a sign of product-market fit. (Read, Reforge, 2017)',
      'McKinsey describes net revenue retention as revenue kept and grown from existing customers. In its 2025 analysis, companies in the top quartile on valuation multiples averaged 113% net revenue retention and the bottom quartile 98% (single source). CRV, a venture firm, says investors use the measure to screen companies and warns that a high net figure can sit on top of heavy churn, so gross revenue retention is read beside it; its example pairs 120% net with 75% gross. (Read, McKinsey, 2025; Read, CRV, 2026) Both formulas are on Dry Run\'s cards. (Inferred)',
      'Gainsight\'s Nick Mehta wrote in 2019 that boards were starting to treat product as a leading indicator of customer health, and named active customers and users, retention cohorts, initiative dashboards and feature-level retention as the product metrics boards want. (Read, Gainsight, 2019) For the board, the Chief Product Officer ties the three together: activation shows new customers find value, retention shows they keep finding it, and expansion shows they pay more for it. (Inferred)'
    ] },
    { id: 'pmb1-3', title: 'Leading and lagging measures', status: D, levels: [VP, C], sources: ['pmb1d', 'pmb1e', 'pmb1c'], links: ['dr-ux-02'], body: [
      'Amplitude\'s Audrey Xu Leung defines leading indicators as measures that predict future performance and lagging indicators as measures of past outcomes, usually revenue. Her SaaS lagging examples are recurring revenue, revenue per user, and net and gross revenue retention; her leading examples include activation and a north star metric. (Read, Amplitude, 2024)',
      'She advises picking leading measures that sit upstream of revenue and track it closely, watching them continuously, and reviewing lagging ones monthly, quarterly or yearly. When the two stop moving together, investigate and consider replacing the leading measure. She warns that strong engagement does not guarantee revenue. (Read, Amplitude, 2024)',
      'In an excerpt Amplitude published from The Insights Driven Product Manager, Corinna Stukan describes a team that learned of a conversion shortfall two months in because it tracked only lagging measures; the fix was to watch activation alongside conversion. (Read, Amplitude excerpt) Balfour makes the same point at company scale: problems build unseen in the inputs until they show in results. (Read, Brian Balfour, 2018)',
      'In a board update, lagging measures report the quarter and leading measures explain the next one. A product leader with only lagging numbers can say what happened; with the leading measures and their link to revenue, the leader can also say what is coming and what the teams are doing about it. (Inferred)'
    ] },
    { id: 'pmb1-4', title: 'Metrics that mislead', status: D, levels: [VP, C], sources: ['pmb1e', 'pmb1a', 'pmb1f', 'pmb1k', 'pmb1h'], links: ['dr-en-05', 'dr-lc-02'], body: [
      'Stukan\'s example of a vanity metric is a cumulative sign-up chart that only ever rose while 4% of sign-ups converted. Her fix is to compare periods and use ratios, such as the share of sign-ups who activate. Sholtz puts downloads, page views, registered users and time on page on her list of poor north star choices. (Read, Amplitude excerpt; Read, Amplitude, 2024)',
      'Balfour warns that measuring a daily-habit product monthly makes retention look healthier than it is, and that combining two actions into one metric hides trades between them, which he calls false rigor. (Read, Reforge, 2017)',
      'Bart Krawczyk, on LogRocket, sums up Goodhart\'s law: once a measure becomes a target, it stops being a good measure. His examples include headline revenue growing while renewals hid falling new subscriptions, and stricter metering lifting conversion while engagement decayed over the next six months. His guards: pair each target with a counter metric, break headline numbers into their streams, and give each target an end date. (Read, LogRocket, 2026)',
      'Net revenue retention can mislead too. CRV\'s example of 120% net with 75% gross retention describes a company losing a quarter of its base revenue each year and covering it with expansion. (Read, CRV, 2026) A board shown only the net figure misses the churn; showing gross beside net closes that gap. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'PMB1-01', lesson: 'pmb1-1', level: 'Understand', stem: 'Which feature does Amplitude\'s Sholtz list for a good north star metric?',
      options: ['It is revenue, since revenue is what the board measures', 'It moves as a result of team inputs and leads revenue', 'It is the count of all registered users to date', 'It is set by the board and changed every quarter'], answer: 1,
      why: 'Sholtz wants a metric that reflects customer value, leads revenue and moves through the team\'s inputs.',
      whyNot: { 0: 'She lists ARR and MRR as poor choices because revenue lags.', 2: 'Registered users is on her list of poor choices.', 3: 'Her criteria say nothing of the board setting it each quarter.' } },
    { id: 'PMB1-02', lesson: 'pmb1-1', level: 'Apply', stem: 'A SaaS company proposes total ARR as its north star. Which concern does Rachitsky raise?',
      options: ['Revenue is spiky, hard to act on and can push pricing too early', 'Revenue cannot be measured accurately until the year has closed', 'Revenue is a leading measure, so it moves too fast to track', 'Revenue is private, so the board should not see it in the deck'], answer: 0,
      why: 'Rachitsky warns that revenue alone is spiky, hard to act on and can drive early pricing decisions.',
      whyNot: { 1: 'Revenue is measured every month; timing is not his concern.', 2: 'Revenue is a lagging measure.', 3: 'Boards see revenue in every deck.' } },
    { id: 'PMB1-03', lesson: 'pmb1-1', level: 'Analyze', stem: 'More ads in the feed raised ad revenue while retention fell, and the dashboard showed only revenue. What was missing?',
      options: ['A larger ad inventory target for the feed team next quarter', 'A single combined metric that blends revenue and engagement', 'Counter metrics that catch losses elsewhere when one rises', 'An annual review of the north star by an outside consultant'], answer: 2,
      why: 'Balfour uses this example: counter metrics expose the trade-off a single output hides.',
      whyNot: { 0: 'A bigger target pushes the same trade further.', 1: 'Balfour says blended metrics hide trades: false rigor.', 3: 'A yearly review is too slow to catch the trade.' } },
    { id: 'PMB1-04', lesson: 'pmb1-2', level: 'Understand', stem: 'How do Rachitsky and Timen define the activation milestone?',
      options: ['The first sign-up form a new visitor completes on the site', 'The earliest onboarding step that shows value and predicts retention', 'The first invoice a new customer pays after a free trial ends', 'The point where a user has logged in on 30 separate days'], answer: 1,
      why: 'Their milestone is the earliest onboarding point that shows the product\'s value and predicts long-term retention.',
      whyNot: { 0: 'Sign-up is the starting count, before the milestone.', 2: 'A first payment is a later milestone that some models use.', 3: 'Thirty logins describes engagement well after onboarding.' } },
    { id: 'PMB1-05', lesson: 'pmb1-2', level: 'Apply', stem: 'A CEO wants to tell the board that activation trails the 34% survey average. What should the Chief Product Officer point out?',
      options: ['The average is one survey, and milestones differ by product', 'The survey average is a legal standard all SaaS firms must meet', 'Activation is a lagging measure, so the board need not see it', 'Activation only matters for consumer apps and not for B2B SaaS'], answer: 0,
      why: 'One survey, and PostHog warns benchmarks transfer poorly because each product defines its own milestone.',
      whyNot: { 1: 'A survey average is no standard of any kind.', 2: 'Leung lists activation as a leading measure.', 3: 'The survey covered B2B SaaS as well.' } },
    { id: 'PMB1-06', lesson: 'pmb1-2', level: 'Evaluate', stem: 'Net revenue retention is 120% and gross revenue retention is 75%. What is the fairest read for the board?',
      options: ['Retention is excellent, since net retention is well above 100%', 'A quarter of base revenue is lost yearly, covered by expansion', 'The two figures conflict, so one of them must be miscalculated', 'Gross retention is irrelevant once net retention passes 110%'], answer: 1,
      why: 'CRV uses this case: heavy churn hidden by expansion from the customers who stay.',
      whyNot: { 0: 'The net figure hides the churn.', 2: 'Net counts expansion and gross does not, so the gap is expected.', 3: 'Gross is the figure that shows the churn.' } },
    { id: 'PMB1-07', lesson: 'pmb1-3', level: 'Apply', stem: 'A team sees revenue monthly but needs to know sooner whether a launch is working. What does Leung advise?',
      options: ['Wait for the quarterly revenue report, since it is the reliable measure', 'Replace revenue with page views, which update in real time', 'Add more lagging measures such as revenue per user and gross retention', 'Watch leading measures upstream of revenue, such as activation'], answer: 3,
      why: 'Leung picks leading measures upstream of revenue and watches them continuously.',
      whyNot: { 0: 'Lagging measures show results too late to change course.', 1: 'Page views are a vanity measure with no tie to revenue.', 2: 'More lagging measures are still late.' } },
    { id: 'PMB1-08', lesson: 'pmb1-3', level: 'Analyze', stem: 'Activation rose for three quarters but revenue did not follow. What does Leung suggest?',
      options: ['Investigate, and replace the leading measure if the link has broken', 'Keep the measure, since leading indicators always predict revenue', 'Drop all leading measures and report only revenue to the board', 'Raise the activation target until revenue starts to move'], answer: 0,
      why: 'When leading and lagging stop moving together, Leung says to investigate and consider a new leading measure.',
      whyNot: { 1: 'She warns leading measures do not guarantee revenue.', 2: 'Lagging measures alone arrive too late.', 3: 'A higher target on a broken link moves nothing.' } },
    { id: 'PMB1-09', lesson: 'pmb1-4', level: 'Apply', stem: 'A board slide shows cumulative sign-ups climbing every month. What would Stukan add to it?',
      options: ['A larger font so the growth line is easier to read in the room', 'A forecast that extends the cumulative line through next year', 'More cumulative charts covering downloads and page views', 'Period comparisons and ratios such as the share who activate'], answer: 3,
      why: 'A cumulative line can only rise; period comparisons and ratios show whether sign-ups turn into users.',
      whyNot: { 0: 'Formatting does not fix a vanity metric.', 1: 'Extending the line keeps the same flaw.', 2: 'Downloads and page views are vanity metrics too.' } },
    { id: 'PMB1-10', lesson: 'pmb1-4', level: 'Evaluate', stem: 'Store-visit targets are being hit with cheap incentives that bring low-value traffic. Which guard fits?',
      options: ['Raise the store-visit target so the team has to stretch further', 'Stop measuring store visits, since any target will be gamed', 'Pair the target with a counter metric such as basket size', 'Report the target only once a year to reduce pressure on it'], answer: 2,
      why: 'Krawczyk\'s loyalty app paired store visits with basket size to catch the cheap way of hitting the target.',
      whyNot: { 0: 'A higher target invites more of the same gaming.', 1: 'He keeps metrics and guards them.', 3: 'Less frequent reporting hides the problem longer.' } }
  ],
  cards: [
    { id: 'PMB1C-01', front: 'A good north star metric (Amplitude, Sholtz)', back: 'Reflects customer value, the team can influence and measure it, leads revenue, moves through the team\'s inputs.' },
    { id: 'PMB1C-02', front: 'North star categories (Rachitsky survey, 2021)', back: 'Revenue about 50%, customer growth about 35%, consumption and engagement about 30% each. One survey of 40+ companies.' },
    { id: 'PMB1C-03', front: 'Why revenue alone is a weak north star', back: 'Spiky, hard to act on, pushes pricing too early (Rachitsky); lags and hides trade-offs (Balfour).' },
    { id: 'PMB1C-04', front: 'Balfour\'s metric set', back: 'Outputs across retention, engagement and monetization; inputs teams can move; counter metrics that catch damage.' },
    { id: 'PMB1C-05', front: 'Activation milestone (Rachitsky and Timen)', back: 'Earliest onboarding point that shows value and predicts retention. Survey average 34%, median 25% (single source, 2022). Formula: Dry Run.' },
    { id: 'PMB1C-06', front: 'Net and gross retention on a board slide', back: 'Show both: a high net figure can hide heavy churn covered by expansion (CRV). Formulas: Dry Run.' },
    { id: 'PMB1C-07', front: 'Leading and lagging measures (Leung)', back: 'Leading predict, lagging report. Replace a leading measure that stops tracking revenue.' },
    { id: 'PMB1C-08', front: 'Guards against Goodhart\'s law (Krawczyk)', back: 'A counter metric for each target, headline numbers broken into streams, an end date for each target.' }
  ]
};
