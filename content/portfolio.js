// Product portfolio allocation (NSN-1). Design approved by Kristen Nov 29, 2026 (Phase 1 outline, decision 3A). Engine:
// math/portfolio.js, checked against math/portfolio.py on every build. {key} placeholders are filled by build.js from the
// checked engine, and build.js asserts each claim the lesson makes. Lattice Health and its bets are fictional.
// Links: pom1's lessons on outcomes and on meeting the annual budget.
'use strict';
module.exports = {
  id: 'NSN-1', title: 'Product portfolio allocation', status: 'Draft', levels: ['director', 'vp', 'c-level'],
  blurb: 'Fund or stop six product bets at {company} over four quarters on a fixed budget, reading usage, pipeline and cost signals as they arrive.',
  briefing: [
    'You are the Chief Product Officer of {company}, a B2B health-software company. Six product bets compete for a fixed budget of {budget} a quarter for the next four quarters: {betText}.',
    'Each quarter you fund or stop every bet that is still alive. A stopped bet stays stopped: its team moves to other work, and money it frees later cannot restart it. Each bet shows what it costs this quarter, and the page will not let a quarter go over budget. {nValid} of the {nPlans} possible plans fit the budget.',
    'Signals. Before quarter 1 you see what each team knows so far. After each quarter you fund a bet, a new signal arrives: usage, pipeline and cost against plan, with a note from the team. A stopped bet sends no more signals.',
    'Scoring. Every quarter of funding moves a bet toward its expected end value, and a stopped bet keeps the value it reached. Value is the sum of those end values minus everything you spent. A plan scores 100 × (its value − the value of funding nothing) ÷ (the best plan\'s value − the value of funding nothing): funding nothing scores 0 and the best plan 100. The value curves are the simulation\'s assumptions, and the signals are your only view of them while you play. There is no chance in the run.'
  ],
  lesson: [
    'The best plan funds {bestFull} to the end, stops {trapName} before quarter 3 and never funds {bestNever}. It spends {bestSpend} and is worth {bestValue} after spend. (Computed)',
    'Funding everything is not allowed: quarter 1 alone would cost {allQ1} against a budget of {budget}. The cuts start with the first decision. (Computed)',
    '{trapName} had the strongest start. After quarter 2 its signal changed: costs ran over and buyers paused. From there, quarter 3 adds {trapQ3Add} of expected value for {trapQ3Cost} of spend, and quarter 4 adds {trapQ4Add} for {trapQ4Cost}. The {trapSpent} already spent is gone whatever you decide, so it has no place in the call. Keeping to the end every bet whose first usage signal was up (it never funds {slowName} or {dudName}) scores {sunkScore}. (Computed)',
    '{slowName} showed flat usage in its first two signals, because customers could not use it until the payer connections went live. Funded to the end it adds {slowNet} after its cost. Stopping each bet at its first flat usage number scores {usageScore}: it drops {slowName} and keeps {trapName} one quarter too long, since usage was still rising when its costs ran over. Read the pipeline and cost signals with usage. (Computed)',
    '{dudName} loses money in every quarter it is funded: one quarter costs {dudCost1} and adds {dudWorth1} of value. (Computed)',
    '{cutName} is worth {cutNet} on its own after its cost. The budget forces a cut in quarter 1, and dropping {cutName} costs the least: the best plan that funds it to the end scores {withCutScore}. Its flat pipeline was accurate: it brings no new revenue. Its value is in what each quarter adds against its cost, which the pipeline signal does not show. (Computed for the score; Inferred for the reading)',
    'The best plan leaves {slackQ1} of the quarter 1 budget unspent. The only bet that would fit in that room, {dudName}, loses money. (Computed)',
    'Real bets do not come with value curves. The habits carry over: decide each quarter on what the next quarter adds against what it costs, treat a cost overrun as news about value, and give a platform bet the time its first customers need before you judge its usage. (Inferred)'
  ],
  links: [['pom1-4', 'Outcomes over output: outcome roadmaps and OKRs'], ['pom1-6', 'Meeting finance\'s budget and sales\' commitments']],
  outside: [],
  sources: []
};
