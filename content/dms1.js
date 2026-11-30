// Measuring design (dms1), Chief Design Officer lane. Phase 3, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: HEART categories, goals-signals-metrics, study sizes and every formula are Dry Run's (linked);
// product metrics at board level are pmb1's (referred to by name).
'use strict';
const D = 'Draft', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'dms1', lane: 'chief-design-officer', title: 'Measuring design', prefix: 'dms1', qPrefix: 'DMS1', cPrefix: 'DMS1C' },
  sources: {
    dms1a: ['Nielsen Norman Group, J. Nielsen, Usability metrics (Jan 20, 2001)', 'https://www.nngroup.com/articles/usability-metrics/', 'Read'],
    dms1b: ['Nielsen Norman Group, J. Nielsen and R. Budiu, Success rate: the simplest usability metric (Feb 17, 2001; reviewed Jul 20, 2021)', 'https://www.nngroup.com/articles/success-rate-the-simplest-usability-metric/', 'Read'],
    dms1c: ['MeasuringU, J. Sauro, Measuring usability with the System Usability Scale (SUS) (Feb 3, 2011)', 'https://measuringu.com/sus/', 'Read'],
    dms1d: ['Bentley University User Experience Center, K. Betteridge, What every client should know about SUS scores (no date shown)', 'https://www.bentley.edu/centers/user-experience-center/what-every-client-should-know-about-sus-scores', 'Read'],
    dms1e: ['Nielsen Norman Group, K. Moran and K. Gordon, How to conduct a heuristic evaluation (Jun 25, 2023)', 'https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/', 'Read'],
    dms1f: ['Google Research, K. Rodden, H. Hutchinson and X. Fu, Measuring the user experience on a large scale: user-centered metrics for web applications (CHI 2010), publication page', 'https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/', 'Read'],
    dms1g: ['Nielsen Norman Group, K. Moran, Benchmarking UX: tracking metrics (May 3, 2020)', 'https://www.nngroup.com/articles/benchmarking-ux/', 'Read'],
    dms1h: ['Nielsen Norman Group, K. Moran, Calculating ROI for design projects in 4 steps (Feb 23, 2020)', 'https://www.nngroup.com/articles/calculating-roi-design-projects/', 'Read'],
    dms1i: ['McKinsey Quarterly, B. Sheppard, H. Sarrazin, G. Kouyoumjian and F. Dore, The business value of design (Oct 25, 2018)', 'https://www.mckinsey.com/capabilities/mckinsey-design/our-insights/the-business-value-of-design', 'Read'],
    dms1j: ['Nielsen Norman Group, T. Fessenden, Net Promoter Score: what a customer-relations metric can tell you about your user experience (Jun 21, 2024)', 'https://www.nngroup.com/articles/nps-ux/', 'Read'],
    dms1k: ['Nielsen Norman Group, A. Harley, Vanity metrics: add context to add meaning (Oct 13, 2019)', 'https://www.nngroup.com/articles/vanity-metrics/', 'Read']
  },
  lessons: [
    { id: 'dms1-1', title: 'Choosing design measures: task success, usability, satisfaction and quality', status: D, levels: [VP, C], sources: ['dms1a', 'dms1b', 'dms1c', 'dms1d', 'dms1e'], links: [], body: [
      'Jakob Nielsen names four core usability metrics: success rate, time on task, error rate and satisfaction. He lists their uses as tracking progress between releases, comparing a design with competitors, making a go or no-go launch decision, and setting bonuses for design managers and executives. (Read, Nielsen Norman Group, 2001)',
      'Success rate is the share of participants who complete a task. Nielsen and Budiu call it the simplest metric and also a coarse one, since it shows whether people finish and leaves the reasons to observation. When a team gives partial credit, each level is reported as its own percentage. The levels form an ordinal scale, so giving them numbers and averaging them is wrong; the article suggests word labels for the levels. (Read, Nielsen Norman Group, 2001, reviewed 2021)',
      'For satisfaction, the System Usability Scale is a ten-item questionnaire with five response options, developed by John Brooke in 1986. It measures perceived usability. Jeff Sauro reports an average score of 68 across about 500 studies, and Bentley University\'s UX center relays a 2008 study by Bangor, Kortum and Miller that found websites averaged 68. (Read, MeasuringU, 2011; Relayed, Bentley University, from Bangor, Kortum and Miller, 2008)',
      'Design quality can be checked before users see the work. In a heuristic evaluation, three to five people independently check a design against a set of guidelines such as Nielsen\'s ten heuristics; it finds likely problems early and still needs research with real users behind it. (Read, Nielsen Norman Group, 2023) A leader matches the measure to the question: can people do the task, how well, how they feel about it, and whether the work meets the bar before launch. (Inferred)'
    ] },
    { id: 'dms1-2', title: 'HEART at the decision level', status: D, levels: [VP, C], sources: ['dms1f', 'dms1g'], links: ['dr-ux-01', 'dr-ux-02', 'dr-ux-03', 'dr-ux-04'], body: [
      'Kerry Rodden, Hilary Hutchinson and Xin Fu at Google described HEART in 2010 as a framework of user-centered metrics plus a process for mapping product goals to metrics, built for large-scale behavioral data from web applications. They report that it generalized across Google\'s products. (Read, Google Research, 2010) The categories and the goals, signals and metrics steps are taught in Dry Run (UX-01 to UX-04); this lesson covers the calls a design executive makes with them. (Inferred)',
      'The executive decides which product goals deserve a design measure, which few categories each team reports, and who owns each measure. A team that reports every category for every feature builds a dashboard nobody acts on. (Inferred)',
      'A number means little alone. Kate Moran lists four reference points: an earlier version, a competitor, an industry standard and a goal set by stakeholders. The first measurement, the baseline, usually leans on a competitor or an industry standard. She calls benchmarking summative, a snapshot at the end of a design cycle: costly quantitative testing might run yearly, analytics after each major redesign. (Read, Nielsen Norman Group, 2020)',
      'The paper frames HEART around large-scale behavioral data. A product with little traffic will have thin behavioral signals, so survey and test measures carry more of the weight there. (Inferred)'
    ] },
    { id: 'dms1-3', title: 'Tying design measures to product and business outcomes', status: D, levels: [VP, C], sources: ['dms1i', 'dms1h'], links: [], body: [
      'McKinsey\'s 2018 study says top performers assessed design performance with the same rigor they used for revenue and cost, and suggests writing design metrics such as satisfaction ratings and usability assessments into product specifications. Just over half of the companies surveyed said they had no objective way to assess or set targets for their design teams\' output, and fewer than 5% said their leaders could make objective design decisions. Single source; dio1-5 notes that McKinsey sells design services. (Read, McKinsey, 2018)',
      'Kate Moran turns a design change into business value in four steps: collect a UX metric before and after, choose a KPI the stakeholders care about, convert one to the other with a ratio such as cost per support ticket, and report the result as an estimate with its sources and the project cost subtracted. She calls these figures strategic estimates and warns against presenting them to finance as forecasts. Because design improvements accumulate, she suggests projecting over two to five years. (Read, Nielsen Norman Group, 2020)',
      'Product metrics at board level are pmb1\'s. The design leader supplies the link: which product measure from pmb1 a design change should move, and which design measure moves first. Moran adds that when the organization already tracks the UX metric as a KPI, a separate ROI calculation may be unnecessary. (Read, Nielsen Norman Group, 2020, for the last sentence; Inferred for the rest)'
    ] },
    { id: 'dms1-4', title: 'Design measures that mislead', status: D, levels: [VP, C], sources: ['dms1k', 'dms1j', 'dms1c', 'dms1a'], links: [], body: [
      'Aurora Harley defines a vanity metric as one that looks impressive and says little about how the product performs; a common sign is a count that only grows. Her fixes are rates and ratios, cohorts and per-session measures, and tying every metric to a goal: if a change in the number would prompt no action, it is probably vanity. pmb1-4 covers the same trap for product metrics. (Read, Nielsen Norman Group, 2019)',
      'Therese Fessenden lists the limits of Net Promoter Score for design work. It captures perception, so people who struggle can still rate highly; it means little with a handful of users; its buckets throw information away; loyalty also reflects price, brand and forced use; and a change to one area such as checkout may not move it. She also cites Campbell\'s law: a widely used metric invites gaming. Her advice is to pair it with task success and task time. (Read, Nielsen Norman Group, 2024)',
      'Sauro warns against reading System Usability Scale scores as percentages: a 70 sits near the average, so reporting it as 70% misleads. He reports a modest correlation with task performance, about r = .24, and notes that the scale shows how people rate a system without saying why. The correlation figure is single source. (Read, MeasuringU, 2011)',
      'Nielsen lists executive bonuses as one use of usability metrics. (Read, Nielsen Norman Group, 2001) Once a design measure sets a bonus, Campbell\'s law applies to it, so pair each perception measure with a behavioral one and watch both. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'DMS1-01', lesson: 'dms1-1', level: 'Remember', stem: 'Which four core usability metrics does Jakob Nielsen name?',
      options: ['Success rate, time on task, error rate and satisfaction', 'Page views, app downloads, new sign-ups and social-media shares', 'Net Promoter Score, churn, revenue and support cost', 'Reach, frequency, conversion and lifetime value'], answer: 0,
      why: 'Nielsen\'s four core metrics are success rate, time on task, error rate and satisfaction.',
      whyNot: { 1: 'Those are counts Harley calls vanity metrics.', 2: 'Those are business and loyalty measures.', 3: 'Those are marketing measures.' } },
    { id: 'DMS1-02', lesson: 'dms1-1', level: 'Apply', stem: 'A VP wants a quality check on a prototype before any budget exists for user testing. What fits best?',
      options: ['A System Usability Scale survey sent to five colleagues', 'A Net Promoter Score question added to the prototype', 'A heuristic evaluation by three to five independent evaluators', 'A launch to all users, followed by a careful look at the error logs'], answer: 2,
      why: 'Heuristic evaluation checks a design against guidelines before users see it, ideally with three to five evaluators working independently.',
      whyNot: { 0: 'Colleagues are not users, and the scale measures perceived usability after use.', 1: 'Net Promoter Score means little with a handful of people.', 3: 'Launching to everyone skips the quality check the VP asked for.' } },
    { id: 'DMS1-03', lesson: 'dms1-1', level: 'Analyze', stem: 'A report scores partial-success levels as 1, 0.66, 0.33 and 0, then averages them into one percentage. What is wrong?',
      options: ['The levels should be weighted by how long each task took', 'Report each level as its own percentage, unaveraged', 'The average should be a median, which handles outliers better', 'Partial success should simply count as complete success'], answer: 1,
      why: 'Nielsen and Budiu say the levels form an ordinal scale, so each is reported as its own percentage and never averaged.',
      whyNot: { 0: 'Weighting by time still treats ordinal levels as numbers.', 2: 'A median of ordinal codes has the same problem.', 3: 'That hides the issues partial credit is meant to show.' } },
    { id: 'DMS1-04', lesson: 'dms1-2', level: 'Understand', stem: 'How did Rodden, Hutchinson and Fu describe HEART in their 2010 paper?',
      options: ['A survey instrument with ten items and five response options', 'A maturity model with six stages, assessed across the whole organization', 'A pricing model for setting design team budgets each year', 'User-centered metrics with a process for mapping goals to them'], answer: 3,
      why: 'The paper presents HEART as user-centered metrics plus a process for mapping product goals to metrics.',
      whyNot: { 0: 'That describes the System Usability Scale.', 1: 'That describes Nielsen Norman Group\'s UX maturity model.', 2: 'The paper is about measuring user experience.' } },
    { id: 'DMS1-05', lesson: 'dms1-2', level: 'Apply', stem: 'An executive asks whether a team\'s new satisfaction score of 4.1 is good. What should the design leader do?',
      options: ['Compare it with an earlier version, a competitor, a standard or a goal', 'Report it as good, since it sits comfortably above the middle of the scale', 'Replace it with a larger set of metrics so the trend is clearer', 'Drop the score, since one survey cannot say anything useful'], answer: 0,
      why: 'Moran says a metric means something only against a reference point, and lists those four.',
      whyNot: { 1: 'The midpoint of a scale is no reference point.', 2: 'More metrics do not answer whether this one is good.', 3: 'The score is useful once it has a comparison.' } },
    { id: 'DMS1-06', lesson: 'dms1-2', level: 'Evaluate', stem: 'A design team proposes tracking every HEART category for each of its twelve features. What is the best response?',
      options: ['Approve it, since full coverage across features makes the dashboard complete', 'Ask the team to replace HEART with Net Promoter Score alone', 'Pick a few categories tied to product goals, each with an owner', 'Track only the categories the team scores best on today'], answer: 2,
      why: 'The executive chooses which goals deserve a measure, which few categories each team reports, and who owns each one.',
      whyNot: { 0: 'Every category for every feature builds a dashboard nobody acts on.', 1: 'Net Promoter Score alone captures perception only.', 3: 'Picking by today\'s score turns measurement into a show.' } },
    { id: 'DMS1-07', lesson: 'dms1-3', level: 'Apply', stem: 'A redesigned help flow cut support tickets sharply, and the CFO asks what it was worth. What should design present?',
      options: ['The new satisfaction score alone, since it shows users are happier', 'The savings from fewer tickets, net of project cost, labeled an estimate', 'A revenue forecast borrowed from a cross-industry design study', 'The number of screens redesigned and hours the team spent on them'], answer: 1,
      why: 'Moran converts a UX metric to a KPI with a ratio, subtracts the project cost and reports it as an estimate with sources.',
      whyNot: { 0: 'Satisfaction does not answer the money question.', 2: 'A cross-industry correlation says nothing about this project.', 3: 'Output measures show effort only.' } },
    { id: 'DMS1-08', lesson: 'dms1-3', level: 'Analyze', stem: 'A design leader shows finance a three-year design ROI as a firm forecast. What is the main risk?',
      options: ['Three years is far too short a window for design improvements to show up', 'ROI should only be calculated for projects that cost money', 'Finance teams cannot read figures built from UX metrics', 'Moran calls them strategic estimates; a forecast overstates certainty'], answer: 3,
      why: 'Moran calls ROI figures strategic estimates and warns against presenting them to finance as forecasts.',
      whyNot: { 0: 'Moran suggests two to five years, so three is in range.', 1: 'Every project has a cost; that is why it is subtracted.', 2: 'The issue is the precision claimed for the figure.' } },
    { id: 'DMS1-09', lesson: 'dms1-4', level: 'Apply', stem: 'Net Promoter Score stayed flat after a checkout redesign, and an executive says the redesign failed. What should design check?',
      options: ['Whether the survey went to enough promoters this quarter', 'Whether the brand team changed the logo or colors during the same quarter', 'Task success and task time on checkout, since Net Promoter Score may not move', 'Whether the score should be reported monthly from now on'], answer: 2,
      why: 'Fessenden says a change to one area such as checkout may not move Net Promoter Score, and pairs it with task success and time.',
      whyNot: { 0: 'Surveying for promoters is the gaming Campbell\'s law warns of.', 1: 'A logo change is unrelated to measuring checkout.', 3: 'Reporting more often does not measure checkout.' } },
    { id: 'DMS1-10', lesson: 'dms1-4', level: 'Evaluate', stem: 'A slide reports a System Usability Scale result as "Usability: 70%". What is the best correction?',
      options: ['Call it a score of 70, near the scale\'s average of 68', 'It should be reported as a letter grade of C from now on', 'It needs rounding to 75% so it matches the other slides', 'It is fine, since the scale runs from zero to one hundred'], answer: 0,
      why: 'Sauro warns against reading scores as percentages; a 70 sits near the average of 68.',
      whyNot: { 1: 'The lesson gives no letter-grade rule to apply.', 2: 'Rounding changes the result and keeps the error.', 3: 'A 0 to 100 range does not make it a percentage.' } }
  ],
  cards: [
    { id: 'DMS1C-01', front: 'Four core usability metrics (Nielsen, 2001)', back: 'Success rate, time on task, error rate, satisfaction. Uses: release tracking, competitor comparison, go or no-go launch, bonuses.' },
    { id: 'DMS1C-02', front: 'Success rate', back: 'Share of participants who complete a task. Simple and coarse. Report partial-success levels as separate percentages; the scale is ordinal, so never average them.' },
    { id: 'DMS1C-03', front: 'System Usability Scale', back: 'Ten items, five responses, Brooke 1986; perceived usability. Average 68 (Sauro, about 500 studies; Bangor, Kortum and Miller 2008 via Bentley). Read it as a score; a percent sign misleads.' },
    { id: 'DMS1C-04', front: 'Heuristic evaluation', back: 'Three to five evaluators check a design against heuristics independently. Early and cheap; research with real users still follows.' },
    { id: 'DMS1C-05', front: 'Four reference points for a UX metric (Moran)', back: 'An earlier version, a competitor, an industry standard, a stakeholder goal.' },
    { id: 'DMS1C-06', front: 'Design ROI in four steps (Moran)', back: 'UX metric before and after; pick a KPI; convert with a ratio; report as an estimate with sources, minus project cost.' },
    { id: 'DMS1C-07', front: 'Vanity metric (Harley)', back: 'Looks impressive, only grows, prompts no action. Fix: rates, ratios, cohorts, and a goal for every metric.' },
    { id: 'DMS1C-08', front: 'Net Promoter Score in design work (Fessenden)', back: 'Perception only, weak with small samples, slow to move for one change, open to gaming. Pair with task success and time.' }
  ]
};
