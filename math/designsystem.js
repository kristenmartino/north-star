// Design system adoption (NSN-2): engine. Design approved by Kristen Nov 29, 2026 (Phase 3 outline; decision 2A: value is
// benefits minus team cost). Data: data/designsystem.json, whose note states every assumption. No chance anywhere.
// A plan is four half-year choices. Choice 0: nobody on the team. Choices 1-12: people p = 1-4 and a focus (build, adopt,
// a11y), index = (p - 1) × 3 + focus + 1. 13^4 = 28,561 plans.
// Each half, in order: if nobody is on the team, coverage C falls by decay; build adds build × p to C (cap 1); a11y adds
// audit × p to the audited share U (cap 1); then a share C × (base + perSupport × p_support) of the teams not yet on the
// system joins (A, a count that can be fractional: an expected value). The half's benefit is
//   A × C × (hours × rate + consistencyDefects × consistencyCost + a11yDefects × a11yCost × U),
// and the team costs p × person. After half 4, the tail adds tail × the half-4 benefit (the system keeps paying; no team).
// Value = all benefits − all team cost. Doing nothing is worth 0. Score = 100 × value ÷ best value.
// This engine tracks the number of teams on the system. Checked against math/designsystem.py, which tracks each team's
// chance of being on it in exact fractions, on every build.
(function (root) {
  'use strict';
  const frac = s => { const m = /^(-?\d+)\/(\d+)$/.exec(String(s)); return m ? +m[1] / +m[2] : +s; };
  function params(d) {
    return { teams: d.teams, halves: d.halves, maxP: d.maxPeople, build: frac(d.build), audit: frac(d.audit), decay: frac(d.decay), base: frac(d.base), perSup: frac(d.perSupport),
      perTeam: d.hours * d.rate + d.consistencyDefects * d.consistencyCost, a11yTeam: d.a11yDefects * d.a11yCost, person: d.person, tail: d.tail };
  }
  function validate(d) {
    const e = [];
    if (d.halves !== 4 || d.maxPeople !== 4 || d.focuses.length !== 3) e.push('four half-years, up to four people, three focuses');
    if (d.focuses.map(f => f.id).join() !== 'build,adopt,a11y') e.push('focuses build, adopt, a11y in that order');
    for (const k of ['build', 'audit', 'decay', 'base', 'perSupport']) { const v = frac(d[k]); if (!(v > 0 && v < 1)) e.push(k + ' between 0 and 1'); }
    if (frac(d.base) + frac(d.perSupport) * d.maxPeople > 1) e.push('adoption share at most 1');
    return e;
  }
  const N = 13, CHOICES = 13;
  const choice = c => c === 0 ? { people: 0, focus: null } : { people: Math.floor((c - 1) / 3) + 1, focus: ['build', 'adopt', 'a11y'][(c - 1) % 3] };
  const code = (people, focus) => people === 0 ? 0 : (people - 1) * 3 + ['build', 'adopt', 'a11y'].indexOf(focus) + 1;
  // plan: four choice codes. Returns the state and money after each half.
  function play(d, plan) {
    const P = params(d); let C = 0, U = 0, A = 0, benefit = 0, cost = 0; const halves = [];
    for (let h = 0; h < P.halves; h++) {
      const { people, focus } = choice(plan[h]);
      if (people === 0) C = C * (1 - P.decay);
      if (focus === 'build') C = Math.min(1, C + P.build * people);
      if (focus === 'a11y') U = Math.min(1, U + P.audit * people);
      const share = C * (P.base + P.perSup * (focus === 'adopt' ? people : 0));
      const joined = (P.teams - A) * share; A += joined;
      const b = A * C * (P.perTeam + P.a11yTeam * U), c = people * P.person;
      benefit += b; cost += c;
      halves.push({ people, focus, coverage: C, audited: U, adopted: A, joined, benefit: b, cost: c, net: b - c });
    }
    const tail = P.tail * halves[P.halves - 1].benefit; benefit += tail;
    return { plan: plan.slice(), halves, tail, benefit, cost, value: benefit - cost };
  }
  function all() { const out = []; for (let n = 0; n < Math.pow(N, 4); n++) { const p = []; let k = n; for (let i = 0; i < 4; i++) { p.unshift(k % N); k = Math.floor(k / N); } out.push(p); } return out; }
  const key = plan => plan.map(c => String.fromCharCode(97 + c)).join('');
  const NONE = () => [0, 0, 0, 0];
  function score(r, vb) { return 100 * r.value / vb; }
  // Reference plans for the debrief, each the best plan under a rule the learner might follow.
  //   componentsOnly: four people building components every half (the "build it and they will come" plan).
  //   bigTeam: four people from day one, building first and then supporting adoption for the rest.
  //   noSupport: the best plan that never funds adoption support. noA11y: the best plan that never funds accessibility work.
  function refs(d) {
    let best = null, second = -Infinity, ties = 0, beat = 0, noSupport = null, noA11y = null, positive = 0;
    const plans = all();
    for (const p of plans) {
      const r = play(d, p);
      if (!best || r.value > best.value + 1e-6) { if (best) second = Math.max(second, best.value); best = r; ties = 1; }
      else if (Math.abs(r.value - best.value) <= 1e-6) ties++;
      else second = Math.max(second, r.value);
      if (r.value > 0) positive++;
      const fs = p.map(c => choice(c).focus);
      if (fs.indexOf('adopt') === -1 && (!noSupport || r.value > noSupport.value)) noSupport = r;
      if (fs.indexOf('a11y') === -1 && (!noA11y || r.value > noA11y.value)) noA11y = r;
    }
    const vb = best.value, out = { vb, n: plans.length, ties, second, positive };
    const R = { best: best.plan, componentsOnly: [code(4, 'build'), code(4, 'build'), code(4, 'build'), code(4, 'build')],
      bigTeam: [code(4, 'build'), code(4, 'adopt'), code(4, 'adopt'), code(4, 'adopt')], noSupport: noSupport.plan, noA11y: noA11y.plan, none: NONE() };
    for (const k in R) { const r = play(d, R[k]); out[k] = Object.assign({ score: score(r, vb) }, r); }
    for (const p of plans) if (score(play(d, p), vb) > 100 + 1e-9) beat++;
    out.beat = beat;
    return out;
  }
  const api = { validate, params, choice, code, play, all, key, score, refs, NONE, CHOICES };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.DesignSystemEngine = api;
})(this);
