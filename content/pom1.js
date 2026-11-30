// The product operating model (pom1), Chief Product Officer lane. Phase 1, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: PM interview craft and metric formulas are Dry Run's; PSPO and the PO and PM craft packets are
// Inspect & Adapt's; strategy, discovery and pricing decks are Going Concern's. This deck holds the executive layer.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'pom1', lane: 'chief-product-officer', title: 'The product operating model', prefix: 'pom1', qPrefix: 'POM1', cPrefix: 'POM1C' },
  sources: {
    pom1a: ['SVPG, The product operating model: an introduction (Feb 10, 2023)', 'https://www.svpg.com/the-product-operating-model-an-introduction/', 'Read'],
    pom1b: ['SVPG, M. Cagan, Product vs feature teams (Aug 29, 2019)', 'https://www.svpg.com/product-vs-feature-teams/', 'Read'],
    pom1c: ['Product Talk, T. Torres, Core concept: the product trio (May 5, 2021)', 'https://www.producttalk.org/2021/05/product-trio/', 'Read'],
    pom1d: ['Product Talk, T. Torres, Product discovery basics: everything you need to know (Aug 18, 2021)', 'https://www.producttalk.org/2021/08/continuous-discovery/', 'Read'],
    pom1e: ['SVPG, M. Cagan, The alternative to roadmaps (Sep 7, 2015)', 'https://www.svpg.com/the-alternative-to-roadmaps/', 'Read'],
    pom1f: ['Product Talk, H. Gurion, Empower product teams with product outcomes, not business outcomes (May 13, 2020)', 'https://www.producttalk.org/2020/05/product-outcomes/', 'Read'],
    pom1g: ['Product Talk, T. Torres, Ask Teresa: what\'s the difference between OKRs and outcomes? (Mar 8, 2023)', 'https://www.producttalk.org/okrs-vs-outcomes/', 'Read'],
    pom1h: ['McKinsey, A. Chawla, M. Harrysson, H. Mayer and M. Sinha, The bottom-line benefit of the product operating model (Dec 19, 2023)', 'https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-bottom-line-benefit-of-the-product-operating-model', 'Read'],
    pom1i: ['SVPG, M. Cagan, Product ops overview (Dec 20, 2021)', 'https://www.svpg.com/product-ops-overview/', 'Read'],
    pom1j: ['Pendo glossary, Product operations (Jul 29, 2025; modified Sep 17, 2026)', 'https://www.pendo.io/glossary/product-operations/', 'Read'],
    pom1k: ['SVPG, M. Cagan, Project-based funding (Jul 24, 2011)', 'https://svpg.com/project-based-funding', 'Read'],
    pom1l: ['Thoughtworks blog, F. Delin, Funding agility: moving beyond project budgets (Apr 23, 2025)', 'https://www.thoughtworks.com/insights/blog/leadership/funding-agility-moving-beyond-project-budgets', 'Read'],
    pom1m: ['SVPG, M. Cagan, Product roadmaps (Jan 7, 2009)', 'https://www.svpg.com/product-roadmaps/', 'Read']
  },
  lessons: [
    { id: 'pom1-1', title: 'What a product operating model is and why companies adopt one', status: D, levels: [DIR, VP, C], sources: ['pom1a', 'pom1h'], links: [], body: [
      'SVPG describes the product operating model as a set of first principles about how strong product companies create technology-powered solutions that customers value and that produce results for the business. It changes three things: how products are built (small, frequent, reliable releases, usually at least every two weeks and ideally continuously), how problems are solved (teams are given problems and outcomes to reach) and how problems are chosen (product, design and technology leaders pick them from a product vision and an insight-based strategy). (Read, SVPG, 2023)',
      'SVPG names three reasons companies move to the model: competitors using new technology, the market value of companies that run this way, and leaders who spent heavily on technology without the results they expected. SVPG points readers to the book Transformed by Marty Cagan and four co-authors for the full account. (Read, SVPG, 2023)',
      'McKinsey calls its version the product and platform operating model: persistent, cross-functional teams with end-to-end ownership, product teams for what customers or employees use and platform teams for shared technology and data. Funding is tied to measurable goals and released as teams make progress. McKinsey says changing reporting lines alone is not enough; process, performance management and talent have to change too. (Read, McKinsey, 2023)',
      'McKinsey\'s 2023 survey of more than 400 public companies found that companies in the top half on its operating model index had 60% greater total shareholder returns and 16% higher operating margins than the bottom half. The index is a weighted average of the senior leaders\' self-reported maturity. (Read, McKinsey, 2023) This is one source, the finding is a correlation, and McKinsey sells operating model work. Use it as a reason to look, and say its limits when you cite it. (Inferred)'
    ] },
    { id: 'pom1-2', title: 'Empowered product teams and feature teams', status: D, levels: [DIR, VP, C], sources: ['pom1b'], links: [], body: [
      'Cagan separates three kinds of team. Delivery teams are engineers with a product owner who administers the backlog. Feature teams get a prioritized roadmap of features and are measured on shipping them. Empowered product teams are given a problem to solve, decide how to solve it and are measured on the outcome. (Read, SVPG, 2019)',
      'The difference shows in who owns the risks. In a feature team the stakeholder who asked for the feature owns whether it is valuable and viable, and the product manager mostly runs the project. In an empowered team the product manager owns value and viability, the designer owns usability and the engineers own feasibility. (Read, SVPG, 2019)',
      'Cagan says a feature team often looks like a product team on the org chart, with the same titles. A product leader can tell them apart by asking who decided what the team is building this quarter and what the team will be judged on at the end of it. (Read, SVPG, 2019, for the resemblance; Inferred for the two questions)',
      'Moving from feature teams to empowered teams puts new demands on leaders: problems and outcomes have to be clear enough to assign, and stakeholders have to accept that they bring problems to the team and the team proposes solutions. (Inferred)'
    ] },
    { id: 'pom1-3', title: 'The product trio and continuous discovery at org scale', status: D, levels: [DIR, VP], sources: ['pom1c', 'pom1d', 'pom1b', 'pom1i'], links: [], body: [
      'Teresa Torres defines the product trio as a product manager, a designer and a software engineer who share responsibility for one outcome. The three interview customers, map opportunities, choose which to pursue and test solutions together, which avoids the rework and delays of handing work from one role to the next. (Read, Product Talk, 2021)',
      'In Torres\'s discovery basics, a team stays connected to customers by talking with them at least weekly, the trio interviews together, and assumptions are tested quickly before anything is fully built. Discovery starts from a clear outcome. (Read, Product Talk, 2021)',
      'At org scale, the leader\'s job is to make the trio possible for every team: a designer and an engineer with time for discovery on each team, a steady way to recruit customers for interviews, and outcomes assigned to teams. Without these, discovery becomes something the product manager does alone. (Inferred) Cagan\'s product operations model has a qualitative insights team that coaches product teams to run their own research and keeps testing infrastructure running. A central team that runs every interview for the teams takes the trio out of discovery. (Read, SVPG, 2021, for the coaching team; Inferred for the consequence)',
      'Cagan\'s empowered team needs real product design skill and engineers who take part in discovery; a team with only graphic design support or engineers who join at delivery cannot run as a trio. (Read, SVPG, 2019, for the roles; Inferred for the consequence)'
    ] },
    { id: 'pom1-4', title: 'Outcome roadmaps and OKRs for product teams', status: D, levels: [DIR, VP, C], sources: ['pom1e', 'pom1f', 'pom1g'], links: [], body: [
      'Cagan\'s 2015 critique: a feature roadmap says what to build without saying which problem the feature solves. His example is an item that says integrate PayPal, which could mean reaching new customers, fixing international payments, lowering fees or matching a competitor. (Read, SVPG, 2015)',
      'His alternative keeps what management needs from a roadmap. A product vision sets direction, each team gets prioritized objectives with measurable key results and decides how to reach them, and a dated commitment is made only where the business truly needs one. A feature counts as done when it moves the key result. (Read, SVPG, 2015)',
      'Hope Gurion, writing on Product Talk, separates business outcomes such as revenue or churn, which lag and which a team cannot move directly, from product outcomes, which are changes in customer behavior the team can influence. Her advice is to assign teams product outcomes that lead to the business outcome. (Read, Product Talk, 2020)',
      'Torres treats an OKR as one way to write an outcome down. The hard part is choosing which outcomes matter; the OKR is the format. (Read, Product Talk, 2023)'
    ] },
    { id: 'pom1-5', title: 'Product operations as a function', status: D, levels: [DIR, VP], sources: ['pom1i', 'pom1j'], links: [], body: [
      'Pendo defines product operations as an operational function where product, engineering and customer success meet. Its five areas: the product tool stack, collecting and analyzing usage and feedback data, a standard way to run experiments, alignment across product, engineering, design, sales, customer success and marketing, and advice to product leaders on priorities and resources. (Read, Pendo, 2025)',
      'Cagan\'s version is a force multiplier with three parts: a quantitative insights team that keeps one source of truth for data and builds self-service tools, a qualitative insights team that coaches product teams to run their own research, and senior product people who teach practices and support quarterly planning. He says these jobs need experienced people. (Read, SVPG, 2021)',
      'Cagan warns against product operations becoming a renamed project management office, splitting the product manager\'s job in two, letting leaders hand off coaching and strategy, or making decisions for the teams. Insights teams inform decisions; teams and leaders make them. (Read, SVPG, 2021) A product operations lead who approves each team\'s roadmap is deciding what the teams build, which is the decision-making role Cagan rules out for the function. (Inferred)',
      'Pendo gives rules of thumb for when to start a product operations function, such as team size or funding stage, with no source for them, so treat them as one vendor\'s view. (Read, Pendo, 2025, for the rules of thumb; Inferred for the caution)'
    ] },
    { id: 'pom1-6', title: 'Meeting finance\'s budget and sales\' commitments', status: D, levels: [VP, C], sources: ['pom1k', 'pom1l', 'pom1h', 'pom1e', 'pom1m'], links: [], body: [
      'Cagan argued in 2011 that funding projects one at a time works against product teams: the business case rests on guesses about demand and cost, teams break up when the project ends, and changing direction is hard. He proposed funding stable teams that own a product and holding them to business measures, with staffing adjusted as needs change. (Read, SVPG, 2011)',
      'Thoughtworks describes how this fits an annual budget: the yearly cycle stays, with a stable base investment for each product team plus adjustments based on value. An investment committee reviews product budgets each quarter, funds are released as teams show progress, and reporting moves from cost burned and items delivered to value against expectations. McKinsey also ties funding to measurable goals and releases it with progress. (Read, Thoughtworks, 2025; Read, McKinsey, 2023)',
      'Sales needs dates for customers and deals. Cagan\'s answer is to make a dated commitment only when the business needs one, and to make it after discovery, when the team knows what it is building and engineers have estimated it. In 2009 he called early target dates hopes and wishes, and advised that any roadmap shown to customers stay high level with conservative dates. (Read, SVPG, 2015 and 2009)',
      'For the Chief Product Officer, this gives finance a fixed team cost and a quarterly value review, and gives sales a small number of dates the teams can keep. The trade is fewer promises for each feature in exchange for promises that hold. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'POM1-01', lesson: 'pom1-1', level: 'Remember', stem: 'Which three things does SVPG say the product operating model changes?',
      options: ['How budgets are set, how staff are hired and how vendors are chosen', 'How products are built, how problems are solved and how problems are chosen', 'How roadmaps are drawn, how sprints are run and how releases are signed off', 'How sales are forecast, how prices are set and how markets are entered'], answer: 1,
      why: 'SVPG names how products are built, how problems are solved and how the problems to solve are chosen.',
      whyNot: { 0: 'Budgets and hiring follow from the model; they are not its three changes.', 2: 'These are delivery mechanics inside one of the three.', 3: 'These belong to sales, pricing and strategy work.' } },
    { id: 'POM1-02', lesson: 'pom1-1', level: 'Apply', stem: 'A CEO moves every engineer into product-aligned teams and changes nothing else. What does McKinsey say is missing?',
      options: ['A larger technology budget approved up front for the coming year', 'A single product owner placed over all of the new teams', 'A move of the engineering function to report into finance', 'Changes to process, performance management and talent'], answer: 3,
      why: 'McKinsey says new reporting lines alone are not enough; process, performance and talent must change too.',
      whyNot: { 0: 'More money does not change how the teams work.', 1: 'One owner over every team centralizes decisions again.', 2: 'A reporting move is the same kind of change that fell short.' } },
    { id: 'POM1-03', lesson: 'pom1-1', level: 'Evaluate', stem: 'A board member cites McKinsey\'s 60% higher shareholder returns as proof the model pays. What is the fairest reply?',
      options: ['A self-reported correlation from one consulting firm, worth a look', 'It proves the model causes higher returns at any company that adopts it', 'It should be ignored because survey data cannot say anything useful', 'It applies only to private companies, so it does not fit a public board'], answer: 0,
      why: 'One source, self-reported maturity and a correlation: a reason to look, cited with its limits.',
      whyNot: { 1: 'A correlation does not show cause.', 2: 'The study is evidence; its limits make it weaker, not useless.', 3: 'The sample was more than 400 public companies.' } },
    { id: 'POM1-04', lesson: 'pom1-2', level: 'Understand', stem: 'In Cagan\'s feature team, who owns whether a feature is valuable and viable?',
      options: ['The product manager, who writes the requirements for it', 'The engineers, who estimate the cost of building it', 'The stakeholder who asked for the feature', 'The designer, who tests the screens with users'], answer: 2,
      why: 'In feature teams, value and viability rest with the requesting stakeholder; the PM mostly runs the project.',
      whyNot: { 0: 'That is the empowered team, where the PM owns value and viability.', 1: 'Engineers own feasibility in the empowered model.', 3: 'Designers own usability in the empowered model.' } },
    { id: 'POM1-05', lesson: 'pom1-2', level: 'Apply', stem: 'Two teams have the same titles on the org chart. Which question would help show which is a feature team?',
      options: ['How many story points did the team complete last sprint?', 'Who chose what the team is building, and what is it judged on?', 'How many engineers report to the product manager on the team?', 'Which agile framework and tools does the team use each sprint?'], answer: 1,
      why: 'Feature teams build what stakeholders chose and are judged on output; empowered teams are judged on outcomes.',
      whyNot: { 0: 'Velocity measures output for both kinds of team.', 2: 'Reporting lines do not decide empowerment.', 3: 'Either kind of team can use any framework.' } },
    { id: 'POM1-06', lesson: 'pom1-2', level: 'Analyze', stem: 'Sales leaders send the product team a ranked list of features each quarter and score it on delivery. What is it?',
      options: ['A feature team: others choose the work and it is judged on output', 'An empowered team, since it ships what customers have asked for', 'A delivery team, since it has a product manager on the team', 'A product trio, since sales speaks for the customer in planning'], answer: 0,
      why: 'Stakeholders choose the features and the team is measured on shipping them: Cagan\'s feature team.',
      whyNot: { 1: 'Empowered teams are given problems and judged on outcomes.', 2: 'Delivery teams have a backlog administrator, and the list is still output.', 3: 'A trio is product, design and engineering working on one outcome.' } },
    { id: 'POM1-07', lesson: 'pom1-3', level: 'Remember', stem: 'Which three roles make up Teresa Torres\'s product trio?',
      options: ['Product manager, data analyst and sales engineer', 'Product owner, Scrum Master and engineering manager', 'Product leader, finance partner and designer', 'Product manager, designer and software engineer'], answer: 3,
      why: 'Torres names a product manager, a designer and a software engineer sharing one outcome.',
      whyNot: { 0: 'Analysts and sales engineers support the trio; they are not in it.', 1: 'Those are Scrum and management roles.', 2: 'Finance is a stakeholder, not a trio role.' } },
    { id: 'POM1-08', lesson: 'pom1-3', level: 'Apply', stem: 'Across 20 teams, only product managers talk to customers, and only once a quarter. What should a VP of Product fix first?',
      options: ['Hire a central research team to run all interviews for them', 'Ask product managers to send fuller interview notes to engineers', 'Give each trio time and a steady way to recruit customers weekly', 'Replace interviews with a quarterly customer survey on features'], answer: 2,
      why: 'Torres has the trio interview together at least weekly; leaders make that possible for every team.',
      whyNot: { 0: 'Cagan has research teams coach teams to run their own research.', 1: 'Notes are a handoff, which the trio is meant to remove.', 3: 'A survey drops the weekly contact and the trio.' } },
    { id: 'POM1-09', lesson: 'pom1-3', level: 'Analyze', stem: 'A team\'s engineers join only after designs are finished. Which part of an empowered team does that weaken?',
      options: ['Usability, because designers then test fewer screens', 'Feasibility, because engineers miss discovery', 'Viability, because finance reviews come later', 'Value, because sales stops sharing customer requests'], answer: 1,
      why: 'Engineers own feasibility, and Cagan has them take part in discovery.',
      whyNot: { 0: 'Designers can still test usability without engineers.', 2: 'Finance timing is not about when engineers join.', 3: 'Sales input is unrelated to engineers\' timing.' } },
    { id: 'POM1-10', lesson: 'pom1-4', level: 'Apply', stem: 'A roadmap line says "Integrate PayPal." What is Cagan\'s main objection to it?',
      options: ['It does not say which problem the integration solves', 'It names a vendor, and roadmaps should stay vendor neutral', 'It gives no delivery date, so sales cannot plan around it', 'It is too small an item to sit on a company roadmap'], answer: 0,
      why: 'The same item could serve new customers, international payments, lower fees or a competitor match.',
      whyNot: { 1: 'Naming the vendor is not his point.', 2: 'Adding a date would not say what problem it solves.', 3: 'Size is not the issue he raises.' } },
    { id: 'POM1-11', lesson: 'pom1-4', level: 'Evaluate', stem: 'A product team is given "grow revenue 10%" as its key result. What would Gurion change?',
      options: ['Raise the target, since bolder goals motivate the team', 'Replace it with a list of features that should lift revenue', 'Keep it, since revenue is the measure the board watches most closely', 'Assign a product outcome the team can move: a customer behavior'], answer: 3,
      why: 'Revenue is a lagging business outcome; teams get product outcomes that lead to it.',
      whyNot: { 0: 'A bigger lagging target is still out of the team\'s reach.', 1: 'A feature list is output.', 2: 'The board watches it, but the team cannot move it directly.' } },
    { id: 'POM1-12', lesson: 'pom1-5', level: 'Understand', stem: 'Which three parts make up Cagan\'s force-multiplier product operations?',
      options: ['Release management, annual budgeting and vendor contract reviews', 'Roadmap approval, status reporting and process audits', 'Quantitative insights, qualitative insights, senior people teaching practices', 'Customer support, sales enablement and pricing analysis'], answer: 2,
      why: 'Cagan names data insights, research coaching, and senior people teaching tools and practices.',
      whyNot: { 0: 'Those are operations tasks outside his model.', 1: 'Those describe the project office he warns against.', 3: 'Those belong to other functions.' } },
    { id: 'POM1-13', lesson: 'pom1-5', level: 'Apply', stem: 'A new product operations lead proposes approving every team\'s roadmap. What would Cagan say?',
      options: ['Insights inform decisions; teams and leaders make them', 'Good, since one owner keeps all the roadmaps consistent', 'Good, if the lead also writes each team\'s requirements', 'Only if the Chief Product Officer is too busy to do it'], answer: 0,
      why: 'Cagan warns against product ops deciding for teams or becoming a renamed project office.',
      whyNot: { 1: 'That is the command-and-control model he rejects.', 2: 'That splits the product manager\'s job, another warning.', 3: 'Leaders should not hand off strategy.' } },
    { id: 'POM1-14', lesson: 'pom1-6', level: 'Apply', stem: 'The CFO wants product spend to fit next year\'s budget. Which approach fits the product model?',
      options: ['A business case per feature, approved once at the start of the year', 'A base budget per persistent team, reviewed quarterly against value', 'A single lump sum for engineering, split by headcount requests', 'A budget per project, closed when the project ships its scope'], answer: 1,
      why: 'Thoughtworks keeps the yearly cycle with a stable base per team and a quarterly value review.',
      whyNot: { 0: 'Per-feature cases rest on the guesses Cagan criticizes.', 2: 'A lump sum gives finance no view of value.', 3: 'Project funding is what the model replaces.' } },
    { id: 'POM1-15', lesson: 'pom1-6', level: 'Evaluate', stem: 'Sales asks for a firm date on a feature still in early discovery. What is the best response?',
      options: ['Give the date sales wants and ask engineering to absorb the risk', 'Refuse all dates, since empowered teams never make date commitments', 'Commit only after discovery, when engineers have estimated the work', 'Share the full internal roadmap so sales can pick its own dates'], answer: 2,
      why: 'Cagan makes dated commitments sparingly and only after discovery and estimates.',
      whyNot: { 0: 'An early date is, in his words, hopes and wishes.', 1: 'The business sometimes needs dates, and the model allows them.', 3: 'He advises customer-facing roadmaps stay high level with conservative dates.' } }
  ],
  cards: [
    { id: 'POM1C-01', front: 'Product operating model: three changes (SVPG)', back: 'How products are built, how problems are solved, how problems are chosen.' },
    { id: 'POM1C-02', front: 'Why companies adopt the model (SVPG)', back: 'Competitors using new technology, market value of product companies, technology spend without results.' },
    { id: 'POM1C-03', front: 'McKinsey 2023 operating model survey', back: '400+ public companies; top half had 60% higher shareholder returns versus the bottom half. One source, self-reported, a correlation.' },
    { id: 'POM1C-04', front: 'Feature team (Cagan)', back: 'Builds a roadmap of features others chose; judged on output. The stakeholder owns value and viability.' },
    { id: 'POM1C-05', front: 'Empowered product team (Cagan)', back: 'Given a problem, decides how to solve it, judged on outcomes. PM: value and viability; design: usability; engineering: feasibility.' },
    { id: 'POM1C-06', front: 'Product trio (Torres)', back: 'Product manager, designer and software engineer sharing one outcome and doing discovery together.' },
    { id: 'POM1C-07', front: 'Discovery cadence (Torres)', back: 'Talk with customers at least weekly, interview as a trio, test assumptions before building.' },
    { id: 'POM1C-08', front: 'Alternative to a feature roadmap (Cagan)', back: 'Product vision, team objectives with key results, and dated commitments only where needed.' },
    { id: 'POM1C-09', front: 'Business outcome or product outcome (Gurion)', back: 'Business outcomes lag and teams cannot move them directly; assign product outcomes, customer behaviors that lead to them.' },
    { id: 'POM1C-10', front: 'Product operations: three parts (Cagan)', back: 'Quantitative insights, qualitative insights, and senior product people who teach practices.' },
    { id: 'POM1C-11', front: 'What product operations should not become (Cagan)', back: 'A renamed project office, half of the PM job, or a decision-maker for teams.' },
    { id: 'POM1C-12', front: 'Funding product teams in an annual budget', back: 'Stable base per persistent team, quarterly value review, funds released with progress (Thoughtworks, McKinsey).' }
  ]
};
