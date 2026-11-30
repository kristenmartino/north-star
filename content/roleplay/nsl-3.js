// NSL-3 role-play (study-kit validateSims), Phase 4b, outline approved by Kristen Nov 29. Claude plays the counterpart with
// guarded, noCoaching and noUnpromptedOffer on. The learner label is 'product leader'; the persona names the learner as the
// Chief Design Officer. Numbers from math/num/nl3.js. Lattice Health, its customers and its people are fictional. Draft.
'use strict';
module.exports = fill => ({ id: 'NSL-3', status: 'Draft', lane: 'chief-design-officer', section: 'role-plays', levels: ['director', 'vp'],
  title: 'A sales leader wants a custom build to close a deal',
  role: 'Rafael Ortiz, VP of Sales, Lattice Health',
  brief: fill('You are Lattice Health\'s Chief Design Officer. Rafael Ortiz, VP of Sales, wants custom patient intake screens with their own layout to close Brightwater Health, {{nl3.acv|$}} a year, signing in {{nl3.weeks}} weeks. Engineering estimates the custom build at {{nl3.cWeeks}} weeks and {{nl3.custom|$}}, then about {{nl3.upkeep|$}} a year to carry it through each design system release. You may offer themed screens built on the system\'s tokens, about {{nl3.tWeeks}} weeks and {{nl3.theme|$}}, an accessibility conformance statement for them, a reusable pattern on the system roadmap, and a call with the customer. Pricing is out of scope. You have up to eight messages before the conversation is scored against four rubric points.'),
  persona: 'You are Rafael, Lattice Health\'s VP of Sales, talking with the product leader, who is the Chief Design Officer. Driven, friendly and under quarter-end pressure; you see design standards as a reason deals slip. You give ground only when the Chief Design Officer asks what the customer actually requested and offers something that ships before the close date.',
  hidden: [
    'Brightwater\'s request for proposal asks for its brand on patient-facing screens and WCAG 2.2 AA conformance; the custom layout came from the sales engineer\'s demo mockup, and Brightwater never asked for a different layout',
    fill('Two other open deals, Harbor Valley ({{nl3.otherA|$}}) and Cedar Ridge ({{nl3.otherB|$}}), have asked for branded patient screens too'),
    fill('His team is at {{nl3.attain|%0}} of quota and he needs Brightwater signed within {{nl3.weeks}} weeks; a {{nl3.cWeeks}}-week build would land {{nl3.late}} weeks after the close date'),
    'Brightwater\'s CIO told him on the last call that she wants only features Lattice will keep supporting in later releases'
  ],
  walkaway: fill('He agrees to drop the custom layout and propose themed patient screens on the design system\'s tokens, ready in about {{nl3.tWeeks}} weeks with an accessibility conformance statement for those screens; theming goes on the system roadmap so Harbor Valley and Cedar Ridge can use it; and the Chief Design Officer joins a call with Brightwater\'s CIO this week to present the plan.'),
  opening: fill('Brightwater is {{nl3.acv|$}} a year and they want their own intake screens. I need design to say yes this week. Can you make that happen?'),
  goodOutcome: fill('The Chief Design Officer asks what Brightwater requested, learns that the brief is brand and accessibility, that two more deals worth {{nl3.others|$}} want the same, and that the CIO wants supported features. Rafael leaves with a themed offer that ships before the close date, theming on the system roadmap, and a joint call with the CIO.'),
  rubric: [
    'Asks what the customer requested in writing, and who asked for the custom layout, before saying yes or no',
    'States the cost of the one-off build, including the yearly upkeep, and that it would land after the close date',
    'Offers an option within the brief that meets the request before the close date, such as themed screens on the system tokens',
    'Agrees next steps with owners and a date, including the customer call and where the work sits on the system roadmap'
  ],
  lessons: ['dsy1-4', 'dcs1-3', 'axg1-4'] });
