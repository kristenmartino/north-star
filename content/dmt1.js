// Measuring transformation (dmt1), Chief Digital Officer lane. Phase 4a, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: leading and lagging measures for a product are pmb1-3; metric formulas live in Dry Run; board
// communication is Blast Radius's module (bd-3, linked once); change models are Blast Radius pc-3 and pc-4.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'dmt1', lane: 'chief-digital-officer', title: 'Measuring transformation', prefix: 'dmt1', qPrefix: 'DMT1', cPrefix: 'DMT1C' },
  sources: {
    dmt1a: ['BCG, P. Forth, T. Reichert, R. de Laubier and S. Chakraborty, Flipping the odds of digital transformation success (Oct 29, 2020)', 'https://www.bcg.com/publications/2020/increasing-odds-of-success-in-digital-transformation', 'Read'],
    dmt1b: ['McKinsey Global Survey, Unlocking success in digital transformations (Oct 29, 2018)', 'https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/unlocking-success-in-digital-transformations', 'Read'],
    dmt1c: ['Infrastructure and Projects Authority, Guide for effective benefits management in major projects (Oct 2017; copy hosted by APM)', 'https://apm.org.uk/media/5csnk4oe/guideforeffectivebenefitsmanagementinmajorprojects.pdf', 'Read'],
    dmt1d: ['National Audit Office, Lessons learned: delivering value from government investment in major projects (Feb 23, 2024)', 'https://www.nao.org.uk/wp-content/uploads/2024/02/delivering-value-from-government-investment.pdf', 'Read'],
    dmt1e: ['McKinsey Quarterly, E. Lamarre, K. Smaje and R. Zemmel, Rewired to outcompete (Jun 20, 2023)', 'https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/rewired-to-outcompete', 'Read'],
    dmt1f: ['McKinsey Digital, Rewired and running ahead: digital and AI leaders are leaving the rest behind (Jan 12, 2024)', 'https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/rewired-and-running-ahead-digital-and-ai-leaders-are-leaving-the-rest-behind', 'Read'],
    dmt1g: ['Prosci, A. Horlick, Metrics for measuring change management (updated Nov 24, 2026)', 'https://www.prosci.com/blog/metrics-for-measuring-change-management', 'Read'],
    dmt1h: ['GOV.UK Service Manual, Data you must publish (updated Apr 6, 2021)', 'https://www.gov.uk/service-manual/measuring-success/data-you-must-publish', 'Read'],
    dmt1i: ['MIT CISR, P. Weill and S. Woerner, Working with your board on digital disruption? (Apr 16, 2015)', 'https://cisr.mit.edu/publication/2015_0401_BoardsDigitalDisruption_WeillWoerner', 'Read'],
    dmt1j: ['MIT CISR, P. Weill, S. Woerner, J. Banner and J. Moore, Digitally savvy boards: AI update (Mar 20, 2025; abstract only)', 'https://dspace.mit.edu/entities/publication/0e6d6f59-c303-4812-9e96-330e6e77638b', 'Read'],
    dmt1k: ['GOV.UK, Central Digital and Data Office, Transforming for a digital future: 2022 to 2025 roadmap for digital and data (updated Nov 29, 2023)', 'https://www.gov.uk/government/publications/roadmap-for-digital-and-data-2022-to-2025/transforming-for-a-digital-future-2022-to-2025-roadmap-for-digital-and-data', 'Read']
  },
  lessons: [
    { id: 'dmt1-1', title: 'Leading and lagging measures of transformation', status: D, levels: [VP, C], sources: ['dmt1c', 'dmt1a', 'dmt1b', 'dmt1e'], links: [], body: [
      'pmb1-3 covers leading and lagging measures for a product. For a transformation, the Infrastructure and Projects Authority\'s 2017 benefits guide advises using lead indicators where practical: they are harder to measure but easier to influence, while lag indicators are easier to measure and hard to change once they appear. Its example is staff morale and sickness absence as early signs of future turnover. (Read, Infrastructure and Projects Authority, 2017)',
      'BCG\'s 2020 article draws on its work with 70 companies and a survey of 825 senior executives. It names effective monitoring of progress toward defined outcomes as one of six success factors, and reports that two in five organizations handled it adequately, against 90% of winning programs. It recommends operational and financial metrics tied to the strategy, tracked at program and initiative level from a single source of truth. Its example mixes delivery measures (functionality delivered, defect rates) with value measures (customer migration, processing done without human intervention). (Read, BCG, 2020)',
      'McKinsey\'s 2018 survey of 1,793 participants found clear targets for key performance indicators among the change-story elements most tied to reported success. Its 2023 Rewired article says team objectives and key results should link to operational measures, tracked through stage-gate reviews. Both firms sell transformation work, and these findings rest on self-reported surveys and client data. (Read, McKinsey, 2018 and 2023)',
      'A transformation scorecard can carry three layers: delivery (what shipped), adoption (who uses it, and how often) and value (the operational and financial result). Delivery and adoption lead; value lags by quarters. (Inferred)'
    ] },
    { id: 'dmt1-2', title: 'Value tracking and benefit realization', status: D, levels: [VP, C], sources: ['dmt1c', 'dmt1d', 'dmt1e'], links: [], body: [
      'The Infrastructure and Projects Authority\'s guide defines a benefit as a measurable improvement resulting from an outcome, and says a benefit that cannot be measured cannot be claimed as realised. It treats disbenefits, the measurable declines, the same way. It asks for a baseline for each measure at initiation, before the work can affect it, and a benefits realisation plan that sets each benefit\'s path from baseline to target with its measurement method, dependencies and milestones. (Read, Infrastructure and Projects Authority, 2017)',
      'The senior responsible owner is accountable for benefits. Benefits owners in the business are responsible for realising their benefits and take them over through a handover certificate before the project closes. Where business change is involved, measurement may wait at least six months for new ways of working to embed, and reporting continues until most benefits are realised or on track. The guide advises applying optimism bias to benefits and costs, since outline business cases typically overstate benefits and understate costs. (Read, Infrastructure and Projects Authority, 2017)',
      'The National Audit Office\'s 2024 lessons report, drawn from six case examples and interviews, says government does not routinely look at what happens after major projects finish, and attends more to benefits that justify investment and to budget and schedule. (Read, National Audit Office, 2024) McKinsey\'s 2023 article reports that companies realized only about a third of expected revenue benefits from digital transformations on average; single source, from a firm that sells this work. (Read, McKinsey, 2023)'
    ] },
    { id: 'dmt1-3', title: 'Adoption against delivery', status: D, levels: [VP, C], sources: ['dmt1e', 'dmt1f', 'dmt1g', 'dmt1h'], links: [], body: [
      'McKinsey\'s Rewired article advises spending at least another dollar on adoption and scaling for each dollar spent building digital and AI solutions, and says about 72% of companies stall at the scaling stage. Its 2024 survey article, with 20,000 respondents at more than 1,000 companies, finds the largest gaps between leaders and laggards in road mapping and in adoption and scaling, ahead of technology. Single firm, which sells this work. (Read, McKinsey, 2023 and 2024)',
      'Prosci, which sells change management training, measures individual adoption with three factors: speed of adoption (users at go-live, at 10 days and at 30 days), ultimate utilization (the share of affected employees actually using the new system, and process audits) and proficiency (performance against set measures, help-desk issues and tests where employees show the skill). (Read, Prosci, 2026)',
      'For public services, the GOV.UK Service Manual requires four measures published at least monthly: cost per transaction, user satisfaction, completion rate and digital take-up. It calls these a minimum. (Read, GOV.UK Service Manual, 2021)',
      'A release counts as delivery; the benefit starts when people use it. Report each initiative\'s delivery status beside its adoption numbers, so a system that shipped and sits unused shows up early. (Inferred)'
    ] },
    { id: 'dmt1-4', title: 'Reporting transformation to the board', status: D, levels: [VP, C], sources: ['dmt1i', 'dmt1j', 'dmt1k'], links: ['br-bd-3'], body: [
      'MIT CISR\'s 2015 briefing, from a survey of 81 board members plus interviews, found directors rated their own digital savviness 6.2 out of 10, and half rated their board\'s oversight of strategic IT as less than effective. It recommends board education, clear digital reporting and regular presentations, and moving boards from defense and oversight toward strategy. (Read, MIT CISR, 2015)',
      'Its 2025 update says a 2019 study found 24% of boards digitally savvy, with performance premiums, and that by 2024 the original definition no longer separated high performers until the criteria were revised for newer technologies. The public abstract gives no sample size or performance measure. (Read, MIT CISR, 2025, abstract)',
      'UK government\'s roadmap shows one reporting pattern: a board of permanent secretaries reviews and reports progress every six months, quarterly business reviews track departmental measures and maturity indicators, and outcomes are counted against targets, such as 15 of the top 75 services at the "great" standard by September 2023 against a 2025 target of at least 50. (Read, GOV.UK roadmap, updated 2023)',
      'Blast Radius bd-3 teaches the quarterly board update itself. The transformation slot can carry delivery, adoption and value against plan, the benefits at risk with their owners, and any decision the board is asked to make. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'DMT1-01', lesson: 'dmt1-1', level: 'Understand', stem: 'Why does the Infrastructure and Projects Authority guide prefer lead indicators where practical?',
      options: ['They are much easier to measure than lag indicators', 'They are easier to influence before results set in', 'They replace the need for a financial baseline', 'They are the measures the Treasury requires'], answer: 1,
      why: 'The guide says lead indicators are harder to measure but easier to influence; lag indicators are hard to change once they appear.',
      whyNot: { 0: 'The guide says lead indicators are the harder ones to measure.', 2: 'The guide asks for baselines for every measure.', 3: 'The guide gives no Treasury rule on lead indicators.' } },
    { id: 'DMT1-02', lesson: 'dmt1-1', level: 'Apply', stem: 'A transformation dashboard shows only delivery measures: features shipped and budget spent. Which BCG recommendation does it miss?',
      options: ['Tracking defect rates for each release', 'Reporting monthly to the steering committee', 'Counting the functionality delivered per team', 'Value measures such as customer migration'], answer: 3,
      why: 'BCG pairs delivery measures with value measures, such as customer migration and processing done without human intervention.',
      whyNot: { 0: 'Defect rates are another delivery measure.', 1: 'BCG\'s point concerns what is measured, more than how often.', 2: 'Functionality delivered is already a delivery measure.' } },
    { id: 'DMT1-03', lesson: 'dmt1-1', level: 'Analyze', stem: 'A transformation scorecard reports only EBIT each quarter. What does the lesson recommend adding?',
      options: ['Delivery and adoption measures that lead value', 'A second financial measure, such as quarterly revenue', 'An annual survey of executive confidence', 'A count of initiatives started this year'], answer: 0,
      why: 'The lesson suggests three layers, with delivery and adoption leading the value result, which lags by quarters.',
      whyNot: { 1: 'Revenue is another lagging value measure.', 2: 'Executive confidence is outside the three layers.', 3: 'Initiatives started is activity, with no adoption or value.' } },
    { id: 'DMT1-04', lesson: 'dmt1-2', level: 'Remember', stem: 'When does the Infrastructure and Projects Authority guide say to record each benefit\'s baseline?',
      options: ['At project closure, when handover happens', 'Six months after go-live, once work embeds', 'At initiation, before the work can affect it', 'Whenever the sponsor asks for a progress report'], answer: 2,
      why: 'The guide asks for each measure\'s baseline at initiation, before implementation can affect it.',
      whyNot: { 0: 'Closure is when benefits pass to owners.', 1: 'Six months is the wait before some benefits are measured.', 3: 'A baseline taken late is already affected by the work.' } },
    { id: 'DMT1-05', lesson: 'dmt1-2', level: 'Apply', stem: 'A digital program closes next month with most benefits still ahead. Who carries them, per the guide?',
      options: ['Benefits owners in the business, by handover certificate', 'The program team, kept on until every benefit is realised', 'The finance team, which tracks them in the annual budget', 'No one; benefits tracking ends when the project closes'], answer: 0,
      why: 'Benefits owners in the business take over through a handover certificate before closure.',
      whyNot: { 1: 'The guide hands benefits to the business at closure.', 2: 'The guide names benefits owners in the business.', 3: 'Reporting continues until most benefits are realised or on track.' } },
    { id: 'DMT1-06', lesson: 'dmt1-2', level: 'Evaluate', stem: 'A sponsor wants to report "better collaboration" as a realised benefit with no measure. What does the guide say?',
      options: ['Claim it, since qualitative benefits count as realised', 'It cannot be claimed as realised without a measure', 'Report it as a disbenefit until it is measured', 'Claim it if the senior responsible owner agrees'], answer: 1,
      why: 'The guide says a benefit that cannot be measured cannot be claimed as realised.',
      whyNot: { 0: 'The guide defines a benefit as a measurable improvement.', 2: 'A disbenefit is a measurable decline.', 3: 'Approval does not replace the measure.' } },
    { id: 'DMT1-07', lesson: 'dmt1-3', level: 'Apply', stem: 'A claims system went live on time, but after 30 days a third of adjusters still use the old one. Which Prosci measure shows this?',
      options: ['Proficiency against set performance measures', 'Completion of the change management plan', 'Number of help-desk tickets in the first week', 'Ultimate utilization of the new system'], answer: 3,
      why: 'Ultimate utilization is the share of affected employees actually using the new system.',
      whyNot: { 0: 'Proficiency is how well people perform once they use it.', 1: 'Plan completion measures the change work.', 2: 'Help-desk issues are a proficiency signal.' } },
    { id: 'DMT1-08', lesson: 'dmt1-3', level: 'Understand', stem: 'What does McKinsey\'s Rewired article advise spending on adoption and scaling?',
      options: ['Whatever budget is left over once the build is finished', 'About ten cents per dollar spent on the build', 'At least another dollar per dollar spent building', 'Nothing extra; adoption follows good design'], answer: 2,
      why: 'The article advises at least another dollar on adoption and scaling for each dollar spent building.',
      whyNot: { 0: 'The article sets adoption spend at a ratio to the build.', 1: 'The article\'s ratio is one to one or more.', 3: 'The article says about 72% of companies stall at scaling.' } },
    { id: 'DMT1-09', lesson: 'dmt1-4', level: 'Remember', stem: 'In MIT CISR\'s 2015 survey, how did board members rate their own digital savviness?',
      options: ['6.2 out of 10', '8.5 out of 10', '3.1 out of 10', '9.0 out of 10'], answer: 0,
      why: 'Directors rated their own digital savviness 6.2 out of 10.',
      whyNot: { 1: 'The survey reports 6.2.', 2: 'The survey reports 6.2.', 3: 'The survey reports 6.2.' } },
    { id: 'DMT1-10', lesson: 'dmt1-4', level: 'Apply', stem: 'You present the transformation in the quarterly board update. What does the lesson suggest the slot carry?',
      options: ['A list of every initiative and its percent complete', 'Delivery, adoption and value against plan, and risks', 'A live demo of the newest digital product on the public site', 'The program\'s full budget by cost center and vendor'], answer: 1,
      why: 'The lesson suggests delivery, adoption and value against plan, the benefits at risk with owners, and any decision asked.',
      whyNot: { 0: 'Percent complete shows delivery alone.', 2: 'A demo shows one product with no measure of value.', 3: 'Cost detail belongs with finance; it shows no adoption or value.' } }
  ],
  cards: [
    { id: 'DMT1C-01', front: 'Lead and lag indicators (Infrastructure and Projects Authority, 2017)', back: 'Lead: harder to measure, easier to influence. Lag: easier to measure, hard to change once they appear.' },
    { id: 'DMT1C-02', front: 'Monitoring progress (BCG, 2020; 70 companies plus 825 executives)', back: 'One of six success factors; two in five handled it adequately, against 90% of winning programs. Delivery and value measures from one source of truth.' },
    { id: 'DMT1C-03', front: 'Three layers of a transformation scorecard', back: 'Delivery (what shipped), adoption (who uses it), value (operational and financial result). Value lags by quarters.' },
    { id: 'DMT1C-04', front: 'Benefit (Infrastructure and Projects Authority)', back: 'A measurable improvement resulting from an outcome. If it cannot be measured, it cannot be claimed as realised.' },
    { id: 'DMT1C-05', front: 'Benefits ownership and handover', back: 'Senior responsible owner accountable; benefits owners in the business take over by handover certificate; measure some benefits after six months or more.' },
    { id: 'DMT1C-06', front: 'Adoption spend (McKinsey Rewired, 2023; single firm)', back: 'At least another dollar on adoption and scaling per dollar of build; about 72% of companies stall at scaling.' },
    { id: 'DMT1C-07', front: 'Prosci adoption factors', back: 'Speed of adoption, ultimate utilization, proficiency.' },
    { id: 'DMT1C-08', front: 'Boards and digital (MIT CISR)', back: '2015: directors rated their digital savviness 6.2 of 10 (81 board members). 2019: 24% of boards digitally savvy; the 2024 repeat needed revised criteria.' }
  ]
};
