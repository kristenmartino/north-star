// Product strategy and vision (psv1), Chief Product Officer lane. Phase 2, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: strategy frameworks are Going Concern's (linked once, psv1-2); team-level OKR craft is Inspect & Adapt's.
// Builds on pom1 (outcome roadmaps and OKRs in pom1-4); this deck holds the executive layer.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'psv1', lane: 'chief-product-officer', title: 'Product strategy and vision', prefix: 'psv1', qPrefix: 'PSV1', cPrefix: 'PSV1C' },
  sources: {
    psv1a: ['SVPG, M. Cagan, Vision vs. strategy (Jul 15, 2016)', 'https://www.svpg.com/vision-vs-strategy/', 'Read'],
    psv1b: ['SVPG, M. Cagan, Product strategy: overview (Feb 17, 2020)', 'https://www.svpg.com/product-strategy-overview/', 'Read'],
    psv1c: ['SVPG, M. Cagan, Product strategy: focus (Feb 18, 2020)', 'https://www.svpg.com/product-strategy-focus/', 'Read'],
    psv1d: ['SVPG, M. Cagan, Product strategy: management (Feb 21, 2020)', 'https://www.svpg.com/product-strategy-management/', 'Read'],
    psv1e: ['SVPG, M. Cagan, Team objectives: overview (Feb 24, 2020)', 'https://www.svpg.com/team-objectives-overview/', 'Read'],
    psv1f: ['SVPG, M. Cagan, Team objectives: empowerment (Mar 2, 2020)', 'https://www.svpg.com/team-objectives-empowerment/', 'Read'],
    psv1g: ['SVPG, M. Cagan, Team objectives: action (Mar 4, 2020)', 'https://www.svpg.com/team-objectives-action/', 'Read'],
    psv1h: ['McKinsey Quarterly, R. Rumelt, The perils of bad strategy (Jun 1, 2011)', 'https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/the-perils-of-bad-strategy', 'Read'],
    psv1i: ['Rotman School of Management, R. Martin, Playing to win: how strategy really works (talk filmed Feb 6, 2018)', 'https://www-2.rotman.utoronto.ca/insightshub/strategy-value-creation/playing-to-win-how-strategy-re', 'Read'],
    psv1j: ['R. Martin, On the inseparability of where-to-play and how-to-win (Dec 28, 2020)', 'https://rogerlmartin.substack.com/p/2020-12-28_on-the-inseparability-of-where-to-play-and-how-to-win-181c2ea5c463html', 'Read'],
    psv1k: ['McKinsey, C. Bradley, M. Hirt and S. Smit, Have you tested your strategy lately? (Jan 1, 2011)', 'https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/have-you-tested-your-strategy-lately', 'Read'],
    psv1l: ['IDEO U, Build confidence in your strategy with small tests (updated Feb 27, 2020)', 'https://www.ideou.com/blogs/inspiration/build-confidence-in-your-strategy-with-small-tests', 'Read']
  },
  lessons: [
    { id: 'psv1-1', title: 'Vision, strategy and the bets that follow', status: D, levels: [VP, C], sources: ['psv1a', 'psv1b'], links: [], body: [
      'Cagan describes the product vision as the future the company wants to create, usually 2 to 5 years out, or 5 to 10 years for hardware and device companies. It is meant to persuade: it inspires teams, investors and partners and helps recruit strong engineers. It can take the form of a narrative, a storyboard or a prototype. (Read, SVPG, 2016)',
      'Product strategy is the overall approach to reaching a goal, with the reasoning behind it; the detailed steps are tactics. In Cagan\'s chain, the vision sets the destination, the strategy picks which problems to solve, discovery finds solutions that work and delivery builds and ships them. (Read, SVPG, 2016 and 2020)',
      'His strategy has four parts: focus on the few things that matter most, insights from data, customers, technology and the industry, action that gives problems to product teams, and active management as the plan meets reality. He warns against trying to please everyone and against one large multi-year release aimed at the whole vision. (Read, SVPG, 2016 and 2020)',
      'The bets are the problems the strategy chooses for the coming period. A Chief Product Officer can check the chain by asking each team which problem it is working on and how solving it moves the company toward the vision. A team that cannot answer is working from a task list with no strategy above it. (Inferred)'
    ] },
    { id: 'psv1-2', title: 'Product strategy and company strategy', status: D, levels: [VP, C], sources: ['psv1b', 'psv1i', 'psv1h'], links: ['gc-strategy'], body: [
      'Cagan places product strategy between company objectives and the roadmap. Company goals such as doubling revenue are the ends and the roadmap is tactics; product strategy chooses which objectives the product teams will own and why, while meeting the company\'s needs along the way. He says many companies have goals and a roadmap with no strategy connecting them. (Read, SVPG, 2020)',
      'Roger Martin describes strategy as five linked choices: a winning aspiration, where to play, how to win, the capabilities needed and the management systems that build and renew them. Each is easy to answer alone; the hard part is making them fit and reinforce each other. (Read, Rotman, 2018) Going Concern\'s strategy deck teaches the frameworks behind these choices. (Inferred)',
      'Product strategy works inside the company\'s choices. The company decides where it plays and how it wins; product strategy decides which customer problems the product solves to make that win happen and which capabilities product teams must build. If a company says it wins on simplicity while product teams chase enterprise feature requests, the company choice has to be settled first. (Inferred)',
      'Rumelt lists mistaking goals for strategy among the hallmarks of bad strategy: a growth and margin target with no account of how it will be reached. A product strategy that only restates the company\'s revenue target has the same flaw. (Read, McKinsey Quarterly, 2011, for the hallmark; Inferred for the product case)'
    ] },
    { id: 'psv1-3', title: 'Choosing where not to play', status: D, levels: [VP, C], sources: ['psv1c', 'psv1j'], links: [], body: [
      'Cagan says leaders usually name two or three things that truly matter, then run 20 to 30 high-priority objectives, which he calls an order of magnitude too many. Pressure to place many bets, fear of missing out, and reactions to competitors, lost deals and customer requests all make it hard to say no. (Read, SVPG, 2020)',
      'His counterexample is splitting engineering capacity evenly across business stakeholders, which he calls prioritizing without focusing: many features, little impact. He cites Pandora\'s stakeholder-driven process as a case of having no real product strategy. (Read, SVPG, 2020)',
      'Martin argues that where to play and how to win must be chosen as a pair. He says no where-to-play choice is good or bad on its own; it has merit only paired with a way to win. He cites Google and Microsoft leaving smartphones after buying into them, with multi-billion-dollar write-offs. When no way to win exists, change the where-to-play choice or drop it. Southwest\'s short-haul, secondary-airport, single-class choice is what made its low-cost way of winning work. (Read, Roger Martin, 2020)',
      'At product level, a where-not-to-play list names the segments, use cases and deal types the product will not serve this year, and it is shared with sales so that losing those deals is expected. Without the list, each lost deal reopens the strategy. (Inferred)'
    ] },
    { id: 'psv1-4', title: 'Turning strategy into team objectives', status: D, levels: [VP, C], sources: ['psv1g', 'psv1f', 'psv1e', 'psv1d'], links: [], body: [
      'Cagan says leaders decide which problems go to which product teams, using the product strategy to choose the problems and the team topology to choose the team for each. They honor volunteers when they can. The process runs top-down and bottom-up and often takes several rounds. (Read, SVPG, 2020)',
      'An objective is a problem to solve, and its key results measure business outcomes. The team sets the targets and timeframes so that it owns them, and Cagan suggests two key results per objective: a primary measure and a quality backstop that stops the team reaching the first in a harmful way. A team new to a problem may need time to set a baseline. (Read, SVPG, 2020) pom1-4 covers outcomes and OKRs at team level. (Inferred)',
      'When a team\'s proposed results fall short of what the business needs, leaders can narrow the team to one objective, bring in a second team, lower expectations, invest in cutting the team\'s keep-the-lights-on work or grow the team. (Read, SVPG, 2020)',
      'Cagan says that in the majority of companies he meets he has stopped recommending OKRs, because they run feature teams, cascade manager and individual objectives, or lack leaders who turn strategy into action. After objectives are set, he has leaders find and remove obstacles, mainly through weekly one-on-ones with each product manager. (Read, SVPG, 2020)'
    ] },
    { id: 'psv1-5', title: 'Testing a strategy', status: D, levels: [VP, C], sources: ['psv1h', 'psv1k', 'psv1l', 'psv1d'], links: [], body: [
      'Rumelt\'s kernel of good strategy has three parts: a diagnosis of the challenge, a guiding policy for dealing with it and coherent actions that carry the policy out. His hallmarks of bad strategy are failing to face the challenge, goals presented as strategy, long unprioritized lists or blue-sky objectives that restate the challenge and are as hard to meet as the problem itself, and fluff. (Read, McKinsey Quarterly, 2011)',
      'Bradley, Hirt and Smit give ten tests. Among them: does the strategy tap a true source of advantage, is it granular about where to compete, does it rest on privileged insights, does it balance commitment with flexibility, and has it been turned into an action plan with owners and resources. (Read, McKinsey, 2011)',
      'IDEO U describes asking what would have to be true for an option to be a great strategy, treating those conditions as barriers, and testing first the ones the team is least sure of, starting with cheap, quick tests. Testing lowers risk and never gives certainty. (Read, IDEO U, 2020)',
      'Cagan says no product strategy survives its first contact with the real world. (Read, SVPG, 2020) For a product strategy, the least certain conditions are often about customer behavior, which discovery can test cheaply before many teams are funded, and the test continues each quarter as results come in. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'PSV1-01', lesson: 'psv1-1', level: 'Remember', stem: 'How far ahead does Cagan usually set a software product vision?',
      options: ['About one quarter, to match the OKR cycle', 'About 2 to 5 years', 'About one year, to match the budget', 'Ten to twenty years, beyond any plan'], answer: 1,
      why: 'Cagan puts the vision 2 to 5 years out, or 5 to 10 for hardware and devices.',
      whyNot: { 0: 'A quarter is the horizon for team objectives.', 2: 'The budget year is too short for a vision.', 3: 'That is longer than even his hardware range.' } },
    { id: 'PSV1-02', lesson: 'psv1-1', level: 'Understand', stem: 'In Cagan\'s chain from vision to delivery, what does product strategy decide?',
      options: ['Which features ship in each release', 'How each solution is designed and tested with users', 'The future the company wants to create', 'Which problems to solve to reach the vision'], answer: 3,
      why: 'Vision sets the destination; strategy picks the problems; discovery finds solutions; delivery ships them.',
      whyNot: { 0: 'Release contents are tactics.', 1: 'That is discovery.', 2: 'That is the vision.' } },
    { id: 'PSV1-03', lesson: 'psv1-1', level: 'Apply', stem: 'A VP of Product presents a three-year plan to build the whole vision in one release. What would Cagan warn about?',
      options: ['One large release aimed at the whole vision', 'A vision that reaches too far into the future', 'Too few features planned for the first year', 'A plan that leaves engineers out of discovery'], answer: 0,
      why: 'Cagan warns against a large multi-year release aimed at the entire vision.',
      whyNot: { 1: 'Three years is inside his usual vision range.', 2: 'More features would not fix the single big release.', 3: 'The plan says nothing about who does discovery.' } },
    { id: 'PSV1-04', lesson: 'psv1-2', level: 'Understand', stem: 'Where does Cagan place product strategy relative to company goals and the roadmap?',
      options: ['Above the goals, setting them each year for the board', 'Inside the roadmap, as its first quarter', 'Between them, choosing which goals teams own', 'Beside them, as a separate design plan'], answer: 2,
      why: 'Goals are the ends, the roadmap is tactics, and strategy connects them by choosing which objectives teams own.',
      whyNot: { 0: 'Company goals come from company leadership.', 1: 'The roadmap is tactics that follow from strategy.', 3: 'Design work sits inside discovery.' } },
    { id: 'PSV1-05', lesson: 'psv1-2', level: 'Analyze', stem: 'The product strategy document says only "Grow revenue 40% a year." Which flaw does Rumelt name?',
      options: ['It mistakes a goal for a strategy', 'It sets a growth target that is too low', 'It gives the target no review date', 'It leaves out the product principles'], answer: 0,
      why: 'Rumelt lists goals presented as strategy, with no account of how they will be reached.',
      whyNot: { 1: 'The size of the target is not the flaw.', 2: 'A date would not explain how growth happens.', 3: 'Principles would not supply the missing approach.' } },
    { id: 'PSV1-06', lesson: 'psv1-2', level: 'Evaluate', stem: 'The company says it wins on simplicity for small clinics, while product teams build enterprise admin features. What should the Chief Product Officer do first?',
      options: ['Ship both and let the market decide', 'Raise the conflict and settle the company choice', 'Move the enterprise work to a new team', 'Rewrite the vision so that it covers both segments'], answer: 1,
      why: 'Product strategy works inside the company\'s where-to-play and how-to-win choices, so that choice is settled first.',
      whyNot: { 0: 'Shipping both spreads effort with no strategy.', 2: 'A new team keeps both directions alive.', 3: 'Widening the vision avoids the choice.' } },
    { id: 'PSV1-07', lesson: 'psv1-3', level: 'Apply', stem: 'A product org splits engineering capacity evenly across six business stakeholders. What does Cagan call this?',
      options: ['Fair allocation that builds trust', 'A balanced portfolio of bets', 'Empowerment of the business units', 'Prioritizing without focusing'], answer: 3,
      why: 'Cagan calls an even split across stakeholders prioritizing without focusing: activity with little impact.',
      whyNot: { 0: 'Fairness to stakeholders is what he criticizes.', 1: 'A portfolio is chosen; an even split is not.', 2: 'Empowerment is for product teams solving problems.' } },
    { id: 'PSV1-08', lesson: 'psv1-3', level: 'Evaluate', stem: 'A team proposes entering a large, fast-growing segment and working out how to win later. What would Martin advise?',
      options: ['Enter now, since a large market is attractive', 'Rank it against a long list of segments first', 'Pair it with a way to win now, or drop it', 'Wait until a competitor proves the segment'], answer: 2,
      why: 'Martin says a where-to-play choice has no value without a matching way to win.',
      whyNot: { 0: 'He says no market is good in itself.', 1: 'He calls long where-to-play lists without how-to-win unhelpful.', 3: 'Waiting does not supply a way to win.' } },
    { id: 'PSV1-09', lesson: 'psv1-4', level: 'Apply', stem: 'Leaders give a team the objective of reducing churn in small clinics. Who sets the key result targets, per Cagan?',
      options: ['The team, so that it owns them', 'The CFO, from the annual budget', 'The Chief Product Officer alone', 'The sales leader for the segment'], answer: 0,
      why: 'Cagan says targets and timeframes must come from the team, or it will not own them.',
      whyNot: { 1: 'Finance supplies context; the team sets the targets.', 2: 'Leaders assign the problem and guide ambition only.', 3: 'Sales is a stakeholder in the outcome.' } },
    { id: 'PSV1-10', lesson: 'psv1-4', level: 'Analyze', stem: 'A team\'s key results fall short of the business need because support work takes half its time. Which response fits Cagan?',
      options: ['Raise its targets and hold the team to them', 'Cut the overhead, lower expectations or grow it', 'Replace its objective with a list of features to ship', 'Move the team under a project manager'], answer: 1,
      why: 'Cagan lists lowering expectations, investing to cut overhead or growing the team.',
      whyNot: { 0: 'Higher targets ignore the overhead.', 2: 'A feature list turns it into a feature team.', 3: 'A new reporting line does not free any time.' } },
    { id: 'PSV1-11', lesson: 'psv1-5', level: 'Apply', stem: 'A strategy deck lists 40 initiatives and never states the challenge. What is missing from Rumelt\'s kernel?',
      options: ['A larger budget for the initiatives', 'A vision statement and a values page', 'A dated roadmap for each initiative', 'A diagnosis and a guiding policy'], answer: 3,
      why: 'The kernel is diagnosis, guiding policy and coherent actions; a list is none of the first two.',
      whyNot: { 0: 'Money does not supply a diagnosis.', 1: 'Rumelt warns that template sections produce rhetoric.', 2: 'Dated items are still a list.' } },
    { id: 'PSV1-12', lesson: 'psv1-5', level: 'Apply', stem: 'A team lists five conditions that must hold for its strategy to work. Which should it test first?',
      options: ['The one it is most confident about', 'The one that is cheapest to build', 'The one it is least sure of', 'All five together in a full pilot'], answer: 2,
      why: 'IDEO U tests the least certain barriers first, where new information helps the decision most.',
      whyNot: { 0: 'Testing a sure condition adds little.', 1: 'Build cost does not say where the doubt is.', 3: 'The method starts small before large pilots.' } }
  ],
  cards: [
    { id: 'PSV1C-01', front: 'Product vision (Cagan)', back: 'The future the company wants to create, usually 2 to 5 years out (5 to 10 for hardware). Persuasive; a narrative, storyboard or prototype.' },
    { id: 'PSV1C-02', front: 'Vision to delivery chain (Cagan)', back: 'Vision sets the destination, strategy picks the problems, discovery finds solutions, delivery ships them.' },
    { id: 'PSV1C-03', front: 'Product strategy: four parts (Cagan)', back: 'Focus, insights, action, management.' },
    { id: 'PSV1C-04', front: 'Product strategy and company goals (Cagan)', back: 'Goals are the ends, the roadmap is tactics; strategy chooses which objectives product teams own and why.' },
    { id: 'PSV1C-05', front: 'Five strategic choices (Martin)', back: 'Winning aspiration, where to play, how to win, capabilities, management systems; they must fit together.' },
    { id: 'PSV1C-06', front: 'Where to play and how to win (Martin, 2020)', back: 'Choose them as a pair. A market with no way to win gets changed or dropped.' },
    { id: 'PSV1C-07', front: 'Prioritizing without focusing (Cagan)', back: 'Splitting capacity across stakeholders: many features, little impact. Leaders name 2 to 3 priorities and run 20 to 30.' },
    { id: 'PSV1C-08', front: 'Assigning team objectives (Cagan)', back: 'Leaders assign problems from the strategy and team topology; teams set key result targets; two key results per objective, one a quality backstop.' },
    { id: 'PSV1C-09', front: 'Kernel of good strategy (Rumelt)', back: 'Diagnosis, guiding policy, coherent actions.' },
    { id: 'PSV1C-10', front: 'What would have to be true (IDEO U)', back: 'List the conditions an option needs, then test the least certain first, cheaply.' }
  ]
};
