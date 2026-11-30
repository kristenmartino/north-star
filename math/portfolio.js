// Product portfolio allocation (NSN-1): engine. Design approved by Kristen Nov 29, 2026 (Phase 1 outline; decision 3A:
// value is each bet's expected end value minus total spend). Data: data/portfolio.json. No chance anywhere.
// Six product bets over four quarters. Each quarter the learner funds or stops each bet still alive; a stopped bet stays
// stopped. A plan gives, for each bet, the quarter before which it is stopped: 1 (never funded), 2, 3, 4, or 5 (funded to
// the end), so it is funded for stop − 1 quarters. 5^6 = 15,625 plans.
//   bet value = value[funded quarters] − sum of cost[0 .. funded − 1]; plan value = the sum over bets.
//   A plan is valid only if, in every quarter, the bets it funds that quarter cost no more than the budget.
//   Score = 100 × (value − value of funding nothing) ÷ (best value − that). Funding nothing is 0 and the best valid plan is
//   100; an invalid plan has no score (the page never lets one be submitted).
// This engine works bet by bet. Checked against math/portfolio.py, which walks quarter by quarter, on every build.
(function (root) {
  'use strict';
  function validate(d) {
    const e = [];
    if (d.quarters !== 4) e.push('four quarters');
    if (d.bets.length !== 6) e.push('six bets');
    for (const b of d.bets) {
      if (b.cost.length !== 4 || b.value.length !== 5 || b.value[0] !== 0) e.push(b.id + ': four costs and five values, value[0] = 0');
      if (b.signals.length !== 4 || b.signals.some(s => s.length !== 4 || ['up', 'flat', 'down'].indexOf(s[0]) === -1 || ['up', 'flat', 'down'].indexOf(s[1]) === -1 || ['on', 'over'].indexOf(s[2]) === -1)) e.push(b.id + ': four signals of [usage, pipeline, cost, note]');
    }
    return e;
  }
  const funded = s => s - 1;
  // One bet stopped before quarter s: what it spent and what it is worth.
  function betResult(b, s) {
    const f = funded(s); let spend = 0;
    for (let q = 0; q < f; q++) spend += b.cost[q];
    return { funded: f, spend, worth: b.value[f], net: b.value[f] - spend };
  }
  // Spend in quarter q (1-based) for a plan: the bets still funded that quarter.
  function quarterSpend(d, plan, q) { return d.bets.reduce((a, b, i) => a + (plan[i] > q ? b.cost[q - 1] : 0), 0); }
  // plan: array of six stops, in the order of d.bets.
  function play(d, plan) {
    const bets = d.bets.map((b, i) => Object.assign({ id: b.id, stop: plan[i] }, betResult(b, plan[i])));
    const spendQ = [1, 2, 3, 4].map(q => quarterSpend(d, plan, q));
    const overQ = spendQ.findIndex(x => x > d.budgetQ);
    return { plan: plan.slice(), bets, spendQ, valid: overQ === -1, overQ: overQ + 1, over: overQ === -1 ? 0 : spendQ[overQ] - d.budgetQ,
      spend: bets.reduce((a, x) => a + x.spend, 0), worth: bets.reduce((a, x) => a + x.worth, 0), value: bets.reduce((a, x) => a + x.net, 0) };
  }
  function all() {
    const out = [];
    for (let n = 0; n < 15625; n++) { const p = []; let k = n; for (let i = 0; i < 6; i++) { p.unshift(k % 5 + 1); k = Math.floor(k / 5); } out.push(p); }
    return out;
  }
  const NONE = () => [1, 1, 1, 1, 1, 1], EVERYTHING = () => [5, 5, 5, 5, 5, 5];
  function score(r, v0, vb) { return r.valid ? 100 * (r.value - v0) / (vb - v0) : null; }
  // The highest-value valid plan; refs() counts plans that tie with it.
  function best(d) {
    let b = null;
    for (const p of all()) { const r = play(d, p); if (r.valid && (!b || r.value > b.value)) b = r; }
    return b;
  }
  // Heuristic plans, defined from the signals the learner sees (signals[0] before quarter 1, signals[q] after quarter q).
  //   sunk: keep every bet that started well (usage up before quarter 1) to the end; never fund the others.
  //   usage: stop each bet at the first signal whose usage is not up.
  function sunkPlan(d) { return d.bets.map(b => b.signals[0][0] === 'up' ? 5 : 1); }
  function usagePlan(d) { return d.bets.map(b => { const k = b.signals.findIndex(s => s[0] !== 'up'); return k === -1 ? 5 : k + 1; }); }
  function refs(d) {
    const B = best(d), v0 = play(d, NONE()).value, vb = B.value;
    const R = { best: B.plan, none: NONE(), everything: EVERYTHING(), sunk: sunkPlan(d), usage: usagePlan(d) }, out = { v0, vb };
    for (const k in R) { const r = play(d, R[k]); out[k] = Object.assign({ score: score(r, v0, vb) }, r); }
    let valid = 0, ties = 0, beat = 0, second = -Infinity;
    for (const p of all()) { const r = play(d, p); if (!r.valid) continue; valid++; if (r.value === vb) ties++; else if (r.value > second) second = r.value; if (score(r, v0, vb) > 100 + 1e-9) beat++; }
    Object.assign(out, { n: 15625, valid, ties, beat, second });
    return out;
  }
  const api = { validate, betResult, quarterSpend, play, all, best, score, refs, sunkPlan, usagePlan, NONE, EVERYTHING };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.PortfolioEngine = api;
})(this);
