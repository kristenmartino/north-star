// Portfolio and investment (ppi1), Chief Product Officer lane. Phase 2, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Builds on pom1-6 (funding persistent teams inside the annual budget) and the portfolio sim NSN-1.
// Boundaries: build-or-buy frameworks and budgeting are Going Concern's; this deck holds the product portfolio view.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'ppi1', lane: 'chief-product-officer', title: 'Portfolio and investment', prefix: 'ppi1', qPrefix: 'PPI1', cPrefix: 'PPI1C' },
  sources: {
    ppi1a: ['McKinsey, Enduring ideas: the three horizons of growth (Dec 1, 2009)', 'https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/enduring-ideas-the-three-horizons-of-growth', 'Read'],
    ppi1b: ['The Globe and Mail, H. Schachter, How to manage the three types of innovation (undated; relays B. Nagji and G. Tuff)', 'https://www.theglobeandmail.com/amp/report-on-business/careers/management/how-to-manage-the-three-types-of-innovation/article4104762/', 'Read'],
    ppi1c: ['Umbrex, 70-20-10 innovation allocation model (modified Oct 7, 2026)', 'https://umbrex.com/resources/frameworks/innovation-frameworks/70-20-10-innovation-allocation-model/', 'Read'],
    ppi1d: ['McKinsey, Y. Atsmon, How nimble resource allocation can double your company\'s value (Aug 30, 2016)', 'https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/how-nimble-resource-allocation-can-double-your-companys-value', 'Read'],
    ppi1e: ['Stage-Gate International, R. G. Cooper, The Stage-Gate model: an overview (Dec 15, 2025)', 'https://stage-gate.com/blog/the-stage-gate-model-an-overview', 'Read'],
    ppi1f: ['McKinsey, Author Talks: what poker pro Annie Duke can teach you about quitting on time (Nov 4, 2022)', 'https://www.mckinsey.com/featured-insights/mckinsey-on-books/author-talks-what-poker-pro-annie-duke-can-teach-you-about-quitting-on-time', 'Read'],
    ppi1g: ['INSEAD Knowledge, N. Roberts, Corporate growing pains: build, borrow or buy? (Nov 8, 2012)', 'https://knowledge.insead.edu/strategy/corporate-growing-pains-build-borrow-or-buy', 'Read'],
    ppi1h: ['Rework, Build, borrow, or buy: how to choose a growth path (updated Jun 5, 2026)', 'https://resources.rework.com/libraries/strategic-management/build-borrow-or-buy', 'Read'],
    ppi1i: ['Harvard Business Review, B. Nagji and G. Tuff, Managing your innovation portfolio (May 2012)', 'https://hbr.org/2012/05/managing-your-innovation-portfolio', 'Read']
  },
  lessons: [
    { id: 'ppi1-1', title: 'Horizons and the investment mix', status: D, levels: [VP, C], sources: ['ppi1a', 'ppi1i', 'ppi1c'], links: [], body: [
      'McKinsey\'s three horizons: horizon one is the core business that earns most of the profit and cash, horizon two is emerging businesses that may need heavy investment before they pay, and horizon three is early ideas such as research, pilots and small stakes. The framework comes from the 1999 book The Alchemy of Growth. (Read, McKinsey, 2009)',
      'The page stresses that all three horizons are managed at the same time. The time axis shows ventures moving from horizon three to two to one. It warns that urgent concerns in the core can crowd out the work that matters for the future. (Read, McKinsey, 2009)',
      'Bansi Nagji and Geoff Tuff of Monitor Group sort initiatives into core, adjacent and transformational. They report that outperforming firms put about 70% of their innovation resources into core offerings, about 20% into adjacent efforts and 10% into transformational initiatives, and that returns run the other way, with about 70% coming from the transformational work. (Read, HBR, 2012) Umbrex treats the split as a benchmark that varies by industry, maturity and strategy, adds that sorting initiatives into buckets is often subjective, and says the model fits early-stage firms and companies in crisis poorly. (Read, Umbrex, 2026) The 70/20/10 figure and the returns point come from one study; Umbrex relays the same article. (Inferred)',
      'For a Chief Product Officer, the mix is a check on whether the roadmap matches the growth the company says it wants. A portfolio that is almost all core work, against a board that expects new revenue lines in three years, is a gap to raise. (Inferred)'
    ] },
    { id: 'ppi1-2', title: 'Sizing and funding bets', status: D, levels: [VP, C], sources: ['ppi1d', 'ppi1b'], links: [], body: [
      'Atsmon reports that a third of companies reallocate about 1% of their capital from one year to the next and that the average is 8%. Companies that reallocate more earn about 10% average shareholder return against 6% for slow reallocators. (Read, McKinsey, 2016) This is one source and a correlation; cite it with both limits. A budget that gives every line last year\'s amount plus a flat uplift is the low-reallocation pattern Atsmon describes. (Inferred)',
      'His advice: go granular, since averages hide units that shrink next to units that grow fast; judge projects by the net present value of future cash flows and ongoing segments by economic profit; commit to a minimum yearly reallocation and hold cash in reserve for new opportunities; and release part of an investment only when results appear. (Read, McKinsey, 2016)',
      'Nagji and Tuff say transformational bets need distinct talent, a workspace apart from the core business, sustained funding and their own measures for judging results. (Relayed, The Globe and Mail, from Nagji and Tuff) Judging a horizon-three bet by core-business returns in its first year will stop most of them. (Inferred)',
      'pom1-6 covers funding persistent teams inside the annual budget. The portfolio layer sits above it: which bets those teams work on, and how much of the budget each horizon gets. (Inferred)'
    ] },
    { id: 'ppi1-3', title: 'Stage gates and kill criteria', status: D, levels: [VP, C], sources: ['ppi1e', 'ppi1f', 'ppi1d'], links: [], body: [
      'In Cooper\'s Stage-Gate model a project moves through stages of cross-functional work, with a gate before each. A gate is a forward-looking decision to commit resources. It has deliverables set in advance, criteria on the project\'s readiness and value, and an output of Go, Kill, Hold or Recycle; a Go also sets the next stage\'s budget, people and gate date. Gatekeepers are senior managers who control the resources the project needs. (Read, Stage-Gate International, 2025)',
      'Annie Duke advises setting stopping conditions at the same time as the goal, so that each goal comes with its "unless." She says that if you are asking whether to quit, you are probably already past the right time. (Read, McKinsey Author Talks, 2022)',
      'Atsmon recommends setting threshold levels that trigger a review of resource decisions. (Read, McKinsey, 2016) Put together, a kill criterion is written when a bet is funded: a signal, a level and a date, such as a usage or pipeline figure by the end of a given quarter. Reaching the criterion triggers the stop decision; a team that wants to continue has to make a new case. (Inferred)'
    ] },
    { id: 'ppi1-4', title: 'Sunk cost and the decision to stop', status: D, levels: [VP, C], sources: ['ppi1f', 'ppi1d'], links: [], body: [
      'Duke says past investment should not drive the next choice. People say that quitting now would waste the time already spent, but that time is gone either way; the question is whether continuing wastes more. She adds that organizations share these biases, so shutdowns often come late, and that postmortems held only after misses teach people to avoid quitting. (Read, McKinsey Author Talks, 2022)',
      'Atsmon lists the biases that block reallocation: overconfidence about reversing underperformance, trouble walking away from big bets that fail, and overestimating the risk of new opportunities. His fix is reanchoring: model the business with no improvement beyond outside forecasts, ask whether the investment still looks good, and if it does not, test whether the hoped-for improvement is realistic before committing more. (Read, McKinsey, 2016)',
      'The portfolio sim NSN-1 builds this in. One bet starts strongest, then its signals turn, and money already spent on it does not come back whichever way the decision goes. The only question each quarter is what the next quarter of funding adds against what it costs. (Read, the sim\'s data and engine in this app)'
    ] },
    { id: 'ppi1-5', title: 'Build, buy or partner at the product level', status: D, levels: [VP, C], sources: ['ppi1g', 'ppi1h'], links: [], body: [
      'Laurence Capron and Will Mitchell\'s book Build, Borrow or Buy names three ways to close a resource gap: build it inside, borrow it through licensing or an alliance, or buy it through an acquisition. Capron says companies should start by using strategic planning to find the gaps and should weigh all three paths equally. (Relayed, INSEAD Knowledge, 2012, from Capron and Mitchell)',
      'Their research found that only about a third of telecommunications companies used more than two ways of gaining new resources, and about 40% leaned heavily on one. They warn about an implementation trap, in which leaders fall back on their usual path and stop looking at the others, and about companies that overrate their internal resources and waste time on organic growth. (Relayed, INSEAD Knowledge, 2012, from Capron and Mitchell)',
      'A Rework summary of the same framework lists four factors: how close internal resources are to what is needed, whether a trustworthy partner exists, how deeply the capability must be built into the product, and whether it must be exclusive. Capabilities that must be deeply embedded or exclusive point to build or buy. (Relayed, Rework, 2026, from Capron and Mitchell)',
      'For a Chief Product Officer the choice comes up as a capability on the roadmap that the teams do not have. A capability that sets the product apart usually stays in house or is bought; one that customers expect and do not pay extra for is a candidate to license or partner. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'PPI1-01', lesson: 'ppi1-1', level: 'Understand', stem: 'In McKinsey\'s three horizons chart, what does the time axis show?',
      options: ['Which horizon to fund this year and which later', 'How long each business takes to repay its cost', 'How ventures move from horizon three to one', 'When the board should review each horizon'], answer: 2,
      why: 'The page says the axis shows ventures moving from three to two to one; all three are managed at once.',
      whyNot: { 0: 'The axis shows ventures moving between horizons; it carries no funding dates.', 1: 'Payback is not what the axis plots.', 3: 'Review timing is not on the chart.' } },
    { id: 'PPI1-02', lesson: 'ppi1-1', level: 'Apply', stem: 'A CEO wants to pause all horizon-three work until the core business recovers. What does McKinsey\'s page warn?',
      options: ['Core worries crowd out the future; run all three', 'Horizon three should always take the biggest share', 'Pausing is fine, since the horizons run in sequence', 'The core should be sold to pay for new ventures'], answer: 0,
      why: 'Urgent concerns in horizon one can crowd out the future, and all three are managed together.',
      whyNot: { 1: 'The page sets no share for horizon three.', 2: 'The page says the horizons run at the same time.', 3: 'The page says to keep and improve the core.' } },
    { id: 'PPI1-03', lesson: 'ppi1-1', level: 'Evaluate', stem: 'A board member insists the product portfolio hit exactly 70/20/10. What is the best reply?',
      options: ['Agree, since the split is proven in every industry', 'Reject it, since portfolio benchmarks have no value', 'Agree, and count unclear initiatives as core', 'Use it as a benchmark; the right mix varies'], answer: 3,
      why: 'The split is one study\'s benchmark, and Umbrex says the right mix varies by industry, maturity and strategy.',
      whyNot: { 0: 'Umbrex says the mix varies by industry.', 1: 'A benchmark still helps test the portfolio.', 2: 'Classifying is already subjective; this hides the gap.' } },
    { id: 'PPI1-04', lesson: 'ppi1-2', level: 'Remember', stem: 'Per Atsmon at McKinsey, about how much capital does the average company reallocate each year?',
      options: ['About 1%', 'About 8%', 'About 25%', 'About half'], answer: 1,
      why: 'The average is 8%; a third of companies move only about 1%.',
      whyNot: { 0: 'That is the third of companies that barely move.', 2: 'No figure that high appears in the article.', 3: 'That is far above anything reported.' } },
    { id: 'PPI1-05', lesson: 'ppi1-2', level: 'Apply', stem: 'You are comparing two new product bets for funding. Which measure does Atsmon suggest for a project?',
      options: ['Revenue growth expected in the first year alone', 'Headcount the team has requested', 'Net present value of future cash flows', 'Features shipped in each quarter'], answer: 2,
      why: 'Atsmon uses net present value for projects and economic profit for ongoing segments.',
      whyNot: { 0: 'First-year revenue ignores later cash flows and cost.', 1: 'Headcount is an input.', 3: 'Features shipped measure output.' } },
    { id: 'PPI1-06', lesson: 'ppi1-2', level: 'Analyze', stem: 'Each product line gets last year\'s budget plus 3% every year. What does Atsmon\'s work suggest?',
      options: ['It is the safest path to higher returns', 'It rewards the product lines that grow the fastest', 'It works well if each line has its own owner', 'Set a minimum yearly reallocation and a reserve'], answer: 3,
      why: 'Atsmon links more reallocation to higher returns and suggests a minimum yearly shift and a reserve.',
      whyNot: { 0: 'Slow reallocators earned less in his data.', 1: 'An even uplift ignores which lines grow.', 2: 'Ownership does not move money between lines.' } },
    { id: 'PPI1-07', lesson: 'ppi1-3', level: 'Understand', stem: 'At a gate in Cooper\'s Stage-Gate model, which decisions can come out?',
      options: ['Go, Kill, Hold or Recycle', 'Approve, or escalate to the board', 'Green, amber or red status', 'Fund in full, or cancel'], answer: 0,
      why: 'Cooper lists Go, Kill, Hold and Recycle; a Go also sets the next budget and gate date.',
      whyNot: { 1: 'Gatekeepers decide; escalation is not an output.', 2: 'Cooper calls gates decisions to commit resources.', 3: 'Hold and Recycle are also possible.' } },
    { id: 'PPI1-08', lesson: 'ppi1-3', level: 'Apply', stem: 'A team asks the Chief Product Officer to fund a new bet. When does Duke\'s advice say to set its stopping conditions?',
      options: ['After the first miss, when data is in', 'Now, together with the goal', 'At year end, in the budget review', 'Only once the bet starts to slip'], answer: 1,
      why: 'Duke attaches stopping conditions to the goal when it is set.',
      whyNot: { 0: 'By then the sunk cost pull has started.', 2: 'Year end may be well past the time to stop.', 3: 'She says by the time you ask, you are likely late.' } },
    { id: 'PPI1-09', lesson: 'ppi1-4', level: 'Apply', stem: 'A bet has used most of its budget, and new signals say finishing it will cost more than it returns. What should the leader do?',
      options: ['Finish it, so the spend is not wasted', 'Fund one more quarter to protect the team\'s morale', 'Stop it; the money spent is gone either way', 'Halve its budget and keep it alive'], answer: 2,
      why: 'Past spend does not count; only what continuing adds against what it costs.',
      whyNot: { 0: 'That is the sunk cost error Duke describes.', 1: 'Another quarter adds cost with no new case.', 3: 'A smaller budget still funds a loss.' } },
    { id: 'PPI1-10', lesson: 'ppi1-4', level: 'Analyze', stem: 'Which technique does Atsmon offer against holding on to an underperforming business too long?',
      options: ['Ask the unit head to forecast a recovery', 'Raise the hurdle rate for all new bets', 'Give the business a second year to show a recovery', 'Reanchor: model no improvement, then recheck'], answer: 3,
      why: 'Reanchoring models the business with no improvement and asks whether it is still worth funding.',
      whyNot: { 0: 'Unit heads are often overconfident about recovery.', 1: 'That penalizes new bets, a bias he names.', 2: 'Waiting is the escalation he warns about.' } },
    { id: 'PPI1-11', lesson: 'ppi1-5', level: 'Apply', stem: 'A needed capability must be built deep into the product and kept from competitors. Which paths fit the Rework summary?',
      options: ['Build it or buy it', 'License it from a vendor', 'Form a loose alliance', 'Any path works equally'], answer: 0,
      why: 'Deep integration and exclusivity point to build or buy; borrowing rarely holds them.',
      whyNot: { 1: 'A license rarely gives lasting exclusivity.', 2: 'Borrowed capabilities that must be embedded tend to underperform.', 3: 'The factors exist to separate the paths.' } },
    { id: 'PPI1-12', lesson: 'ppi1-5', level: 'Evaluate', stem: 'A company has always built everything in house and keeps falling behind rivals. What do Capron and Mitchell warn about?',
      options: ['Buying too often drains and splits up the whole organization', 'Falling back on one path and overrating its own resources', 'Alliances always leak capabilities to partners', 'Strategic planning cannot reveal resource gaps'], answer: 1,
      why: 'They warn about defaulting to the usual path, the implementation trap, and about overrating internal resources.',
      whyNot: { 0: 'That risk applies to heavy acquirers.', 2: 'They name alliance paranoia as a bias.', 3: 'Capron says planning is how to find the gaps.' } }
  ],
  cards: [
    { id: 'PPI1C-01', front: 'Three horizons (McKinsey)', back: 'One: the core that earns the cash. Two: emerging businesses. Three: early ideas. Managed at the same time.' },
    { id: 'PPI1C-02', front: 'What the horizons time axis shows', back: 'Ventures moving from horizon three to two to one.' },
    { id: 'PPI1C-03', front: '70/20/10 (Nagji and Tuff)', back: 'Core, adjacent, transformational mix reported for top performers. About 70% of returns came from the transformational 10%. A benchmark that varies by industry; one study (HBR, 2012).' },
    { id: 'PPI1C-04', front: 'Capital reallocation (Atsmon, McKinsey 2016)', back: 'Average company moves 8% a year; a third move about 1%. One source, a correlation.' },
    { id: 'PPI1C-05', front: 'Measures for bets (Atsmon)', back: 'Net present value for projects; economic profit for ongoing segments.' },
    { id: 'PPI1C-06', front: 'Stage-Gate gate (Cooper)', back: 'Forward-looking decision: deliverables, readiness and value criteria, Go, Kill, Hold or Recycle.' },
    { id: 'PPI1C-07', front: 'Kill criterion', back: 'Set when the bet is funded: a signal, a level and a date. Reaching it triggers the stop decision.' },
    { id: 'PPI1C-08', front: 'Sunk cost (Duke)', back: 'Time and money spent are gone either way. Ask whether continuing wastes more.' },
    { id: 'PPI1C-09', front: 'Reanchoring (Atsmon)', back: 'Model no improvement beyond outside forecasts; if the investment no longer looks good, test the hoped-for improvement first.' },
    { id: 'PPI1C-10', front: 'Build, borrow or buy (Capron and Mitchell)', back: 'Find the resource gap, weigh all three paths. Deep integration or exclusivity points to build or buy.' }
  ]
};
