// Runs the Python twins and compares. Called by build.js before anything is built.
//   numbers: every deck number within 1e-9 (relative), and every placeholder the content uses prints the same text.
//   portfolio sim (NSN-1): validity of all 15,625 plans, every valid plan's value and score, the counts and the best plan.
//   design system sim (NSN-2): every one of the 28,561 plans' value and score, the best plan and its uniqueness.
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');
const NJ = require('./numbers.js'), PF = require('./portfolio.js'), PFD = require('../data/portfolio.json');
const DS = require('./designsystem.js'), DSD = require('../data/designsystem.json');
const DT = require('./transformation.js'), DTD = require('../data/transformation.json');

function py(file, input, args) { return JSON.parse(execFileSync('python3', ['-I', path.join(__dirname, file)].concat(args || []), { input: input || '', maxBuffer: 1 << 28, timeout: 600000 }).toString()); }

function check(usedFormats) {
  const errs = []; let n = 0;
  // ---- deck numbers
  const J = NJ.flat(NJ.compute()), P = py('numbers.py');
  for (const k of new Set(Object.keys(J).concat(Object.keys(P)))) {
    n++;
    if (!(k in J) || !(k in P)) { errs.push('number ' + k + ' only in ' + (k in J ? 'JS' : 'Python')); continue; }
    if (Math.abs(J[k] - P[k]) > 1e-9 * Math.max(1, Math.abs(P[k]))) errs.push('number ' + k + ': JS ' + J[k] + ' vs Python ' + P[k]);
  }
  const fm = (usedFormats || []).filter(u => u[0] in J);
  if (fm.length) { const PF = py('numbers.py', JSON.stringify(fm), ['--fmt']);
    for (const [k, f] of fm) { n++; if (NJ.fmt(J[k], f) !== PF[k + '|' + f]) errs.push('number ' + k + '|' + f + ' prints ' + NJ.fmt(J[k], f) + ' in JS and ' + PF[k + '|' + f] + ' in Python'); } }
  // ---- portfolio sim (NSN-1): all 15,625 plans in both engines. Validity must agree for every plan; value and score
  // must agree for every valid plan (the twin uses exact fractions); counts, the best plan and its uniqueness must agree.
  const pv = PF.validate(PFD); if (pv.length) errs.push('portfolio data: ' + pv.join('; '));
  const pRefs = PF.refs(PFD), PP = py('portfolio.py');
  if (PP.n !== pRefs.n || PP.valid !== pRefs.valid) errs.push('portfolio: plan counts differ (JS ' + pRefs.n + '/' + pRefs.valid + ' valid, Python ' + PP.n + '/' + PP.valid + ')');
  let pValid = 0;
  for (const plan of PF.all()) { const key = plan.join(''), a = PF.play(PFD, plan), b = PP.plans[key]; n++;
    if (!b) { errs.push('portfolio plan ' + key + ' missing in Python'); continue; }
    if (a.valid !== b[0]) { errs.push('portfolio plan ' + key + ': valid in ' + (a.valid ? 'JS' : 'Python') + ' only'); continue; }
    if (!a.valid) continue;
    pValid++; n += 2;
    if (Math.abs(a.value - b[1]) > 1e-6) errs.push('portfolio plan ' + key + ' value: JS ' + a.value + ' vs Python ' + b[1]);
    if (Math.abs(PF.score(a, pRefs.v0, pRefs.vb) - b[2]) > 1e-9) errs.push('portfolio plan ' + key + ' score: JS ' + PF.score(a, pRefs.v0, pRefs.vb) + ' vs Python ' + b[2]); }
  if (pValid !== pRefs.valid) errs.push('portfolio: compared ' + pValid + ' valid plans, expected ' + pRefs.valid);
  n++; if (pRefs.best.plan.join('') !== PP.best.join('') || Math.abs(pRefs.vb - PP.bestValue) > 1e-6 || PP.ties !== 1 || pRefs.ties !== 1) errs.push('portfolio: best plan differs or is not unique (JS ' + pRefs.best.plan.join('') + ' x' + pRefs.ties + ', Python ' + PP.best.join('') + ' x' + PP.ties + ')');
  if (pRefs.beat) errs.push('portfolio: ' + pRefs.beat + ' plans score above 100');
  // ---- design system sim (NSN-2): all 28,561 plans in both engines (the twin follows each team in exact fractions).
  const dv = DS.validate(DSD); if (dv.length) errs.push('design system data: ' + dv.join('; '));
  const dRefs = DS.refs(DSD), DP = py('designsystem.py');
  if (DP.n !== dRefs.n) errs.push('design system: plan counts differ (JS ' + dRefs.n + ', Python ' + DP.n + ')');
  let dCompared = 0;
  for (const plan of DS.all()) { const k = DS.key(plan), a = DS.play(DSD, plan), b = DP.plans[k]; n += 2;
    if (!b) { errs.push('design system plan ' + k + ' missing in Python'); continue; }
    dCompared++;
    if (Math.abs(a.value - b[0]) > 1e-6) errs.push('design system plan ' + k + ' value: JS ' + a.value + ' vs Python ' + b[0]);
    if (Math.abs(DS.score(a, dRefs.vb) - b[1]) > 1e-9) errs.push('design system plan ' + k + ' score: JS ' + DS.score(a, dRefs.vb) + ' vs Python ' + b[1]); }
  n++; if (DS.key(dRefs.best.plan) !== DP.best || Math.abs(dRefs.vb - DP.bestValue) > 1e-6 || DP.ties !== 1 || dRefs.ties !== 1) errs.push('design system: best plan differs or is not unique (JS ' + DS.key(dRefs.best.plan) + ' x' + dRefs.ties + ', Python ' + DP.best + ' x' + DP.ties + ')');
  if (dRefs.beat) errs.push('design system: ' + dRefs.beat + ' plans score above 100');
  // ---- transformation sim (NSN-3): all 117,649 plans; validity must agree for every plan, value and score for every valid one.
  const tv = DT.validate(DTD); if (tv.length) errs.push('transformation data: ' + tv.join('; '));
  const tRefs = DT.refs(DTD), TP = py('transformation.py');
  if (TP.n !== tRefs.n || TP.valid !== tRefs.valid) errs.push('transformation: plan counts differ (JS ' + tRefs.n + '/' + tRefs.valid + ', Python ' + TP.n + '/' + TP.valid + ')');
  let tCompared = 0;
  for (const plan of DT.all()) { const k = plan.join(''), a = DT.play(DTD, plan), b = TP.plans[k]; n++;
    if (a.valid !== !!b) { errs.push('transformation plan ' + k + ': valid in ' + (a.valid ? 'JS' : 'Python') + ' only'); continue; }
    if (!a.valid) continue;
    tCompared++; n += 2;
    if (Math.abs(a.value - b[0]) > 1e-6) errs.push('transformation plan ' + k + ' value: JS ' + a.value + ' vs Python ' + b[0]);
    if (Math.abs(DT.score(a, tRefs.vb) - b[1]) > 1e-9) errs.push('transformation plan ' + k + ' score differs'); }
  n++; if (tRefs.best.plan.join('') !== TP.best || Math.abs(tRefs.vb - TP.bestValue) > 1e-6 || TP.ties !== 1 || tRefs.ties !== 1) errs.push('transformation: best plan differs or is not unique (JS ' + tRefs.best.plan.join('') + ' x' + tRefs.ties + ', Python ' + TP.best + ' x' + TP.ties + ')');
  if (tRefs.beat) errs.push('transformation: ' + tRefs.beat + ' plans score above 100');
  return { errs, n, portfolio: Object.assign(pRefs, { compared: pValid }), designsystem: Object.assign(dRefs, { compared: dCompared }), transformation: Object.assign(tRefs, { compared: tCompared }) };
}
module.exports = { check };
if (require.main === module) { const r = check(); console.log(r.errs.length ? r.errs.join('\n') : 'ok, ' + r.n + ' values'); }
