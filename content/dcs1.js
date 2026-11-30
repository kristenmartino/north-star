// The Chief Design Officer and the C-suite (dcs1), Chief Design Officer lane. Phase 3, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: where design reports is dio1-2; the Chief Product Officer and CTO split is pcs1-2; board communication is
// Blast Radius's module (linked once); measuring design is dms1; product metrics are pmb1; design system staffing is dsy1.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'dcs1', lane: 'chief-design-officer', title: 'The Chief Design Officer and the C-suite', prefix: 'dcs1', qPrefix: 'DCS1', cPrefix: 'DCS1C' },
  sources: {
    dcs1a: ['Wikipedia, Chief design officer (accessed Nov 29, 2026)', 'https://en.wikipedia.org/wiki/Chief_design_officer', 'Read'],
    dcs1b: ['McKinsey Quarterly, M. Dalrymple, S. Pickover and B. Sheppard, Are you asking enough from your design leaders? (Feb 19, 2020)', 'https://www.mckinsey.com/business-functions/mckinsey-design/our-insights/are-you-asking-enough-from-your-design-leaders', 'Read'],
    dcs1c: ['Fast Company, C. Nelson, What does it mean to be a chief design officer? (Jun 12, 2026)', 'https://www.fastcompany.com/91558108/what-does-it-mean-to-be-a-chief-design-officer', 'Read'],
    dcs1d: ['Design Council, The secrets of the Chief Design Officer (no author or date shown)', 'https://www.designcouncil.org.uk/secrets-chief-design-officer-0/', 'Read'],
    dcs1e: ['User Interviews, The 2025 research budget report (May 28, 2025)', 'https://www.userinterviews.com/research-budget-report', 'Read'],
    dcs1f: ['Nielsen Norman Group, J. Nielsen, Return on investment for usability (Jan 6, 2003)', 'https://www.nngroup.com/articles/return-on-investment-for-usability/', 'Read'],
    dcs1g: ['Nielsen Norman Group, H. Wang, Small by design: the strength of lean design-system teams (May 15, 2026)', 'https://nngroup.com/articles/lean-design-system-teams', 'Read'],
    dcs1h: ['The GitLab Handbook, Product Design Management job family (last modified Nov 18, 2026)', 'https://handbook.gitlab.com/job-families/product/product-design-management/', 'Read'],
    dcs1i: ['Kimchi & Gabagool (Substack), P. Jun, How brand design teams evolve (Mar 14, 2026)', 'https://pauljun.substack.com/p/how-brand-design-teams-evolve', 'Read'],
    dcs1j: ['McKinsey Quarterly, B. Sheppard, H. Sarrazin, G. Kouyoumjian and F. Dore, The business value of design (Oct 25, 2018)', 'https://www.mckinsey.com/capabilities/mckinsey-design/our-insights/the-business-value-of-design', 'Read']
  },
  lessons: [
    { id: 'dcs1-1', title: 'What the Chief Design Officer owns', status: D, levels: [VP, C], sources: ['dcs1a', 'dcs1b', 'dcs1c', 'dcs1d'], links: [], body: [
      'Wikipedia, a tertiary source, says a Chief Design Officer typically oversees the design and innovation side of a company\'s products and services: product, graphic, user experience, industrial and packaging design, and sometimes parts of advertising, marketing and engineering. Its table lists some holders reporting to the CEO and some reporting elsewhere. dio1-2 covers where design reports. (Read, Wikipedia)',
      'McKinsey interviewed 200 senior design leaders and 100 top executives for its 2020 article. It groups what design leaders should own into four areas: customers (the user experience, new business models, consistency across the company), employees (spreading user-centered practice and representing design and the user to the C-suite and board), designers (a trained, supported design community), and strategy (framing strategic questions with user insight). In one technology company the Chief Design Officer owned the end-to-end customer experience. The article says the number of companies adding senior design roles doubled over five years. (Read, McKinsey, 2020)',
      'Fast Company quotes Samsung\'s Chief Design Officer, Mauro Porcini, saying half the job is business leadership and half is design leadership, and that the best design is sometimes the wrong answer for the business at that moment. (Relayed, Fast Company, from Porcini, 2026) The Design Council describes the role as a bridge between design and business that judges whether products are good enough to launch and starts with visible wins. (Read, Design Council, no date shown)',
      'Scope varies widely under the same title. Before judging a Chief Design Officer role, ask which disciplines report to it (product design, brand, research, the design system, customer experience), whether it holds its own budget, and which decisions it can make or block. (Inferred)'
    ] },
    { id: 'dcs1-2', title: 'The design budget: people, tools, research and the system', status: D, levels: [VP, C], sources: ['dcs1b', 'dcs1e', 'dcs1f', 'dcs1g'], links: [], body: [
      'A design budget has four main lines: people, tools, research (participants, recruiting and platforms) and the design system. (Inferred) For research budgets, User Interviews\' 2025 survey of 180 respondents found headcount took 32%, recruiting and incentives about 20%, and tools and platforms 19%. Respondents named tools and software as the hardest expense to justify. This is one vendor\'s survey of research budgets only; no second source was found. (Read, User Interviews, 2025)',
      'The same survey asked who sets the research budget: the C-suite for 29% of respondents, research or research operations for 20%, and product or design for 18%. (Read, User Interviews, 2025) McKinsey\'s 2020 article says a Chief Design Officer may need an independent budget to succeed, citing Logitech\'s. (Read, McKinsey, 2020)',
      'An older benchmark: in 2003 Jakob Nielsen recommended about 10% of a project\'s budget for usability, and reported that the usability share of project budgets ran between 8% and 13% across 863 projects. Single source, more than twenty years old; treat it as history and test it against current data. (Read, Nielsen Norman Group, 2003)',
      'For the system line, Nielsen Norman Group\'s 2026 article says lean design system teams often reflect underinvestment, which brings burnout, slow delivery and maintenance debt, and advises adding real headcount as the system\'s reach grows; contributors and champions help but do not replace it. It relays zeroheight\'s finding that most system teams have two to five people. dsy1 covers staffing models for the system. (Read, Nielsen Norman Group, 2026; Relayed, from zeroheight)'
    ] },
    { id: 'dcs1-3', title: 'Working with the Chief Product Officer, the CTO and marketing', status: D, levels: [VP, C], sources: ['dcs1b', 'dcs1h', 'dcs1i', 'dcs1d'], links: [], body: [
      'McKinsey\'s 2020 article says the top team should agree clear roles that do not overlap and should avoid territorial behavior. It suggests deciding who owns each type of user insight; marketing might own segmentation while design owns user-experience expectations. Shared incentives help, such as adding customer satisfaction measures to sales-growth targets. (Read, McKinsey, 2020)',
      'pcs1-2 covers how the Chief Product Officer and the CTO split product and technology. GitLab\'s handbook has its senior director of product design work with the Chief Design Officer on how design operates, and gives design system leaders a focus on brand partnership and engineering architecture. (Read, GitLab Handbook, 2026) With the CTO, the shared ground is the design system and front-end quality; with the Chief Product Officer, it is who owns the user problem and who owns priorities. (Inferred)',
      'Paul Jun writes that brand design usually sits under marketing and product design closer to engineering, and that when the two do not work together the homepage, the product and the sales materials drift apart. (Read, Kimchi & Gabagool, 2026) The Design Council describes a role at Yota where product, communications, PR and marketing all reported to one leader. (Read, Design Council, no date shown)',
      'A Chief Design Officer and a Chief Marketing Officer can agree one brand system used in both the product and campaigns, with a named owner for each part. (Inferred)'
    ] },
    { id: 'dcs1-4', title: 'Design\'s part in the board update', status: D, levels: [VP, C], sources: ['dcs1j', 'dcs1b', 'dcs1d'], links: ['br-bd-3'], body: [
      'McKinsey\'s 2018 study found that just over half of the companies it surveyed had no objective way to assess or set targets for their design teams\' output, and that design issues often stay in middle management, with senior executives deciding on gut feel. Top-quartile companies tracked design with the same rigor as revenue and costs. (Read, McKinsey, 2018)',
      'McKinsey\'s 2020 article says only 14% of companies in its design index set quantified targets for design leaders. It advises starting with one north star metric in one of three forms (user test scores, operational metrics or financial metrics), linking each level of the experience to it, and pairing it with qualitative user insight. Single source. (Read, McKinsey, 2020)',
      'The Design Council quotes Dom Bailey saying that at board level half your time goes on aligning the company with shareholders and the board. (Relayed, Design Council, from Bailey) Blast Radius bd-3 teaches the quarterly board update itself; dms1 covers measuring design and pmb1 covers product metrics. Design\'s slot carries one target measure, its trend, the business result it links to, and any decision the board is asked to make. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'DCS1-01', lesson: 'dcs1-1', level: 'Remember', stem: 'In McKinsey\'s 2020 article, which four areas should design leaders own?',
      options: ['Customers, employees, designers and strategy', 'Brand, pricing, packaging and the retail stores', 'Tools, headcount, research and the system', 'Roadmaps, releases, defects and support tickets'], answer: 0,
      why: 'McKinsey groups design leaders\' ownership into customers, employees, designers and strategy.',
      whyNot: { 1: 'Those are marketing and merchandising areas.', 2: 'Those are budget lines, covered in dcs1-2.', 3: 'Those are product delivery concerns.' } },
    { id: 'DCS1-02', lesson: 'dcs1-1', level: 'Apply', stem: 'You are offered a Chief Design Officer role. Which question tells you most about its real scope?',
      options: ['How many designers the team plans to hire this year', 'Whether the title appears on the company\'s leadership page', 'Which disciplines, budget and decisions the role owns', 'Which design tools the team has standardized on today'], answer: 2,
      why: 'Scope varies widely under the same title, so ask what reports to the role, whether it holds a budget and what it can decide.',
      whyNot: { 0: 'Hiring plans show size and say little about authority.', 1: 'Visibility of the title says nothing about what it owns.', 3: 'Tool choice is an operating detail.' } },
    { id: 'DCS1-03', lesson: 'dcs1-1', level: 'Evaluate', stem: 'A new Chief Design Officer insists on the ideal design for every launch, delaying revenue. What does Porcini\'s view suggest?',
      options: ['Hold firm, since design quality outranks any launch date', 'Hand every launch timing call over to the Chief Product Officer', 'Judge success by design awards and peer review alone', 'Weigh the business goal; the best design can sometimes wait'], answer: 3,
      why: 'Porcini says half the job is business leadership and the best design is sometimes wrong for the business at that moment.',
      whyNot: { 0: 'That ignores the business half of the job.', 1: 'Giving up the call abandons the business leadership half.', 2: 'Awards do not show business results.' } },
    { id: 'DCS1-04', lesson: 'dcs1-2', level: 'Remember', stem: 'In User Interviews\' 2025 report, which line took the largest share of research budgets?',
      options: ['Tools and research platforms', 'Headcount for research staff', 'Recruiting and participant incentives', 'Training and conference travel'], answer: 1,
      why: 'Headcount took 32%, ahead of recruiting and incentives at about 20% and tools at 19%.',
      whyNot: { 0: 'Tools took 19%.', 2: 'Recruiting and incentives took about 20%.', 3: 'Respondents wanted more for training, which got a small share.' } },
    { id: 'DCS1-05', lesson: 'dcs1-2', level: 'Apply', stem: 'Your design system team of three is burning out as adoption doubles. What does Nielsen Norman Group\'s 2026 article advise?',
      options: ['Add real headcount as the system\'s reach grows', 'Rely on volunteer contributors to absorb the work', 'Freeze new adoption until the team catches up', 'Move the system into each product team\'s backlog'], answer: 0,
      why: 'The article says lean teams often reflect underinvestment and advises adding headcount as reach grows.',
      whyNot: { 1: 'Contributors and champions add capacity on top of the team; they do not staff it.', 2: 'Freezing adoption works against the system\'s purpose.', 3: 'Splitting ownership leaves no one maintaining the system.' } },
    { id: 'DCS1-06', lesson: 'dcs1-2', level: 'Evaluate', stem: 'A board member cites a rule that usability should get 10% of a project budget. How should you treat it?',
      options: ['As a current standard backed by many recent studies', 'As a legal floor that applies in regulated industries', 'As one 2003 source, to test against your own data', 'As a ceiling that design spending should never pass'], answer: 2,
      why: 'The figure comes from one 2003 Nielsen Norman Group article, so test it against current data.',
      whyNot: { 0: 'It is single-source and more than twenty years old.', 1: 'None of the sources ties the figure to any law.', 3: 'Nielsen expected the right share to rise.' } },
    { id: 'DCS1-07', lesson: 'dcs1-3', level: 'Apply', stem: 'Marketing and design both run customer research and reach different conclusions. What does McKinsey suggest?',
      options: ['Merge both teams into one research group under marketing', 'Let the CEO choose the stronger study each time it happens', 'Stop design research and rely on marketing\'s data alone', 'Agree who owns each type of user insight on the top team'], answer: 3,
      why: 'McKinsey says the top team should clarify who owns each type of user insight, such as segmentation and experience expectations.',
      whyNot: { 0: 'The article proposes clear ownership and says nothing of a merger.', 1: 'Case-by-case arbitration leaves the overlap in place.', 2: 'Design owns user-experience expectations in McKinsey\'s example.' } },
    { id: 'DCS1-08', lesson: 'dcs1-3', level: 'Analyze', stem: 'The homepage, the product and the sales decks look like three different companies. Which cause does Paul Jun point to?',
      options: ['Engineers skip the design system on marketing pages', 'Brand sits in marketing, product design near engineering', 'Sales teams hire their own outside design agencies for decks', 'The company keeps far too many competing brand guidelines'], answer: 1,
      why: 'Jun ties the drift between homepage, product and sales materials to brand and product design sitting apart.',
      whyNot: { 0: 'Jun does not blame engineering.', 2: 'Jun calls sales the most neglected team and names no agencies.', 3: 'Jun does not name too many guidelines as the cause.' } },
    { id: 'DCS1-09', lesson: 'dcs1-4', level: 'Apply', stem: 'You get five minutes in the quarterly board update. What does the lesson suggest design\'s slot carry?',
      options: ['A tour of the new visual identity and award entries', 'A list of every project the team shipped this quarter', 'One target measure, its trend and its business link', 'The full usability study report with its methods'], answer: 2,
      why: 'McKinsey urges one north star metric linked to results; the slot adds the trend and any decision asked.',
      whyNot: { 0: 'Awards and visuals do not give the board an objective measure.', 1: 'An activity list shows output with no link to results.', 3: 'Methods detail belongs with the team; the board needs the result.' } },
    { id: 'DCS1-10', lesson: 'dcs1-4', level: 'Understand', stem: 'Which three forms does McKinsey give for a design north star metric?',
      options: ['Awards, press mentions and social media reach', 'User test scores, operational and financial', 'Headcount, tool spend and research hours logged', 'Pixel accuracy, speed and handoff counts'], answer: 1,
      why: 'McKinsey names user test scores, operational metrics and financial metrics.',
      whyNot: { 0: 'Those are publicity measures.', 2: 'Those are inputs and costs.', 3: 'Those are production details.' } }
  ],
  cards: [
    { id: 'DCS1C-01', front: 'What design leaders own (McKinsey, 2020)', back: 'Customers, employees, designers and strategy; in one technology company, the end-to-end customer experience.' },
    { id: 'DCS1C-02', front: 'Porcini on the Chief Design Officer role', back: 'Half business leader, half design leader; the best design is sometimes the wrong call for the business at that moment.' },
    { id: 'DCS1C-03', front: 'Questions to size a Chief Design Officer role', back: 'Which disciplines report to it, whether it holds a budget, which decisions it can make or block.' },
    { id: 'DCS1C-04', front: 'Research budget split (User Interviews, 2025; 180 respondents; single source)', back: 'Headcount 32%, recruiting and incentives about 20%, tools 19%. Tools are the hardest to justify.' },
    { id: 'DCS1C-05', front: 'Design system funding (Nielsen Norman Group, 2026)', back: 'Lean teams often mean underinvestment; add real headcount as reach grows. Contributors and champions add capacity on top of dedicated headcount.' },
    { id: 'DCS1C-06', front: 'Top-team roles (McKinsey, 2020)', back: 'Clear roles that do not overlap; decide who owns each type of user insight; shared incentives.' },
    { id: 'DCS1C-07', front: 'Brand and product design (Paul Jun, 2026)', back: 'Brand usually under marketing, product design near engineering; apart, the homepage, product and sales materials drift.' },
    { id: 'DCS1C-08', front: 'Design targets (McKinsey)', back: 'Just over half had no objective way to assess design output (2018); 14% set quantified targets for design leaders (2020).' }
  ]
};
