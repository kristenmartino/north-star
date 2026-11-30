// The digital operating model (dom1), Chief Digital Officer lane. Phase 4a, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: funding persistent product teams is pom1-6; empowered product teams are pom1-2; who owns what among the
// technology chairs is cdc1 and Blast Radius om-1; operating model shapes are Blast Radius om-2 (linked once).
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'dom1', lane: 'chief-digital-officer', title: 'The digital operating model', prefix: 'dom1', qPrefix: 'DOM1', cPrefix: 'DOM1C' },
  sources: {
    dom1a: ['McKinsey Quarterly, E. Lamarre, K. Smaje and R. Zemmel, Rewired to outcompete (Jun 20, 2023)', 'https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/rewired-to-outcompete', 'Read'],
    dom1b: ['McKinsey Digital, Rewired and running ahead: digital and AI leaders are leaving the rest behind (Jan 12, 2024)', 'https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/rewired-and-running-ahead-digital-and-ai-leaders-are-leaving-the-rest-behind', 'Read'],
    dom1c: ['GOV.UK Service Manual, What each role does in a service team (updated Nov 6, 2023)', 'https://www.gov.uk/service-manual/the-team/what-each-role-does-in-service-team', 'Read'],
    dom1d: ['Team Topologies, Key concepts (no date shown)', 'https://teamtopologies.com/key-concepts', 'Read'],
    dom1e: ['McKinsey Digital, V. Bérubé, C. Dujardin, G. Kudar, E. Lamarre and others, Digital transformations: the five talent factors that matter most (Jan 5, 2023)', 'https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/digital-transformations-the-five-talent-factors-that-matter-most', 'Read'],
    dom1f: ['GOV.UK, Central Digital and Data Office, Transforming for a digital future: 2022 to 2025 roadmap for digital and data (updated Nov 29, 2023)', 'https://www.gov.uk/government/publications/roadmap-for-digital-and-data-2022-to-2025/transforming-for-a-digital-future-2022-to-2025-roadmap-for-digital-and-data', 'Read'],
    dom1g: ['Defra digital blog, D. Thomas, Let\'s fund teams, not projects (Sep 19, 2017)', 'https://defradigital.blog.gov.uk/2017/09/19/lets-fund-teams-not-projects/', 'Read'],
    dom1h: ['HM Treasury and the Central Digital and Data Office, Agile digital and IT projects: clarification of business case guidance (updated Aug 28, 2024)', 'https://www.gov.uk/government/publications/agile-digital-and-it-projects-clarification-of-business-case-guidance/agile-digital-and-it-projects-clarification-of-business-case-guidance', 'Read'],
    dom1i: ['McKinsey Digital blog, E. Eizenman, N. Khan and C. Schrey, How digital is changing leadership roles and responsibilities (Mar 20, 2017)', 'https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/digital-blog/how-digital-is-changing-leadership-roles-and-responsibilities', 'Read'],
    dom1j: ['MIT CISR, P. Weill and S. Woerner, Top-performing CIOs in the digital era (May 19, 2016; abstract only)', 'https://dspace.mit.edu/entities/publication/7ab5dcbc-e640-4c14-9a4e-39de586d1530', 'Read'],
    dom1k: ['Wikipedia, Chief digital officer (accessed Nov 29, 2026)', 'https://en.wikipedia.org/wiki/Chief_digital_officer', 'Read'],
    dom1l: ['AWS Enterprise Strategy blog, P. Le-Brun, Four anti-patterns when establishing centres of excellence (Sep 28, 2020)', 'https://aws.amazon.com/blogs/enterprise-strategy/centres-of-excellence-untangling-desires-from-reality', 'Read'],
    dom1m: ['Wikipedia, Center of excellence (accessed Nov 29, 2026)', 'https://en.wikipedia.org/wiki/Center_of_excellence', 'Read']
  },
  lessons: [
    { id: 'dom1-1', title: 'Product and platform teams outside the product org', status: D, levels: [DIR, VP, C], sources: ['dom1a', 'dom1b', 'dom1c', 'dom1d'], links: [], body: [
      'McKinsey\'s 2023 Rewired article describes three ways to organize digital teams: a digital factory of roughly 20 to 50 pods, which typically takes 12 to 18 months to become fully operational; a product and platform model with a few hundred pods, or thousands at large firms; and enterprise-wide agile. Its 2024 survey article says digital leaders run hundreds of cross-functional teams that work on products (customer-facing offerings) and platforms (back-end technology and data). McKinsey sells transformation work, and these figures come from its own data. (Read, McKinsey, 2023 and 2024)',
      'The GOV.UK Service Manual lists the roles a service team must have, inside the team or available to it: product manager, service owner, delivery manager, user researcher, content designer, designer and developer. Depending on size and complexity, it adds roles such as performance analyst, technical architect and business analyst. (Read, GOV.UK Service Manual, updated 2023)',
      'Team Topologies names four team types: stream-aligned, enabling, complicated subsystem and platform. It describes a platform team as one that provides an internal product to speed up stream-aligned teams by removing complexity from their work. (Read, Team Topologies, no date shown)',
      'Many teams a Chief Digital Officer sponsors sit in business units, operations or customer service, outside the Chief Product Officer\'s org. Each still needs a named owner from the business, a clear customer (outside users, or the internal teams a platform serves) and measures of its own. pom1-2 covers empowered product teams inside the product org. (Inferred)'
    ] },
    { id: 'dom1-2', title: 'Digital and data talent', status: D, levels: [DIR, VP, C], sources: ['dom1e', 'dom1a', 'dom1f'], links: [], body: [
      'McKinsey\'s 2023 review of more than 30 large transformations from the previous three years gives five talent factors: hire senior digital leaders first; rethink the offer to digital talent; hire internally while keeping a high technical bar; build a learning and development program; and balance quick wins against long-term capability, using contractors with care. It sets a target of 60% to 80% internal talent. In one example, a mining company cut its external staffing from 70% to 50% to 20% over about 18 months. (Read, McKinsey, 2023)',
      'The Rewired article targets 70% to 80% of digital talent in-house, a talent "diamond" with more experienced technologists and fewer novices, and at least four engineers per manager. Both in-house ranges come from McKinsey, which sells transformation work; no independent second source was found. (Read, McKinsey, 2023)',
      'UK government\'s 2022 to 2025 roadmap sets talent targets across a whole organization: digital and data vacancies below 10% of the profession\'s headcount with a 30-day average time to hire, at least 2,500 new entrants through apprenticeships and early-career programs, the profession at 6% or more of the Civil Service, and over 90% of senior civil servants trained in digital and data essentials. It reports that the profession grew 19% between April 2022 and April 2023. (Read, GOV.UK roadmap, updated 2023)',
      'A Chief Digital Officer\'s talent plan names the senior hires first, sets an internal share with a dated path off contractors, and trains business leaders as well as technologists. (Inferred)'
    ] },
    { id: 'dom1-3', title: 'Funding persistent teams beyond the product org', status: D, levels: [VP, C], sources: ['dom1g', 'dom1f', 'dom1h'], links: [], body: [
      'pom1-6 covers funding stable product teams for the Chief Product Officer. Digital teams in business units and government face the same problem. A 2017 Defra digital blog post lists the costs of project funding: a fixed length and budget, a trip back to the approvals board for each scope change, plans out of date within weeks, and no account of what it costs to stop a team. It proposes funding teams with a pipeline of work and moving the approvals board to strategy: ordering the pipeline and deciding when to scale up or start new teams. (Read, Defra digital blog, 2017)',
      'UK government\'s roadmap says its funding structures and ways of working do not support agile delivery. It commits the Treasury and the Central Digital and Data Office to trial new approaches to business cases and impact tracking with four departments first. (Read, GOV.UK roadmap, updated 2023)',
      'The Treasury\'s 2024 guidance for agile digital projects asks business cases to focus on user needs, business outcomes, costs and milestones. After sign-off it generally releases funding in tranches, with reviews agreed in advance at delivery milestones or on a schedule, such as every six months. In Beta and Live, teams report progress through service demonstrations. (Read, HM Treasury and Central Digital and Data Office, 2024)',
      'Outside the product org, a Chief Digital Officer usually funds teams through business-unit budgets. One workable pattern: a standing team cost agreed with the unit\'s finance lead, tranches released against outcomes at set reviews, and a board that orders the pipeline. (Inferred)'
    ] },
    { id: 'dom1-4', title: 'Working with the CIO and the CTO', status: D, levels: [VP, C], sources: ['dom1i', 'dom1j', 'dom1k'], links: ['br-om-2'], body: [
      'McKinsey\'s 2017 article says companies averaged close to two C-level digital leaders, and some had six or more. In its survey of more than 700 executives, about a third could not say which leader owned most digital and technology functions, such as application development and infrastructure operations. It warns that new digital roles added without an aligned operating model can increase confusion and power struggles, and that appointing a Chief Digital Officer does not by itself improve delivery. (Read, McKinsey, 2017)',
      'Wikipedia, a tertiary source, says the Chief Digital Officer role may have grown out of the CIO role, and relays PwC research that 21% of large public companies had the role by 2020, with growth slowing. (Read, Wikipedia; Relayed, from PwC, 2020) MIT CISR\'s 2016 study found that CIOs at top-performing firms spent more time with external customers, focused on innovation, engaged deeply with the executive committee and opened their systems for internal and external use. (Read, MIT CISR, 2016, abstract)',
      'Blast Radius om-2 compares centralized, decentralized, hybrid and hub-and-spoke shapes, and cdc1 covers what each chair owns. In practice, the Chief Digital Officer, the CIO and the CTO write down who owns customer-facing digital products, shared platforms, infrastructure and data, and which decisions each can make or block, and they revisit it as teams move. (Inferred)'
    ] },
    { id: 'dom1-5', title: 'Centers of excellence and when to dissolve them', status: D, levels: [DIR, VP, C], sources: ['dom1l', 'dom1d', 'dom1m'], links: [], body: [
      'Wikipedia describes a center of excellence as a team or entity that provides leadership, best practices, research, support or training for a focus area, and notes that the term means different things in different settings. (Read, Wikipedia)',
      'Phil Le-Brun of AWS, which sells cloud services, describes a center of excellence as a small central group of experts that helps an organization adopt a new technology, partly as an educator, and meant as a transitional structure. He names four failure patterns: it sits on the critical path and teams wait for it; it takes on product work or turns into a gatekeeper; leaders use it to push their own preferences; and it is staffed from one function or for technical skill alone. He suggests judging it by how many teams become self-sufficient, how often it sits on the critical path and how widely its output is adopted, and says that at some stage of maturity it may no longer be needed. (Read, AWS Enterprise Strategy blog, 2020)',
      'Team Topologies describes enabling teams that boost skills in other teams for a time and then move on. (Read, Team Topologies, no date shown)',
      'Set the exit test when the center is created, for example the share of teams working without its help and the number of its approvals on the critical path. When most teams pass, fold its standards into a platform team and return its experts to product teams. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'DOM1-01', lesson: 'dom1-1', level: 'Remember', stem: 'Which three models for organizing digital teams does McKinsey\'s 2023 Rewired article describe?',
      options: ['Digital factory, product and platform, enterprise-wide agile', 'Shared services, outsourcing and offshore delivery centers', 'Waterfall programs, matrix teams and program steering committees', 'Innovation lab, venture studio and corporate accelerator'], answer: 0,
      why: 'The article names the digital factory, the product and platform model and enterprise-wide agile.',
      whyNot: { 1: 'Those are sourcing choices, outside the article\'s three models.', 2: 'Those are older program structures the article does not list.', 3: 'Those are innovation vehicles, outside the three models.' } },
    { id: 'DOM1-02', lesson: 'dom1-1', level: 'Apply', stem: 'A business unit wants its own digital team for a claims service. Which roles does the GOV.UK Service Manual require?',
      options: ['A project manager, business analysts and an outside vendor', 'Developers and testers only, with the design work done afterward', 'Product, service owner, delivery, research, content, design, dev', 'An architect and a data scientist, adding others later on'], answer: 2,
      why: 'The manual lists product manager, service owner, delivery manager, user researcher, content designer, designer and developer.',
      whyNot: { 0: 'The manual lists business analyst as an optional role and names no vendor.', 1: 'Design and research roles are on the required list from the start.', 3: 'Architect is an optional role; data scientist is not on the page.' } },
    { id: 'DOM1-03', lesson: 'dom1-1', level: 'Apply', stem: 'Ten customer-facing teams each build their own login and data pipelines. Which Team Topologies team type fits the problem?',
      options: ['An enabling team that trains each of the ten teams', 'A platform team providing an internal product they all use', 'A complicated subsystem team for every customer journey', 'A new stream-aligned team assigned to each separate pipeline'], answer: 1,
      why: 'A platform team provides an internal product that removes complexity for stream-aligned teams.',
      whyNot: { 0: 'Enabling teams lift skills for a time; the teams would still each build the same parts.', 2: 'Complicated subsystem teams own one hard component, one team for that part.', 3: 'More stream-aligned teams repeat the duplication.' } },
    { id: 'DOM1-04', lesson: 'dom1-2', level: 'Apply', stem: 'A new Chief Digital Officer plans to hire 200 engineers before naming any senior digital leaders. Which McKinsey factor is skipped?',
      options: ['Building a learning and development program', 'Keeping a high technical bar for internal hires', 'Rethinking the offer made to digital talent', 'Hiring senior digital leaders before the rest'], answer: 3,
      why: 'McKinsey\'s first factor is to hire senior digital leaders first.',
      whyNot: { 0: 'Training matters but comes after the leaders are in place.', 1: 'The plan does not say the bar is low.', 2: 'The plan says nothing about the offer to candidates.' } },
    { id: 'DOM1-05', lesson: 'dom1-2', level: 'Remember', stem: 'What internal share of digital talent does McKinsey\'s 2023 five-factor article set as a target?',
      options: ['20% to 30%, with the rest from vendors', '60% to 80%, with contractors used with care', '90% to 100%, with no contractors used at all', 'Around 50%, split evenly with partners'], answer: 1,
      why: 'The article targets 60% to 80% internal talent and advises using contractors with care.',
      whyNot: { 0: 'That is closer to the external share in the Rewired article.', 2: 'The article keeps contractors for some needs.', 3: 'The article sets no even split.' } },
    { id: 'DOM1-06', lesson: 'dom1-2', level: 'Apply', stem: 'Seventy percent of a company\'s digital staff are contractors. Which approach fits McKinsey\'s example?',
      options: ['Replace all contractors within one quarter', 'Keep the mix, since contractors are more productive', 'Cut external staffing in steps over about 18 months', 'Move all digital work to one outsourcing partner'], answer: 2,
      why: 'In McKinsey\'s example a mining company cut external staffing from 70% to 50% to 20% over about 18 months.',
      whyNot: { 0: 'The example moved in steps over a year and a half.', 1: 'The article targets a mostly internal workforce.', 3: 'Outsourcing raises the external share.' } },
    { id: 'DOM1-07', lesson: 'dom1-3', level: 'Apply', stem: 'An approvals board must re-approve every scope change for a business unit\'s digital team. What does the Defra post propose?',
      options: ['Fund the team with a pipeline; the board orders it', 'Write a more detailed plan so scope changes become rare', 'Add a second approvals board to share the review load', 'Freeze the scope at the start and defer new requests'], answer: 0,
      why: 'The post proposes funding teams with a pipeline of work and moving the board to strategy, ordering that pipeline.',
      whyNot: { 1: 'The post says plans go out of date within weeks.', 2: 'More boards add the same delay the post describes.', 3: 'Fixed scope is the project model the post criticizes.' } },
    { id: 'DOM1-08', lesson: 'dom1-3', level: 'Understand', stem: 'After sign-off, how does the Treasury\'s 2024 agile guidance usually release funding for a digital project?',
      options: ['All at once for the full life of the project', 'Every year, through the annual budget round only', 'Only after the service reaches Live and shows benefits', 'In tranches, with reviews agreed in advance'], answer: 3,
      why: 'The guidance releases funding in tranches, with reviews set in advance at milestones or on a schedule.',
      whyNot: { 0: 'The guidance splits funding into tranches.', 1: 'Reviews can follow milestones or run every six months.', 2: 'Funding is released through Beta, before Live.' } },
    { id: 'DOM1-09', lesson: 'dom1-4', level: 'Analyze', stem: 'After a Chief Digital Officer joins beside the CIO and CTO, managers cannot say who owns app development. What does McKinsey warn can increase confusion and power struggles?',
      options: ['Too few digital leaders on the executive committee', 'New roles added without an aligned operating model', 'A CIO who spends too much time with customers', 'A board that reviews digital work too often'], answer: 1,
      why: 'McKinsey warns that new digital roles without an aligned operating model add confusion and power struggles.',
      whyNot: { 0: 'The article says companies already average close to two such leaders.', 2: 'MIT CISR links customer time with top-performing CIOs.', 3: 'The article does not discuss board review frequency.' } },
    { id: 'DOM1-10', lesson: 'dom1-4', level: 'Remember', stem: 'Which practice did MIT CISR find among CIOs at top-performing firms in its 2016 study?',
      options: ['Avoiding direct contact with external customers', 'Running every system inside the company only', 'Opening systems for internal and external use', 'Handing all innovation work to business units'], answer: 2,
      why: 'Top-performing CIOs opened their systems for internal and external use, among four practices.',
      whyNot: { 0: 'They spent more time with external customers.', 1: 'They opened systems to outside use as well.', 3: 'They focused intensely on innovation themselves.' } },
    { id: 'DOM1-11', lesson: 'dom1-5', level: 'Apply', stem: 'Teams wait three weeks for the AI center of excellence to approve each model. Which Le-Brun failure pattern is this?',
      options: ['The center sits on the teams\' critical path', 'The center is staffed from too many functions', 'The center teaches too much and builds too little', 'The center has too little senior attention'], answer: 0,
      why: 'Le-Brun names a center on the critical path, with teams waiting for it, as a failure pattern.',
      whyNot: { 1: 'His staffing failure is one function or technical skill alone.', 2: 'He wants the center to teach; taking on product work is a failure.', 3: 'His pattern about leaders is pushing their own preferences.' } },
    { id: 'DOM1-12', lesson: 'dom1-5', level: 'Evaluate', stem: 'The board asks how you will know the center of excellence can be dissolved. Which measure fits Le-Brun\'s advice?',
      options: ['The number of standards the center has published', 'The center\'s headcount compared with last year', 'The count of reviews the center completed on time', 'How many teams now work without the center\'s help'], answer: 3,
      why: 'Le-Brun suggests judging the center by how many teams become self-sufficient.',
      whyNot: { 0: 'Output volume does not show whether teams still need it.', 1: 'Headcount measures size.', 2: 'Reviews completed point to a center on the critical path.' } }
  ],
  cards: [
    { id: 'DOM1C-01', front: 'Three digital organizing models (McKinsey, 2023)', back: 'Digital factory (about 20 to 50 pods), product and platform (hundreds of pods), enterprise-wide agile.' },
    { id: 'DOM1C-02', front: 'Required service team roles (GOV.UK Service Manual)', back: 'Product manager, service owner, delivery manager, user researcher, content designer, designer, developer.' },
    { id: 'DOM1C-03', front: 'Platform team (Team Topologies)', back: 'Provides an internal product that speeds up stream-aligned teams by removing complexity.' },
    { id: 'DOM1C-04', front: 'Five talent factors (McKinsey, 2023)', back: 'Senior leaders first; a better offer to digital talent; internal hiring with a high bar; a learning program; quick wins balanced with capability, contractors used with care.' },
    { id: 'DOM1C-05', front: 'In-house digital talent targets (McKinsey only)', back: '60% to 80% internal (five factors, 2023); 70% to 80% in-house (Rewired, 2023). One firm, which sells this work.' },
    { id: 'DOM1C-06', front: 'Why fund teams (Defra digital blog, 2017)', back: 'Projects end on a date, need re-approval for scope changes and ignore what it costs to stop a team. Fund teams with a pipeline; the board orders it.' },
    { id: 'DOM1C-07', front: 'Agile funding in UK government (Treasury, 2024)', back: 'Business case on user needs, outcomes, costs and milestones; funding in tranches; reviews agreed in advance.' },
    { id: 'DOM1C-08', front: 'Digital leadership sprawl (McKinsey, 2017)', back: 'Close to two C-level digital leaders on average; about a third of 700+ executives could not say who owned most digital functions.' },
    { id: 'DOM1C-09', front: 'Center of excellence failure patterns (Le-Brun, AWS, 2020)', back: 'On the critical path; doing product work or gatekeeping; pushing leaders\' preferences; staffed from one function or for technical skill alone.' },
    { id: 'DOM1C-10', front: 'When a center of excellence is done', back: 'Judge it by teams that are self-sufficient, time on the critical path and adoption of its output; fold standards into a platform team.' }
  ]
};
