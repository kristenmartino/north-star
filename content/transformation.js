// Digital transformation program (NSN-3). Design approved by Kristen Nov 29, 2026 (Phase 4 outline, decision 2A). Engine:
// math/transformation.js, checked against math/transformation.py on every build. {key} placeholders are filled by build.js
// from the checked engine, and build.js asserts each claim the lesson makes. Lattice Health is fictional.
// Links: dtp1 (transformation programs) and dmt1 (measuring transformation).
'use strict';
module.exports = {
  id: 'NSN-3', title: 'Digital transformation program', status: 'Draft', levels: ['director', 'vp', 'c-level'],
  blurb: 'Schedule six digital initiatives at {company} over eight quarters, within how much change the organization can take.',
  briefing: [
    'You are the Chief Digital Officer of {company}. Six initiatives are approved for the next eight quarters: {itemText}. Each runs for a set number of quarters at a set cost a quarter, then goes live and pays its value every quarter after.',
    'Each quarter from 1 to {lastStart} you choose which initiatives to start. Some need another live first: {depText}. Each running initiative, training included, puts a load on the organization (training, new processes, people changing how they work), and the total in a quarter may not pass the change capacity of {capacity}. {trainName} earns nothing by itself and raises the capacity by {trainCap} from the quarter after it finishes. The page will not let you start something whose dependency is not live, or lock a quarter that goes over capacity. {nValid} of the {nPlans} possible plans are allowed.',
    'Order within a quarter: what you start begins that quarter; an initiative finishing at the end of a quarter is live from the next. Quarters 7 and 8 run on what you started.',
    'Scoring. Value is everything the initiatives deliver through quarter 8, plus {tail} more quarters of what is live by quarter 8 (it keeps paying, with no more cost), minus what they cost. Doing nothing is worth 0. A plan scores 100 × its value ÷ the best plan\'s value. Every number in the model is the simulation\'s assumption, set out in its data, and none is a benchmark. There is no chance in the run.'
  ],
  lesson: [
    'The best plan: {bestText}. It costs {bestCost} and is worth {bestValue} after cost. (Computed)',
    'Starting everything in quarter 1 is not allowed: {appName} needs {cdpName} live, and it is live from quarter {cdpLiveEarliest} at the earliest, and quarter 1 alone would carry a load of {allQ1Load} against a capacity of {capacity}. (Computed)',
    '{cdpName} pays less a quarter than {appName} or {retireName}, and the best plan starts it in quarter 1, because {dependents} wait on it. The best plan that skips it scores {noCdpScore}. (Computed)',
    '{trainName} delivers nothing on its own. The best plan without it scores {noTrainScore}: in quarter {crunchQ}, {retireName} (load {retireLoad}) and {apiName} (load {apiLoad}) run together, a load of {crunchLoad} against a base capacity of {capacity}. Training lifts capacity to {capAfter} and lets both run. (Computed)',
    'The best plan that never retires {legacy} scores {noRetireScore}. Retirement comes last because of the dependency chain: it needs {appName} live, which needs {cdpName} live, so quarter {retireEarliest} is the earliest it can start, and that is the last quarter for a start. It goes live in quarter {retireLive}, so {retireTail} of its {retireWorth} arrives in the {tail} quarters after the plan. (Computed)',
    'Of the {bestWorth} the best plan delivers before cost, {tailValue} comes from the {tail} quarters after quarter 8. A plan judged only on what pays inside the eight quarters would skip the later initiatives: its best choice is {inPlanText}. (Computed)',
    'Real programs do not come with these numbers. The habits carry over: start the foundations others depend on, treat change capacity as a budget and spend on raising it, and plan the retirement of the old channel from the start. dtp1 covers sequencing and change capacity; dmt1 covers measuring what the program delivers. (Inferred)'
  ],
  links: [['dtp1-1', 'Digital transformation programs'], ['dmt1-1', 'Measuring transformation']],
  outside: [],
  sources: []
};
