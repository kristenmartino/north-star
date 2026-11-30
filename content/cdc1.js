// The Chief Digital Officer chair (cdc1), Chief Digital Officer lane. Phase 4a, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: the technology chairs are Blast Radius's module (om-1, linked once); the Chief Product Officer in the C-suite is pcs1;
// transformation programs are dtp1; the digital operating model is dom1.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'cdc1', lane: 'chief-digital-officer', title: 'The Chief Digital Officer chair', prefix: 'cdc1', qPrefix: 'CDC1', cPrefix: 'CDC1C' },
  sources: {
    cdc1a: ['Wikipedia, Chief digital officer (accessed Nov 29, 2026)', 'https://en.wikipedia.org/wiki/Chief_digital_officer', 'Read'],
    cdc1b: ['TechTarget, C. Hashemi-Pour, R. Karjian and L. Tucci, What is a chief digital officer? (Oct 17, 2023)', 'https://www.techtarget.com/searchcio/definition/Chief-Digital-Officer-CDO', 'Read'],
    cdc1c: ['McKinsey & Company, T. Rickards, K. Smaje and V. Sohoni, \'Transformer in chief\': the new chief digital officer (Sep 1, 2015)', 'https://www.mckinsey.com/capabilities/people-and-organization/our-insights/transformer-in-chief-the-new-chief-digital-officer', 'Read'],
    cdc1d: ['strategy+business (PwC), P. Péladeau and O. Acker, Have we reached \'peak\' chief digital officer? (Mar 26, 2019)', 'https://www.strategy-business.com/blog/Have-we-reached-peak-chief-digital-officer', 'Read'],
    cdc1e: ['World Economic Forum, M. Wade, From dazzling to departed: why Chief Digital Officers are doomed to fail (Feb 12, 2020)', 'https://www.weforum.org/stories/2020/02/chief-digital-officer-cdo-skills-tenure-fail/', 'Read'],
    cdc1f: ['McKinsey & Company, H. de la Boutetière, A. Montagner and A. Reich, Unlocking success in digital transformations (Oct 29, 2018)', 'https://www.mckinsey.com/capabilities/people-and-organization/our-insights/unlocking-success-in-digital-transformations', 'Read']
  },
  lessons: [
    { id: 'cdc1-1', title: 'What the Chief Digital Officer owns, and how it varies', status: D, levels: [VP, C], sources: ['cdc1a', 'cdc1b', 'cdc1c'], links: [], body: [
      'Wikipedia, a tertiary source, describes the Chief Digital Officer as the executive who helps a company, government body or city grow by moving traditional operations onto digital ones with online technology and data, often owning digital customer experiences at every touchpoint. It calls the responsibilities still evolving and says the board or another governing body sets them. (Read, Wikipedia)',
      'TechTarget lists the work as leading transformation, setting digital strategy with cross-functional partners, breaking down data silos, monetizing data, building fact-based measures of digital return, and supporting new products and services. It says the first wave of holders often came from marketing, sales or customer service, and that a deep technical background is not required. (Read, TechTarget, 2023)',
      'McKinsey\'s 2015 article, written with Russell Reynolds Associates, calls the role a "transformer in chief" and gives it five areas: strategy, customers, agility and speed, networks of partners and internal functions, and execution, which includes quick wins, success metrics and a digital P&L. (Read, McKinsey, 2015)',
      'The same title covers very different jobs. In a retailer it may run e-commerce and the customer journey with its own P&L; in an industrial firm, data and connected products; in government, service redesign. To size a role, ask which revenue or services it runs, which teams report to it, and whether it holds a budget. (Inferred)'
    ] },
    { id: 'cdc1-2', title: 'Reporting lines and what they signal', status: D, levels: [VP, C], sources: ['cdc1b', 'cdc1c', 'cdc1d'], links: [], body: [
      'TechTarget says the reporting line varies: to the CEO or COO when the role drives the company\'s digital future, to the CFO when it brings technology into financial services, to the CTO when technical product decisions are central, to the CIO when the work is mainly IT processes, and to the Chief Marketing Officer when it centers on buying patterns and customer experience. It relays experts who say the role\'s authority should at least match other C-suite members. (Read, TechTarget, 2023; Relayed, from the experts it cites)',
      'Strategy&\'s study of the 2,500 largest listed companies found 54% of Chief Digital Officers had board-level status in 2018, up from 40% in 2016. By 2018, holders from technology backgrounds rose to 41% and those from market-facing roles fell to 18%. Single source; the publisher, PwC, sells this kind of advice. (Read, strategy+business, 2019)',
      'McKinsey\'s 2015 article names no reporting line. It has the Chief Digital Officer working closely with the CEO, the CIO, business-unit heads and the CFO, and taking an active part in strategy. (Read, McKinsey, 2015)',
      'The reporting line signals the mandate. A line to the CEO fits a mandate to change the business model; a line to the CIO or CTO usually narrows the job to technology delivery; a line to the Chief Marketing Officer narrows it to customer channels. Check that the line matches the mandate the company describes. (Inferred)'
    ] },
    { id: 'cdc1-3', title: 'Overlap with the CIO, the CTO, the Chief Product Officer and the Chief Marketing Officer', status: D, levels: [VP, C], sources: ['cdc1b', 'cdc1c'], links: ['br-om-1'], body: [
      'TechTarget describes the CIO as traditionally running internal IT infrastructure and services, the CTO as tracking emerging technology and setting how it improves products and services, and the Chief Digital Officer as the outward-facing role focused on digital advantage and customer experience. It notes the roles increasingly blur and that titles are combined depending on industry and size. Blast Radius om-1 covers who owns what among the technology chairs. (Read, TechTarget, 2023)',
      'McKinsey\'s 2015 article treats the CIO as the closest partner, with one example in which the Chief Digital Officer and the CIO split the IT budget and project approval. It has the role work with marketing and IT leadership on the customer journey. (Read, McKinsey, 2015)',
      'With the Chief Product Officer, the shared ground is the digital product: decide who owns the customer-facing roadmap and who owns changing the business around it. With the Chief Marketing Officer, it is digital channels and customer data: decide who owns acquisition spend and who owns the experience after the click. Write each split down with one named owner per decision. (Inferred)'
    ] },
    { id: 'cdc1-4', title: 'When the role should end or fold into another', status: D, levels: [VP, C], sources: ['cdc1d', 'cdc1c', 'cdc1f', 'cdc1e', 'cdc1a'], links: [], body: [
      'Strategy& found that new Chief Digital Officer posts among the 2,500 largest listed companies fell from 160 in 2016 to 54 in 2018, that 21% of those companies had the role, and that a third of posts turned over in 2018. The authors predict the role will disappear once transformation becomes the job of every executive, and say companies are not there yet. Single source. (Read, strategy+business, 2019)',
      'McKinsey\'s 2015 article frames success the same way: a well-run digital company would not need the role. McKinsey\'s 2018 online survey of 1,793 respondents found that engaging a Chief Digital Officer raised the self-rated odds of transformation success 1.6 times. (Read, McKinsey, 2015 and 2018)',
      'Michael Wade of IMD reports an average tenure of 31 months, the shortest in the C-suite, from his own research; the page gives no sample, and his account of why the role fails is his argument. He argues holders fail because the organization sets them up to fail, through silos, business heads who run their own investments, and fear of change, and he describes a slide from early buzz to a team cut back or absorbed into IT. (Read, World Economic Forum, 2020)',
      'Set the end condition when you create the role. Fold it into the line, the CEO\'s team or a combined digital and information role (Wikipedia notes the title chief digital information officer) once line leaders run digital revenue and operations, shared platforms have permanent owners, and transformation measures sit in normal business reviews. Keep the role until those owners are in place. (Inferred, with the title Read on Wikipedia)'
    ] }
  ],
  questions: [
    { id: 'CDC1-01', lesson: 'cdc1-1', level: 'Remember', stem: 'According to TechTarget, where did the first wave of Chief Digital Officers often come from?',
      options: ['Marketing, sales or customer service roles', 'Enterprise architecture and IT infrastructure', 'Finance, audit and the corporate controller\'s office', 'Software engineering and platform teams'], answer: 0,
      why: 'TechTarget says the first wave often came from marketing, sales or customer service.',
      whyNot: { 1: 'TechTarget says a deep technical background is not required and names market-facing roles.', 2: 'Finance is not named as a source of the first wave.', 3: 'Engineering is not named as a source of the first wave.' } },
    { id: 'CDC1-02', lesson: 'cdc1-1', level: 'Apply', stem: 'A retailer and a utility both advertise a Chief Digital Officer opening. What should you check first to compare them?',
      options: ['Whether each title sits on the executive committee page', 'Which revenue, teams and budget each role controls', 'How many digital channels each company runs today', 'Which cloud provider each company has standardized on'], answer: 1,
      why: 'The same title covers very different jobs, so size each role by the revenue or services it runs, the teams that report to it and its budget.',
      whyNot: { 0: 'Visibility of the title says little about what it owns.', 2: 'Channel count describes the company and says little about the role.', 3: 'Cloud choice is a technology detail.' } },
    { id: 'CDC1-03', lesson: 'cdc1-1', level: 'Understand', stem: 'Which five areas does McKinsey\'s 2015 article give the Chief Digital Officer?',
      options: ['Infrastructure, security, help desk, licensing, data centers', 'Brand, pricing, promotion, packaging and retail placement', 'Strategy, customers, agility and speed, networks, execution', 'Hiring, training, payroll, benefits and performance review'], answer: 2,
      why: 'McKinsey names strategy, customers, agility and speed, networks, and execution.',
      whyNot: { 0: 'Those are internal IT operations.', 1: 'Those are marketing mix areas.', 3: 'Those are HR processes.' } },
    { id: 'CDC1-04', lesson: 'cdc1-2', level: 'Remember', stem: 'Per TechTarget, when does a Chief Digital Officer most fit reporting to the CEO or COO?',
      options: ['When the work is mainly about internal IT processes', 'When the focus is buying patterns and the customer', 'When technical product decisions are the core of the job', 'When the role drives the company\'s digital future'], answer: 3,
      why: 'TechTarget ties the CEO or COO line to a role that drives the company\'s digital future.',
      whyNot: { 0: 'That fits a line to the CIO.', 1: 'That fits a line to the Chief Marketing Officer.', 2: 'That fits a line to the CTO.' } },
    { id: 'CDC1-05', lesson: 'cdc1-2', level: 'Apply', stem: 'A bank hires a Chief Digital Officer to change its business model, reporting to the CIO. What does the lesson flag?',
      options: ['The line usually narrows it to technology delivery', 'The line is ideal, since the CIO owns all the data', 'The line matters little once the budget is approved', 'The line should move to the Chief Marketing Officer'], answer: 0,
      why: 'The lesson says a CIO or CTO line usually narrows the job to technology delivery, which does not match a business-model mandate.',
      whyNot: { 1: 'Data ownership does not give the CIO line a business-model mandate.', 2: 'The lesson treats the line as a signal of the mandate.', 3: 'A marketing line narrows the job to customer channels.' } },
    { id: 'CDC1-06', lesson: 'cdc1-2', level: 'Analyze', stem: 'Strategy&\'s 2018 data show which shift in where Chief Digital Officers came from?',
      options: ['More from marketing, fewer from strategy or consulting', 'More from technology, fewer from market-facing roles', 'More promoted from inside, fewer hired from outside', 'More from finance, fewer from technology and IT roles'], answer: 1,
      why: 'Technology backgrounds rose to 41% and market-facing backgrounds fell to 18%.',
      whyNot: { 0: 'Market-facing backgrounds fell and strategy or consulting rose.', 2: 'The study as summarized reports backgrounds only and gives no inside or outside split.', 3: 'Technology backgrounds rose.' } },
    { id: 'CDC1-07', lesson: 'cdc1-3', level: 'Understand', stem: 'How does TechTarget distinguish the Chief Digital Officer from the CIO?',
      options: ['It runs the company\'s internal infrastructure and IT services', 'It tracks emerging technology for the product line', 'It faces outward, toward customers and digital advantage', 'It owns the security program and the data centers'], answer: 2,
      why: 'TechTarget calls the Chief Digital Officer the outward-facing role, focused on digital advantage and customer experience.',
      whyNot: { 0: 'That is how TechTarget describes the CIO.', 1: 'That is closer to how TechTarget describes the CTO.', 3: 'TechTarget does not give the role security or data centers.' } },
    { id: 'CDC1-08', lesson: 'cdc1-3', level: 'Apply', stem: 'The Chief Digital Officer and the Chief Marketing Officer both claim the mobile app\'s acquisition budget. What does the lesson recommend?',
      options: ['Split the budget evenly between the two leaders', 'Let the CIO arbitrate, since IT runs the app', 'Move the app under the Chief Product Officer', 'Write down one named owner for each decision'], answer: 3,
      why: 'The lesson recommends writing each split down with one named owner per decision, such as acquisition spend and the experience after the click.',
      whyNot: { 0: 'An even split leaves both owning the same decision.', 1: 'Running the app does not settle who owns acquisition spend.', 2: 'Moving the app adds a third claimant without naming an owner.' } },
    { id: 'CDC1-09', lesson: 'cdc1-4', level: 'Evaluate', stem: 'Line leaders now run digital revenue and the platforms have permanent owners. What does the lesson suggest for the Chief Digital Officer role?',
      options: ['Fold it into the line, the CEO\'s team or a combined role', 'Expand it to own every line leader\'s digital budget', 'Keep it as a standing check on the line leaders', 'Rename it and keep the team as an innovation lab'], answer: 0,
      why: 'Once line leaders run digital work and platforms have owners, the lesson suggests folding the role in, as Strategy& and McKinsey both expect.',
      whyNot: { 1: 'That reverses the move to line ownership.', 2: 'The sources expect the role to end once the work is in the line.', 3: 'A new name leaves the same separate team in place.' } },
    { id: 'CDC1-10', lesson: 'cdc1-4', level: 'Understand', stem: 'Why does Michael Wade say Chief Digital Officers so often fail?',
      options: ['Most holders lack the needed technical background', 'The organization sets them up to fail', 'Boards cut their budgets within the first year', 'They are usually promoted too early from IT'], answer: 1,
      why: 'Wade says holders are generally competent and fail because they are set up to fail: silos, business heads running their own investments, and fear of change.',
      whyNot: { 0: 'Wade calls holders competent and experienced.', 2: 'Wade does not name first-year budget cuts.', 3: 'Wade reports most are hired from outside.' } }
  ],
  cards: [
    { id: 'CDC1C-01', front: 'Chief Digital Officer (Wikipedia, tertiary)', back: 'Helps an organization grow by moving traditional operations onto digital ones with technology and data; often owns digital customer experiences; scope set by the board.' },
    { id: 'CDC1C-02', front: 'Chief Digital Officer work (TechTarget, 2023)', back: 'Transformation, digital strategy, data silos, data monetization, measures of digital return, new products. First wave often from marketing, sales or customer service.' },
    { id: 'CDC1C-03', front: 'McKinsey\'s five areas for the role (2015)', back: 'Strategy, customers, agility and speed, networks, execution (quick wins, success metrics, a digital P&L).' },
    { id: 'CDC1C-04', front: 'Reporting lines (TechTarget, 2023)', back: 'CEO or COO for the company\'s digital future; CFO for financial services; CTO for technical product; CIO for IT processes; Chief Marketing Officer for customer experience.' },
    { id: 'CDC1C-05', front: 'Status and backgrounds (Strategy&, 2,500 largest listed companies; single source)', back: '54% with board-level status in 2018, up from 40% in 2016. Technology backgrounds 41%, market-facing 18%.' },
    { id: 'CDC1C-06', front: 'CIO, CTO and Chief Digital Officer (TechTarget)', back: 'CIO: internal IT. CTO: emerging technology for products. Chief Digital Officer: outward-facing, customer experience and digital advantage. Roles blur; titles get combined.' },
    { id: 'CDC1C-07', front: 'Peak Chief Digital Officer (Strategy&, 2019)', back: 'New posts fell from 160 (2016) to 54 (2018); 21% of companies had one. Predicted to disappear once transformation is every executive\'s job.' },
    { id: 'CDC1C-08', front: 'Wade on failure (World Economic Forum, 2020)', back: 'Average tenure 31 months (his research, no sample shown). Set up to fail: silos, business heads running their own investments, fear of change.' }
  ]
};
