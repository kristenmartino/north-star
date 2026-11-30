// Design in the org (dio1), Chief Design Officer lane. Phase 1, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: the product trio from the product side is pom1's; discovery decks are Going Concern's; metric formulas are Dry Run's.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'dio1', lane: 'chief-design-officer', title: 'Design in the org', prefix: 'dio1', qPrefix: 'DIO1', cPrefix: 'DIO1C' },
  sources: {
    dio1a: ['Nielsen Norman Group, K. Kaplan and K. Pernice, Where should UX report? 3 common models for UX teams and how to choose among them (Sep 15, 2019)', 'https://www.nngroup.com/articles/ux-team-models/', 'Read'],
    dio1b: ['Nielsen Norman Group, A. Kaley, Managed-UX integration: a team model for UX autonomy and product alignment (Oct 17, 2025)', 'https://www.nngroup.com/articles/managed-ux/', 'Read'],
    dio1c: ['Nielsen Norman Group, K. Kaplan, The state of design teams: structure, alignment, and impact (Jan 3, 2021)', 'https://www.nngroup.com/articles/design-team-statistics/', 'Read'],
    dio1d: ['Product Talk, T. Torres, Core concept: the product trio (May 5, 2021)', 'https://www.producttalk.org/2021/05/product-trio/', 'Read'],
    dio1e: ['Ionic, J. Phungglan, Markers of an empowered product team: a talk by Marty Cagan (Feb 3, 2022)', 'https://ionic.io/resources/articles/markers-of-an-empowered-product-team-marty-cagan', 'Read'],
    dio1f: ['McKinsey, B. Sheppard, J. Edson and G. Kouyoumjian, More than a feeling: ten design practices to deliver business value (Dec 8, 2017)', 'https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/more-than-a-feeling-ten-design-practices-to-deliver-business-value', 'Read'],
    dio1g: ['Nielsen Norman Group, K. Pernice, S. Gibbons, K. Moran and K. Whitenton, The 6 levels of UX maturity (Jun 13, 2021; reviewed Jan 24, 2024)', 'https://www.nngroup.com/articles/ux-maturity-model/', 'Read'],
    dio1h: ['Built In, J. Link, Design maturity isn\'t about pixels. It\'s about culture (Jan 25, 2021)', 'https://builtin.com/articles/design-maturity', 'Read'],
    dio1i: ['Dezeen, Integrating design into business strategy is good for growth, says InVision report (Jan 31, 2019)', 'https://www.dezeen.com/2019/01/31/design-business-strategy-growth-productivity-invision-report/amp/', 'Read'],
    dio1j: ['McKinsey Quarterly, B. Sheppard, H. Sarrazin, G. Kouyoumjian and F. Dore, The business value of design (Oct 25, 2018)', 'https://www.mckinsey.com/capabilities/mckinsey-design/our-insights/the-business-value-of-design', 'Read'],
    dio1k: ['Dezeen, The business value of design by McKinsey (Oct 25, 2018)', 'https://www.dezeen.com/2018/10/25/good-design-good-for-business-mckinsey-company-report/', 'Read'],
    dio1l: ['Fast Company, C. Dunne, Study: good design really is good for business (Feb 13, 2014)', 'https://www.fastcompany.com/3026287/study-good-design-really-is-good-for-business', 'Read'],
    dio1m: ['Forrester Consulting, The total economic impact of IBM\'s design thinking practice, abridged, commissioned by IBM (Feb 2018)', 'https://ibm.com/downloads/cas/Z4WBDR8Q', 'Read']
  },
  lessons: [
    { id: 'dio1-1', title: 'Centralized, embedded and hybrid design teams', status: D, levels: [DIR, VP, C], sources: ['dio1a', 'dio1b', 'dio1c'], links: [], body: [
      'Nielsen Norman Group names three common models. In a centralized team every designer reports to a design manager and is assigned to products as needed, an internal agency. In a decentralized or embedded team designers report into a product team and are paid from its budget. In a matrix or hybrid team designers have a solid line to a design manager and a dotted line to a product team. (Read, Nielsen Norman Group, 2019)',
      'Each model trades one strength for another. Centralized teams get executive advocacy, shared tools and clear career paths, but product teams can lose sight of design and staffing is hard to predict. Embedded designers build trust and product knowledge, but a lone designer is outnumbered, work gets duplicated and nobody owns the design process. Hybrid teams get two invested managers, at the cost of designers torn between them. (Read, Nielsen Norman Group, 2019)',
      'Fit depends on stage. The same article ties centralized teams to young design functions too small to embed, embedded teams to startups and in-house product companies, and hybrid teams to organizations that have matured, often ones running Agile. It lists the questions to ask: enough designers for the number of product teams, enough work to justify dedicated roles, and the organization\'s maturity. (Read, Nielsen Norman Group, 2019)',
      'In a survey of 557 design professionals, run in late 2019 and published in 2021, the three models were close to even: 29% centralized, 32% decentralized and 31% hybrid. This is one survey; no second source was found. In 2025 Nielsen Norman Group proposed a fourth option, where designers report only through design leadership but sit inside one product team for long stretches. (Read, Nielsen Norman Group, 2021 and 2025)'
    ] },
    { id: 'dio1-2', title: 'Where design reports and what the reporting line changes', status: D, levels: [VP, C], sources: ['dio1a', 'dio1b', 'dio1c', 'dio1f'], links: [], body: [
      'In the same survey, 27% of design teams reported to product management and 23% to the C-suite. The article gives no figures for engineering, marketing or operations, and notes that some respondents described split, shifting or no defined reporting. Single source. (Read, Nielsen Norman Group, 2021)',
      'The survey found the reporting line made little difference to the impact teams reported, with a slight dip in revenue impact under engineering and a rise under operations. Teams self-reported their impact. (Read, Nielsen Norman Group, 2021)',
      'The reporting line still decides practical things. It sets who funds design headcount, who writes designers\' reviews, and who settles a priority dispute. Nielsen Norman Group\'s 2025 article says that in matrix teams product management usually wins those disputes, and argues that designers should report through design leadership, with priorities negotiated between design and product leaders. (Read, Nielsen Norman Group, 2025, for the dispute and the proposal; Inferred for the list of practical effects)',
      'McKinsey\'s 2017 practices put the head of design beside the heads of sales, operations and finance, and call for design leaders who are also credible business leaders. A Chief Design Officer who reports to the CEO gets that seat; one who reports to a Chief Product Officer gets it through that officer. (Read, McKinsey, 2017, for the practice; Inferred for the comparison)'
    ] },
    { id: 'dio1-3', title: 'Design\'s seat at the product table', status: D, levels: [DIR, VP], sources: ['dio1d', 'dio1e', 'dio1f'], links: [], body: [
      'Teresa Torres defines the product trio as a product manager, a designer and a software engineer who share responsibility for an outcome. The trio works together from the start: interviewing customers, mapping opportunities, generating solutions and testing them. She contrasts this with a handoff chain of requirements, mockups and code, which she says causes rework and delay. (Read, Product Talk, 2021)',
      'In a talk written up by Ionic, Marty Cagan calls the product designer the other key role in discovery after the product manager, and says a strong designer thinks about the whole experience around the product. Discovery there means fast experiments, mostly with prototypes. (Relayed, Ionic, from Cagan\'s talk, 2022)',
      'From the design side, a seat at the table means designers are in discovery from the first customer conversation and share the team\'s outcome. A designer who receives finished requirements is downstream of the decisions. A design leader checks for this by asking when designers first see a problem, and whose goals they are measured on. (Inferred)',
      'McKinsey cites a European furniture maker whose distributed design teams reached launch 10% faster, with a 30% higher concept-to-market success rate, than its central design department. One company\'s case, relayed by McKinsey; no second source. (Relayed, McKinsey, 2017)'
    ] },
    { id: 'dio1-4', title: 'Design and UX maturity models as a diagnostic', status: D, levels: [DIR, VP, C], sources: ['dio1g', 'dio1h', 'dio1i'], links: [], body: [
      'Nielsen Norman Group\'s UX maturity model has six stages: absent, limited, emergent, structured, integrated and user-driven. It scores four factors, strategy, culture, process and outcomes, and says they reinforce each other, so an organization must move on all four to reach the top. (Read, Nielsen Norman Group, 2021)',
      'The model is meant for the whole organization, assessed through interviews, reviews of process and deliverables, and surveys. The authors advise moving one stage at a time, since skipping is unrealistic and one stage can take several years. They say stage four is where most organizations that function acceptably land, and that few reach stage six. (Read, Nielsen Norman Group, 2021)',
      'InVision\'s 2019 report, The New Design Frontier, surveyed more than 2,200 companies in 77 countries and placed them on five levels, from Producers to Visionaries. Both Dezeen and Built In relay that 5% reached the top level. InVision sold design software, so the report comes from a vendor with an interest in the answer. (Relayed, Dezeen, 2019, and Built In, 2021; Inferred for the note on interest)',
      'A maturity model is a diagnostic. Its use is to find the weakest factor and fund the next stage. A score with no plan attached tells the executive team little. (Inferred)'
    ] },
    { id: 'dio1-5', title: 'The case for design investment, and the limits of the evidence', status: D, levels: [VP, C], sources: ['dio1j', 'dio1k', 'dio1l', 'dio1f', 'dio1m'], links: [], body: [
      'McKinsey\'s 2018 study tracked 300 listed companies over five years in medical technology, consumer goods and retail banking. Companies in the top quartile of its Design Index had 32 percentage points higher revenue growth and 56 points higher shareholder-return growth than their industry. The gains were concentrated in the top quartile; the other three differed little. (Read, McKinsey, 2018)',
      'Dezeen relayed the same result as 32% more revenue and 56% more shareholder returns, which is a different claim from percentage points of growth. Dezeen also noted that McKinsey sells design services, built partly by buying the studios Lunar in 2015 and Veryday in 2016. McKinsey reports a correlation and does not claim design caused the gains. (Read, Dezeen, 2018, for the relay and the acquisitions; Read, McKinsey, 2018, for the correlation)',
      'The Design Management Institute\'s Design Value Index followed a small set of design-led US companies against the S&P 500. Fast Company reported 15 companies outperforming by 228% over ten years in 2014; McKinsey\'s 2017 article cites 211%. The two figures likely come from different editions of the index. Fifteen hand-picked companies is a small sample, and the selection could favor firms already known to be winning. (Read, Fast Company, 2014, and McKinsey, 2017, for the figures; Inferred for the editions and the selection concern)',
      'Forrester Consulting\'s 2018 study of IBM\'s design thinking practice reports a 301% three-year return for a composite organization built from four IBM clients and a survey of 60 executives. IBM commissioned it, and the composite is a modeled firm. At board level, state who paid for each study and what it measured, and pair it with the company\'s own before-and-after numbers. (Read, Forrester Consulting for IBM, 2018, for the figures and the commission; Inferred for the advice)'
    ] }
  ],
  questions: [
    { id: 'DIO1-01', lesson: 'dio1-1', level: 'Remember', stem: 'In Nielsen Norman Group\'s matrix model, how do designers report?',
      options: ['Only to the product manager of the team they work in', 'Only to a central design manager who assigns them to projects', 'Solid line to a design manager, dotted line to a product team', 'To the engineering lead, with design reviews held each quarter'], answer: 2,
      why: 'The matrix or hybrid model has a solid line to design and a dotted line to the product team.',
      whyNot: { 0: 'That is the embedded or decentralized model.', 1: 'That is the centralized model.', 3: 'None of the three models routes design through engineering.' } },
    { id: 'DIO1-02', lesson: 'dio1-1', level: 'Apply', stem: 'A young design function has four designers and twelve product teams. Which model fits best for now?',
      options: ['A centralized team assigned to products as needed', 'One designer embedded in each of the twelve teams', 'A matrix with dotted lines to all twelve product managers', 'Designers reporting to whichever team asks for them first'], answer: 0,
      why: 'Nielsen Norman Group ties the centralized model to design functions too small to embed across every team.',
      whyNot: { 1: 'Four designers cannot cover twelve teams.', 2: 'A matrix needs enough designers to partner with each team.', 3: 'First come, first served is no model and leaves gaps.' } },
    { id: 'DIO1-03', lesson: 'dio1-1', level: 'Analyze', stem: 'Embedded designers report duplicated work and no shared patterns across teams. What is the likely cause?',
      options: ['The product managers are writing requirements that are too vague', 'The designers lack the skills to build a design system', 'Product teams are too large for one designer each', 'No one owns the design process across teams in this model'], answer: 3,
      why: 'Nielsen Norman Group lists duplicated work and no owner for process improvement as costs of the embedded model.',
      whyNot: { 0: 'Vague requirements would not cause duplication across teams.', 1: 'The pattern points to structure; skill is a guess.', 2: 'Team size does not explain the lack of shared patterns.' } },
    { id: 'DIO1-04', lesson: 'dio1-2', level: 'Remember', stem: 'In Nielsen Norman Group\'s survey run in late 2019, which two reporting lines were given figures?',
      options: ['Engineering and marketing, at roughly a quarter each', 'Product management at 27% and the C-suite at 23%', 'Operations and finance, each reported by a few teams', 'The CEO at 40% and product management at 10%'], answer: 1,
      why: 'The article gives 27% for product management and 23% for the C-suite, and no figures for the others.',
      whyNot: { 0: 'The article gives no figures for engineering or marketing.', 2: 'Operations is mentioned for impact, with no reporting share.', 3: 'Those figures do not appear in the survey.' } },
    { id: 'DIO1-05', lesson: 'dio1-2', level: 'Apply', stem: 'Designers in a matrix keep losing priority disputes to product managers. What does Nielsen Norman Group\'s 2025 article suggest?',
      options: ['Report to design leaders, who settle priorities with product leaders', 'Move every designer under the product managers they currently support', 'Give each designer a veto over the team\'s quarterly roadmap', 'Add a second dotted line to the engineering lead as well'], answer: 0,
      why: 'Kaley argues designers should report through design leadership, with priorities negotiated between design and product leaders.',
      whyNot: { 1: 'That makes product management the only line, which the article rejects.', 2: 'A veto is not in the article and would stall teams.', 3: 'More dotted lines add to the overhead the article criticizes.' } },
    { id: 'DIO1-06', lesson: 'dio1-2', level: 'Evaluate', stem: 'A CEO asks whether moving design from engineering to product will raise design\'s impact. What is the best answer?',
      options: ['Yes, the survey shows teams under product report much higher impact', 'No, design should only ever report straight to the CEO', 'Little effect on impact; it changes funding and who settles disputes', 'Yes, because product managers fund designers more than engineers do'], answer: 2,
      why: 'The survey found reporting line made little difference to reported impact; the practical effects are funding, reviews and dispute resolution.',
      whyNot: { 0: 'The survey found little difference by reporting line.', 1: 'The survey gives no basis for a single correct line.', 3: 'No source compares funding by reporting line.' } },
    { id: 'DIO1-07', lesson: 'dio1-3', level: 'Understand', stem: 'Who makes up the product trio in Teresa Torres\'s definition?',
      options: ['A product owner, a Scrum Master and a business analyst', 'A designer, a researcher and a content strategist', 'A product manager, a marketer and a data analyst', 'A product manager, a designer and a software engineer'], answer: 3,
      why: 'Torres defines the trio as product manager, designer and software engineer sharing an outcome.',
      whyNot: { 0: 'Those are Scrum and analysis roles.', 1: 'That is a design team, without product or engineering.', 2: 'Marketing and analytics support the trio; they are not in it.' } },
    { id: 'DIO1-08', lesson: 'dio1-3', level: 'Apply', stem: 'A new design VP finds designers first see work when product managers hand over finished requirements. What should change first?',
      options: ['Ask product managers to write longer and more detailed requirements', 'Bring designers into discovery from the first customer conversation', 'Add a design sign-off gate before engineering starts building', 'Hire more designers so handoffs are processed faster'], answer: 1,
      why: 'The trio works together from the start, including customer interviews, so designers shape the decisions.',
      whyNot: { 0: 'Longer requirements keep the handoff chain.', 2: 'A late gate still leaves design downstream of the decisions.', 3: 'More capacity speeds the handoff without fixing it.' } },
    { id: 'DIO1-09', lesson: 'dio1-4', level: 'Remember', stem: 'Which four factors does Nielsen Norman Group\'s UX maturity model score?',
      options: ['Budget, headcount, tooling and research participants', 'Usability, visual design, accessibility and content', 'Strategy, culture, process and outcomes', 'Discovery, delivery, launch and support'], answer: 2,
      why: 'The model scores strategy, culture, process and outcomes, which reinforce each other.',
      whyNot: { 0: 'Those are resources.', 1: 'Those are qualities of a product.', 3: 'Those are lifecycle phases.' } },
    { id: 'DIO1-10', lesson: 'dio1-4', level: 'Evaluate', stem: 'An assessment puts the company at stage three. The CEO wants stage six within a year. What is the best response?',
      options: ['Plan for stage four, since the model says stages are not skipped', 'Agree, and triple the design budget to get there quickly', 'Hire a Chief Design Officer, which moves the company to stage six', 'Rerun the assessment with a friendlier survey to get a higher score'], answer: 0,
      why: 'Nielsen Norman Group advises moving one stage at a time and says a stage can take several years.',
      whyNot: { 1: 'Budget alone does not move culture, process and outcomes together.', 2: 'One hire does not move all four factors.', 3: 'Gaming the diagnostic defeats its purpose.' } },
    { id: 'DIO1-11', lesson: 'dio1-5', level: 'Analyze', stem: 'A board deck says McKinsey proved design causes 32% more revenue. What is wrong with that line?',
      options: ['The study looked only at private companies, so it does not apply', 'The study covered one year, too short to show any effect', 'The figure came from a survey of design leaders\' opinions', 'It is a correlation, and 32 is points of growth over the industry'], answer: 3,
      why: 'McKinsey reports a correlation, and the 32 is percentage points of revenue growth against the industry.',
      whyNot: { 0: 'The study covered 300 listed companies.', 1: 'The study ran over five years.', 2: 'It used financial data, plus interviews and surveys.' } },
    { id: 'DIO1-12', lesson: 'dio1-5', level: 'Apply', stem: 'You plan to cite the 301% design thinking return to the board. What should you say with it?',
      options: ['That it is an audited result from IBM\'s own annual report', 'That IBM paid for it and the firm is a modeled composite', 'That it averages the returns of 300 listed companies', 'That the Design Management Institute independently verified it'], answer: 1,
      why: 'IBM commissioned the Forrester study, and the return is for a composite organization built from interviews and a survey.',
      whyNot: { 0: 'It is a commissioned study.', 2: 'That describes McKinsey\'s sample.', 3: 'No independent verification is stated.' } }
  ],
  cards: [
    { id: 'DIO1C-01', front: 'Three design team models (Nielsen Norman Group)', back: 'Centralized (internal agency), decentralized or embedded (report to product teams), matrix or hybrid (solid line to design, dotted to product).' },
    { id: 'DIO1C-02', front: 'When each team model fits', back: 'Centralized: small young design function. Embedded: startups and in-house product companies. Hybrid: mature organizations, often Agile.' },
    { id: 'DIO1C-03', front: 'Cost of the embedded model', back: 'Lone designers outnumbered, duplicated work, and no owner for the design process across teams.' },
    { id: 'DIO1C-04', front: 'Where design reports (survey run late 2019, published 2021; single source)', back: 'Product management 27%, C-suite 23%; little difference in reported impact by line.' },
    { id: 'DIO1C-05', front: 'What the reporting line decides', back: 'Who funds design headcount, who writes reviews, and who settles priority disputes.' },
    { id: 'DIO1C-06', front: 'The product trio (Torres)', back: 'Product manager, designer and software engineer, sharing one outcome from the first customer interview.' },
    { id: 'DIO1C-07', front: 'UX maturity (Nielsen Norman Group)', back: 'Six stages from absent to user-driven; four factors: strategy, culture, process, outcomes. Move one stage at a time.' },
    { id: 'DIO1C-08', front: 'McKinsey Design Index (2018)', back: 'Top quartile: 32 points higher revenue growth, 56 points higher shareholder-return growth over five years. Correlation; McKinsey sells design services (Dezeen).' },
    { id: 'DIO1C-09', front: 'Design Value Index (Design Management Institute)', back: 'About 15 design-led companies against the S&P 500: 228% (Fast Company, 2014) or 211% (McKinsey, 2017). Small, hand-picked sample.' },
    { id: 'DIO1C-10', front: 'Questions for any design-value study', back: 'Who paid for it, what it measured, real or modeled companies, and correlation or cause.' }
  ]
};
