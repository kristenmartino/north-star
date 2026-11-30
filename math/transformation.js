// Digital transformation program (NSN-3): engine. Design approved by Kristen Nov 29, 2026 (Phase 4 outline; decision 2A:
// value delivered minus cost, within the change-capacity limit). Data: data/transformation.json, whose note states every
// assumption. No chance anywhere.
// A plan gives each of the six initiatives a start quarter, 1 to lastStart, or 0 for never: 7^6 = 117,649 plans.
// Initiative i started in quarter s runs in quarters s .. s + dur - 1, costs cost in each of those quarters up to quarter 8,
// and is live from quarter s + dur. Value while live: value a quarter through quarter 8, plus tail quarters after the plan.
// A plan is valid only if (a) every initiative with a dependency starts no earlier than the quarter its dependency goes live
// (and the dependency is started), and (b) in every quarter the summed load of the running initiatives is at most the change
// capacity, which training raises by its capacity amount from the quarter it goes live.
// Value = value delivered − cost; doing nothing is 0. Score = 100 × value ÷ best value (valid plans only).
// This engine works initiative by initiative. Checked against math/transformation.py, which walks the plan quarter by
// quarter, on every build.
(function (root) {
  'use strict';
  function validate(d) {
    const e = [], ids = d.initiatives.map(x => x.id);
    if (d.initiatives.length !== 6 || d.quarters !== 8 || d.lastStart !== 6) e.push('six initiatives, eight quarters, starts up to quarter 6');
    for (const x of d.initiatives) {
      if (!(x.dur >= 1 && x.cost > 0 && x.load >= 1 && x.value >= 0)) e.push(x.id + ': duration, cost, load and value');
      if (x.dep && ids.indexOf(x.dep) === -1) e.push(x.id + ': unknown dependency ' + x.dep);
    }
    if (d.initiatives.filter(x => x.capacity).length !== 1) e.push('exactly one initiative raises capacity');
    return e;
  }
  const ixOf = (d, id) => d.initiatives.findIndex(x => x.id === id);
  const liveAt = (x, s) => s ? s + x.dur : Infinity;
  function capacityIn(d, plan, q) {
    let c = d.capacity;
    d.initiatives.forEach((x, i) => { if (x.capacity && plan[i] && q >= liveAt(x, plan[i])) c += x.capacity; });
    return c;
  }
  function loadIn(d, plan, q) { return d.initiatives.reduce((a, x, i) => a + (plan[i] && q >= plan[i] && q < plan[i] + x.dur ? x.load : 0), 0); }
  // Why a plan is invalid, or null. Checks dependencies first, then capacity quarter by quarter.
  function problem(d, plan) {
    for (let i = 0; i < 6; i++) { const x = d.initiatives[i], s = plan[i];
      if (s && x.dep) { const j = ixOf(d, x.dep); if (!plan[j] || s < liveAt(d.initiatives[j], plan[j])) return { kind: 'dep', id: x.id, dep: x.dep }; } }
    for (let q = 1; q <= d.quarters; q++) { const l = loadIn(d, plan, q), c = capacityIn(d, plan, q); if (l > c) return { kind: 'capacity', q, load: l, cap: c }; }
    return null;
  }
  function initiative(d, x, s) {
    if (!s) return { start: 0, live: null, cost: 0, worth: 0, net: 0 };
    const quartersRun = Math.max(0, Math.min(x.dur, d.quarters - s + 1)), live = s + x.dur;
    const liveQuarters = live <= d.quarters ? d.quarters - live + 1 + d.tail : 0;
    const cost = quartersRun * x.cost, worth = liveQuarters * x.value;
    return { start: s, live: live <= d.quarters ? live : null, cost, worth, net: worth - cost };
  }
  function play(d, plan) {
    const items = d.initiatives.map((x, i) => Object.assign({ id: x.id }, initiative(d, x, plan[i])));
    const quarters = []; for (let q = 1; q <= d.quarters; q++) quarters.push({ q, load: loadIn(d, plan, q), capacity: capacityIn(d, plan, q),
      cost: d.initiatives.reduce((a, x, i) => a + (plan[i] && q >= plan[i] && q < plan[i] + x.dur ? x.cost : 0), 0) });
    const pr = problem(d, plan);
    return { plan: plan.slice(), items, quarters, valid: !pr, problem: pr, cost: items.reduce((a, x) => a + x.cost, 0), worth: items.reduce((a, x) => a + x.worth, 0), value: items.reduce((a, x) => a + x.net, 0) };
  }
  function all() { const out = []; for (let n = 0; n < 117649; n++) { const p = []; let k = n; for (let i = 0; i < 6; i++) { p.unshift(k % 7); k = Math.floor(k / 7); } out.push(p); } return out; }
  const NONE = () => [0, 0, 0, 0, 0, 0];
  function score(r, vb) { return r.valid ? 100 * r.value / vb : null; }
  // Reference plans: the best; the best that never retires the legacy portal; the best with no training; the best that
  // skips the data platform; every initiative started in quarter 1 (invalid); doing nothing.
  function refs(d) {
    let best = null, ties = 0, second = -Infinity, valid = 0, beat = 0; const bestWhere = {};
    const cond = { noRetire: p => p[ixOf(d, 'retire')] === 0, noTrain: p => p[ixOf(d, 'train')] === 0, noCdp: p => p[ixOf(d, 'cdp')] === 0 };
    for (const p of all()) { const r = play(d, p); if (!r.valid) continue; valid++;
      if (!best || r.value > best.value) { if (best) second = Math.max(second, best.value); best = r; ties = 1; } else if (r.value === best.value) ties++; else second = Math.max(second, r.value);
      for (const k in cond) if (cond[k](p) && (!bestWhere[k] || r.value > bestWhere[k].value)) bestWhere[k] = r; }
    const vb = best.value, out = { vb, n: 117649, valid, ties, second };
    const R = { best: best.plan, noRetire: bestWhere.noRetire.plan, noTrain: bestWhere.noTrain.plan, noCdp: bestWhere.noCdp.plan, allAtOnce: [1, 1, 1, 1, 1, 1], none: NONE() };
    for (const k in R) { const r = play(d, R[k]); out[k] = Object.assign({ score: score(r, vb) }, r); }
    for (const p of all()) { const r = play(d, p); if (r.valid && score(r, vb) > 100 + 1e-9) beat++; }
    out.beat = beat;
    return out;
  }
  const api = { validate, problem, play, all, score, refs, NONE, capacityIn, loadIn, liveAt, ixOf };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.TransformationEngine = api;
})(this);
