// Builds build/index.html from index.src.html, the lane data, the decks and the portfolio sim, after validating them.
// Engines come from study-kit, pinned in vendor/study-kit/VERSION. Never edit the vendored files by hand.
// `node build.js --record` adds every current link id to published-ids.json (run after a publish).
'use strict';
const fs = require('fs');
const path = require('path');
const here = __dirname;
const { loadCraft } = require('./vendor/study-kit/tools/craft-parse.js');
const { validateSims } = require('./vendor/study-kit/tools/sims-validate.js');
const L = require('./lanes.js');
const NUM = require('./math/numbers.js');
const SRC = require('./content/sources.js');
const OUT = require('./content/outside.js');

// Id prefixes (proposed Phase 0, Nov 29): Craft packets NS-n, runs NSN-n, role-plays NSL-n. None of the nine local app
// clones uses NS-, NSN- or NSL- as an id (Measured, Nov 29).
const PREFIX = { craft: 'NS', run: 'NSN', rp: 'NSL' };
// Some prefixes the other study apps use for packets, runs, role-plays and mock items (their published-ids.json and
// source, Measured Nov 25 and Nov 29; Dry Run uses many more for its own rooms). A North Star id may not start with one of these
// followed by a dash and a digit.
const TAKEN = ['TP', 'TPN', 'TPL', 'MK', 'BR', 'BRN', 'BRL', 'BP', 'CF', 'RL', 'RN', 'FX', 'RR', 'RP', 'PK', 'RT', 'RTN', 'RTL', 'RTD', 'RTM'];
for (const p of Object.values(PREFIX)) if (TAKEN.indexOf(p) !== -1) { console.error('prefix ' + p + ' is used by another app'); process.exit(1); }

const errors = [];
const laneIds = [], sectionIds = [], seen = new Set();
const claim = (id, w) => { if (seen.has(id)) errors.push(w + ': duplicate id ' + id); seen.add(id); };
// Naming rule: colliding acronyms appear only in brackets after the full title, never alone.
const bareAcronym = t => /\b(CDO|CRO|CPO|CCO)\b/.test(String(t).replace(/\((CDO|CRO|CPO|CCO)\)/g, ''));
// Link ids use the dash form only (#lane-chief-product-officer, #stage-ns-1-1).
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ORDER = 'chief-product-officer,chief-design-officer,chief-digital-officer';
const SIM_ROUTES = ['#run-nsn-1', '#run-nsn-2', '#run-nsn-3'];
for (const ln of L.lanes) {
  if (!ID.test(ln.id)) errors.push('lane ' + ln.id + ': bad id');
  claim(ln.id, 'lane'); laneIds.push(ln.id);
  if (!ln.name || !ln.blurb || !ln.short || !ln.color) errors.push('lane ' + ln.id + ': name, short, blurb and color required');
  for (const t of [ln.name, ln.short, ln.blurb]) if (bareAcronym(t)) errors.push('lane ' + ln.id + ': bare colliding acronym in "' + t + '"');
}
if (laneIds.join() !== ORDER) errors.push('lanes are ' + ORDER + ' in that order (got ' + laneIds.join() + ')');
if (L.lanes.filter(l => l.active).map(l => l.id).join() !== ORDER) errors.push('Phase 4a: all three lanes are open');
const levelIds = (L.levels || []).map(l => l.id);
if (levelIds.join() !== 'director,vp,c-level') errors.push('levels are director, vp, c-level');
const badLevels = v => !Array.isArray(v) || !v.length || v.some(x => levelIds.indexOf(x) === -1);
for (const lane in L.sections) {
  if (laneIds.indexOf(lane) === -1) errors.push('sections for unknown lane ' + lane);
  for (const s of L.sections[lane]) {
    const id = lane + '-' + s.id;
    if (!ID.test(id)) errors.push('section ' + id + ': bad id');
    claim(id, 'section'); sectionIds.push(id);
    if (!s.title || !s.kind || !(s.phase >= 1)) errors.push('section ' + id + ': title, kind and phase required');
    if (s.kind === 'Deck' && !fs.existsSync(path.join(here, 'content', s.deck + '.js'))) errors.push('section ' + id + ': deck ' + s.deck + ' has no content file (leave DECKS_ON false in lanes.js until it exists)');
    if (s.kind === 'Simulation' && SIM_ROUTES.indexOf(s.route) === -1) errors.push('section ' + id + ': a simulation needs a known route');
    if (bareAcronym(s.title)) errors.push('section ' + id + ': bare colliding acronym');
  }
}
for (const lane in L.planned) {
  if (laneIds.indexOf(lane) === -1) errors.push('planned topics for unknown lane ' + lane);
  for (const p of L.planned[lane]) {
    if (!p.title || !p.kind || !(p.phase >= 2)) errors.push('planned ' + lane + ': title, kind and a phase from 2 on required (Phase 1 is built)');
    if (bareAcronym(p.title)) errors.push('planned ' + lane + ': bare colliding acronym in "' + p.title + '"');
  }
}
for (const ln of L.lanes.filter(l => l.active)) if (!(L.sections[ln.id] || []).length && !(L.planned[ln.id] || []).length) errors.push('open lane ' + ln.id + ': sections or planned topics required');

// ---- Decks (Phase 1 outline approved Nov 29: pom1 6 lessons / 15 questions / 12 cards; dio1 5 / 12 / 10). Ported from
// Run Rate's build.js (Nov 29), without its mock, pool and drills.
const FL = NUM.flat(NUM.compute()), used = new Map();
const fill = (s, w) => { try { String(s).replace(/\{\{([a-z0-9.]+)(?:\|([^}]+))?\}\}/gi, (m, k, f) => { used.set(k + '|' + (f || '0'), [k, f || '0']); if (!f && typeof FL[k] === 'number' && !Number.isInteger(FL[k])) errors.push(w + ': {{' + k + '}} is ' + FL[k] + ' but has no format, so it prints rounded to a whole number'); return ''; }); return NUM.fill(s, FL); } catch (e) { errors.push(w + ': ' + e.message); return s; } };
const BLOOM = ['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'];
const OUTLINE = { pom1: { counts: [3, 3, 3, 2, 2, 2], cards: 12 }, dio1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  // Phase 2 (outline claude/north-star-phase2-proposal.md, approved Nov 29): the Chief Product Officer lane.
  psv1: { counts: [3, 3, 2, 2, 2], cards: 10 }, ppi1: { counts: [3, 3, 2, 2, 2], cards: 10 }, prm1: { counts: [3, 3, 2, 2], cards: 8 },
  pog1: { counts: [3, 3, 2, 2, 2], cards: 10 }, pmb1: { counts: [3, 3, 2, 2], cards: 8 }, pcs1: { counts: [3, 3, 2, 2], cards: 8 },
  // Phase 3 (outline claude/north-star-phase3-proposal.md, approved Nov 29): the Chief Design Officer lane.
  dsy1: { counts: [3, 3, 2, 2, 2], cards: 10 }, rso1: { counts: [3, 3, 2, 2], cards: 8 }, dms1: { counts: [3, 3, 2, 2], cards: 8 },
  axg1: { counts: [3, 3, 2, 2, 2], cards: 10 }, dlh1: { counts: [3, 3, 2, 2, 2], cards: 10 }, dcs1: { counts: [3, 3, 2, 2], cards: 8 },
  // Phase 4a (outline claude/north-star-phase4-proposal.md, approved Nov 29): the Chief Digital Officer lane.
  cdc1: { counts: [3, 3, 2, 2], cards: 8 }, dtp1: { counts: [3, 3, 2, 2, 2], cards: 10 }, dce1: { counts: [3, 3, 2, 2], cards: 8 },
  pes1: { counts: [3, 3, 2, 2, 2], cards: 10 }, dom1: { counts: [3, 3, 2, 2, 2], cards: 10 }, dmt1: { counts: [3, 3, 2, 2], cards: 8 } };
const TIER = /\([^()]*\b(Read|Relayed|Inferred|Computed)\b[^()]*\)\s*$/;
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const outLink = k => { if (!OUT[k]) { errors.push('unknown outside link ' + k); return null; } return OUT[k]; };
const deckIds = [].concat(...Object.values(L.sections).map(a => a.filter(s => s.kind === 'Deck').map(s => s.deck)));
// Draft check for decks not yet placed in a lane: DECKCHECK=pom1,dio1 node build.js checks them and writes nothing.
const DECKCHECK = (process.env.DECKCHECK || '').split(',').filter(Boolean);
for (const id of DECKCHECK) if (deckIds.indexOf(id) === -1) deckIds.push(id);
const DECKS = deckIds.map(id => {
  let src;
  try { src = require('./content/' + id + '.js'); } catch (e) { errors.push('deck ' + id + ': cannot load content/' + id + '.js: ' + e.message); return null; }
  const d = src.deck || {}, o = OUTLINE[d.id], w = 'deck ' + d.id;
  if (d.id !== id) errors.push('deck ' + id + ': content/' + id + '.js declares deck id ' + d.id);
  // A deck may carry its own sources: merged into SRC, never overriding a shared key.
  for (const k in (src.sources || {})) {
    if (SRC[k]) errors.push(w + ': source key ' + k + ' already exists'); else SRC[k] = src.sources[k];
    const sv = src.sources[k];
    if (!Array.isArray(sv) || sv.length !== 3 || !/^https?:\/\//.test(sv[1]) || ['Read', 'Relayed', 'Inferred'].indexOf(sv[2]) === -1) errors.push(w + ': source ' + k + ' must be [title, url, Read|Relayed|Inferred]');
    else if (bareAcronym(sv[0])) errors.push(w + ': bare colliding acronym in source ' + k);
    if (k.indexOf(d.id) !== 0) errors.push(w + ': source key ' + k + ' should start with the deck id ' + d.id);
  }
  const sec = [].concat(...Object.keys(L.sections).map(lane => L.sections[lane].filter(s => s.deck === d.id).map(s => Object.assign({ lane }, s))))[0] || {};
  if (!o) errors.push(w + ': no approved outline');
  if (laneIds.indexOf(d.lane) === -1) errors.push(w + ': unknown lane ' + d.lane);
  if (sec.lane !== d.lane && DECKCHECK.indexOf(d.id) === -1) errors.push(w + ': its lane is ' + d.lane + ' but its section is in ' + sec.lane);
  if (!ID.test(d.id || '') || d.prefix !== d.id || d.qPrefix !== String(d.id).toUpperCase() || d.cPrefix !== String(d.id).toUpperCase() + 'C') errors.push(w + ': bad id or prefixes (prefix ' + d.id + ', qPrefix ' + String(d.id).toUpperCase() + ', cPrefix ' + String(d.id).toUpperCase() + 'C)');
  if (!d.title || bareAcronym(d.title)) errors.push(w + ': a title with no bare colliding acronym');
  claim('deck-' + d.id, w);
  const lv = (x, xw) => { if (badLevels(x.levels)) errors.push(xw + ': levels must be a non-empty list of ' + levelIds.join(', ')); return x.levels; };
  const srcLessons = src.lessons || [], srcQs = src.questions || [], srcCards = src.cards || [];
  const lessons = srcLessons.map((l, i) => {
    const lw = 'lesson ' + l.id + ' (' + d.id + ')'; claim(l.id, lw);
    if (l.id !== d.prefix + '-' + (i + 1) || !l.title || !Array.isArray(l.body) || !l.body.length) errors.push(lw + ': id ' + d.prefix + '-n in order, title and body required');
    if (l.status !== 'Draft') errors.push(lw + ': status must be Draft until Kristen reviews');
    for (const p of (l.body || [])) if (!TIER.test(p)) errors.push(lw + ': every paragraph needs a tier tag: ' + String(p).slice(0, 60));
    if (!(l.sources || []).length) errors.push(lw + ': at least one source');
    for (const k of (l.sources || [])) if (!SRC[k]) errors.push(lw + ': unknown source ' + k);
    return { id: l.id, title: l.title, status: l.status, levels: lv(l, lw), body: (l.body || []).map(p => fill(p, lw)), sources: (l.sources || []).map(k => SRC[k]).filter(Boolean), links: (l.links || []).map(outLink).filter(Boolean) };
  });
  if (o && lessons.length !== o.counts.length) errors.push(w + ': ' + o.counts.length + ' lessons in the approved outline, got ' + lessons.length);
  const lessonOf = lid => srcLessons.find(l => l.id === lid);
  const pos = [0, 0, 0, 0];
  const questions = srcQs.map((q, i) => {
    const qw = 'question ' + q.id + ' (' + d.id + ')'; claim(q.id, qw);
    if (q.id !== d.qPrefix + '-' + String(i + 1).padStart(2, '0')) errors.push(qw + ': ids must run ' + d.qPrefix + '-01.. in order');
    const les = lessonOf(q.lesson); if (!les) errors.push(qw + ': unknown lesson ' + q.lesson);
    if (BLOOM.indexOf(q.level) === -1) errors.push(qw + ': level must be one of ' + BLOOM.join(', '));
    if (!Array.isArray(q.options) || q.options.length !== 4 || !(q.answer >= 0 && q.answer < 4) || !q.why || words(q.stem) < 6) { errors.push(qw + ': stem of 6+ words, four options, an answer and a why'); return null; }
    for (let j = 0; j < 4; j++) if (j !== q.answer && !(q.whyNot && q.whyNot[j])) errors.push(qw + ': option ' + j + ' needs a whyNot');
    if (q.whyNot && q.whyNot[q.answer]) errors.push(qw + ': the answer has a whyNot');
    pos[q.answer]++;
    const levels = q.levels || (les && les.levels);
    const out = { id: q.id, levels: lv({ levels }, qw), lesson: q.lesson, level: q.level, status: q.status === undefined ? 'Draft' : q.status, stem: fill(q.stem, qw), options: q.options.map(x => fill(x, qw)), answer: q.answer, why: fill(q.why, qw), whyNot: {} };
    for (const j in (q.whyNot || {})) out.whyNot[j] = fill(q.whyNot[j], qw);
    if (new Set(out.options).size !== 4) errors.push(qw + ': two options print the same text: ' + out.options.join(' | '));
    return out;
  }).filter(Boolean);
  if (o) o.counts.forEach((n, i) => { const got = questions.filter(q => q.lesson === d.prefix + '-' + (i + 1)).length; if (got !== n) errors.push(w + ': lesson ' + d.prefix + '-' + (i + 1) + ' needs ' + n + ' questions (outline), has ' + got); });
  // Answer keys: the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a deck, and each
  // letter is keyed 20–30% of the time.
  let longest = 0;
  for (const q of questions) { const Ls = q.options.map(x => x.length), k = Ls[q.answer], other = Math.max(...Ls.filter((x, j) => j !== q.answer));
    if (k > 1.3 * other) errors.push('question ' + q.id + ' (' + d.id + '): keyed option is ' + (k / other).toFixed(2) + ' times the longest distractor (limit 1.3)');
    if (Ls.every((x, j) => j === q.answer || x < k)) longest++; }
  if (longest > Math.floor(0.3 * questions.length)) errors.push(w + ': keyed option is the longest in ' + longest + ' of ' + questions.length + ' questions (limit ' + Math.floor(0.3 * questions.length) + ')');
  { const n = questions.length, lo = Math.floor(0.2 * n), hi = Math.ceil(0.3 * n);
    if (pos.some(k => k < lo || k > hi)) errors.push(w + ': keyed answers should spread over A–D, each ' + lo + '–' + hi + ' (got ' + pos.join('/') + ')'); }
  const cards = srcCards.map((c, i) => {
    const cw = 'card ' + c.id + ' (' + d.id + ')'; claim(c.id, cw);
    if (c.id !== d.cPrefix + '-' + String(i + 1).padStart(2, '0') || !c.front || !c.back) errors.push(cw + ': id ' + d.cPrefix + '-nn in order, front and back');
    return { id: c.id, levels: lv({ levels: c.levels || levelIds.filter(x => srcLessons.some(l => (l.levels || []).indexOf(x) !== -1)) }, cw), front: fill(c.front, cw), back: fill(c.back, cw), status: c.status === undefined ? 'Draft' : c.status };
  });
  if (o && cards.length !== o.cards) errors.push(w + ': ' + o.cards + ' cards in the approved outline, got ' + cards.length);
  const ln = L.lanes.find(x => x.id === d.lane);
  return { id: d.id, title: d.title, lane: d.lane, laneShort: ln ? ln.short : d.lane, lessons, questions, cards, keyPositions: pos.join('/'), keyLongest: longest };
}).filter(Boolean);
for (const dk of DECKS) for (const t of [dk.title].concat(...dk.lessons.map(l => l.body.concat([l.title])), ...dk.questions.map(q => [q.stem, q.why].concat(q.options, Object.values(q.whyNot))), ...dk.cards.map(c => [c.front, c.back]))) {
  if (/\{\{|NaN|undefined|Infinity/.test(t)) errors.push('deck ' + dk.id + ': unfilled or bad number in: ' + String(t).slice(0, 80));
  if (bareAcronym(t)) errors.push('deck ' + dk.id + ': bare colliding acronym in: ' + String(t).slice(0, 80));
}
const GAMES = [];   // sim ids, filled by the sim blocks below
const lessonIdSet = new Set([].concat(...DECKS.map(d => d.lessons.map(l => l.id))));

// ---- Numbers and the portfolio sim: JS against Python (math/check.js)
const mc = require('./math/check.js').check(Array.from(used.values()));
if (mc.errs.length) errors.push('math cross-check failed:\n  ' + mc.errs.slice(0, 20).join('\n  '));

// ---- Shared helpers for the sims (from Run Rate's build.js)
const usd0 = d => '$' + Math.round(d).toLocaleString('en-US');
const listText = (a, c) => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' ' + (c || 'and') + ' ' + a[a.length - 1];
const simText = (C, V, w) => {
  const f = (t, ww) => t.replace(/\{([A-Za-z0-9]+)\}/g, (m, k) => { if (!(k in V)) { errors.push(w + ' ' + ww + ': unknown {' + k + '}'); return m; } return String(V[k]); });
  C.lesson.forEach((p, i) => { if (!TIER.test(p)) errors.push(w + ' lesson ' + (i + 1) + ': needs a tier tag'); });
  for (const [id] of C.links) if (!lessonIdSet.has(id)) errors.push(w + ': unknown lesson ' + id);
  if (badLevels(C.levels)) errors.push(w + ': bad levels');
  if (C.status !== 'Draft') errors.push(w + ': Draft until Kristen reviews');
  for (const k of C.sources) if (!SRC[k]) errors.push(w + ': unknown source ' + k);
  const out = { id: C.id, title: C.title, status: C.status, levels: C.levels, blurb: f(C.blurb, 'blurb'), briefing: C.briefing.map((p, i) => f(p, 'briefing ' + i)), lesson: C.lesson.map((p, i) => f(p, 'lesson ' + i)),
    links: C.links, outside: C.outside.map(outLink).filter(Boolean), sources: C.sources.map(k => SRC[k]) };
  for (const t of [out.title, out.blurb].concat(out.briefing, out.lesson)) { if (/\{[A-Za-z0-9]+\}|NaN|undefined|null/.test(t)) errors.push(w + ': unfilled text: ' + t.slice(0, 60)); if (bareAcronym(t)) errors.push(w + ': bare colliding acronym in: ' + t.slice(0, 60)); }
  return { out, f };
};

// ---- Product portfolio allocation (NSN-1): engine math/portfolio.js, checked against math/portfolio.py above. Every
// claim the debrief makes is asserted here from the engine.
const PF = require('./math/portfolio.js'), PFD = require('./data/portfolio.json'), PFC = require('./content/portfolio.js');
claim(PFC.id, 'game'); GAMES.push(PFC.id);
const portfolio = (() => {
  const w = 'portfolio', R = mc.portfolio, B = R.best, bets = PFD.bets, ix = id => bets.findIndex(b => b.id === id), name = id => bets[ix(id)].name;
  const sc = r => PF.score(r, R.v0, R.vb).toFixed(1);
  const TRAP = 'scribe', SLOW = 'payer', DUD = 'wellness', CUT = 'sched';
  const t = bets[ix(TRAP)], sl = bets[ix(SLOW)], du = bets[ix(DUD)], cu = bets[ix(CUT)];
  const bestPlan = B.plan, at = (plan, id) => plan[ix(id)];
  const fullIds = bets.filter((b, i) => bestPlan[i] === 5).map(b => b.id), neverIds = bets.filter((b, i) => bestPlan[i] === 1).map(b => b.id);
  // The design rules (spec): a unique best that is neither fund everything nor fund nothing; budget-blocked plans invalid.
  if (R.ties !== 1) errors.push(w + ': the best plan should be unique (' + R.ties + ' tie)');
  if (bestPlan.join('') === '555555' || bestPlan.join('') === '111111') errors.push(w + ': the best plan should be neither fund everything nor fund nothing');
  if (!(R.valid < R.n && R.valid > 0)) errors.push(w + ': the budget should rule out some plans and allow others');
  // Lesson 1: the best plan's shape.
  if (!(at(bestPlan, TRAP) === 3 && neverIds.join() === [DUD, CUT].join() && fullIds.length === 3 && fullIds.indexOf(SLOW) !== -1)) errors.push(w + ' lesson 1: the best plan should fund three bets including ' + SLOW + ' to the end, stop ' + TRAP + ' before quarter 3, never fund ' + DUD + ' and ' + CUT);
  // Lesson 2: fund everything is over budget in quarter 1.
  if (!(R.everything.valid === false && R.everything.overQ === 1)) errors.push(w + ' lesson 2: funding everything should go over budget in quarter 1');
  // Lesson 3: the sunk-cost trap: early signals good, the overrun arrives after quarter 2, quarters 3 and 4 add less than they cost.
  if (!(t.signals[0][0] === 'up' && t.signals[1][0] === 'up' && t.signals[0][2] === 'on' && t.signals[1][2] === 'on' && t.signals[2][2] === 'over')) errors.push(w + ' lesson 3: ' + TRAP + ' should start well and show its overrun after quarter 2');
  const q3Add = t.value[3] - t.value[2], q4Add = t.value[4] - t.value[3];
  if (!(q3Add < t.cost[2] && q4Add < t.cost[3] && t.value[2] - t.cost[0] - t.cost[1] > t.value[1] - t.cost[0])) errors.push(w + ' lesson 3: quarters 3 and 4 of ' + TRAP + ' should each add less than they cost, and quarter 2 more');
  if (!(at(R.sunk.plan, TRAP) === 5 && R.sunk.valid && R.sunk.score < R.usage.score)) errors.push(w + ' lesson 3: the keep-what-started-well plan should fund ' + TRAP + ' to the end, fit the budget and score below the usage plan');
  // Lesson 3 names the rule: the sunk plan funds to the end exactly the bets whose first usage signal is up, which leaves out the slow starter and the dud.
  if (!bets.every((b, i) => (R.sunk.plan[i] === 5) === (b.signals[0][0] === 'up') && (R.sunk.plan[i] === 5 || R.sunk.plan[i] === 1)) || bets.filter(b => b.signals[0][0] !== 'up').map(b => b.id).join() !== [SLOW, DUD].join()) errors.push(w + ' lesson 3: the sunk plan should fund to the end exactly the bets whose first usage is up (all but ' + SLOW + ' and ' + DUD + ')');
  // Lesson 4: the slow starter: flat usage in its first two signals, best funded to the end; the usage plan drops it and keeps the trap one quarter long.
  const slowNet = PF.betResult(sl, 5).net;
  if (!(sl.signals[0][0] !== 'up' && sl.signals[1][0] !== 'up' && sl.signals[2][0] === 'up' && slowNet > 0 && [1, 2, 3, 4].every(s => PF.betResult(sl, s).net < slowNet))) errors.push(w + ' lesson 4: ' + SLOW + ' should show flat usage twice, then rise, and be worth most funded to the end');
  if (!(R.usage.valid && at(R.usage.plan, SLOW) === 1 && at(R.usage.plan, TRAP) === 4 && t.signals[2][0] === 'up')) errors.push(w + ' lesson 4: the usage plan should drop ' + SLOW + ' and stop ' + TRAP + ' before quarter 4');
  // Lesson 5: the dud loses money at every length.
  if (![2, 3, 4, 5].every(s => PF.betResult(du, s).net < 0)) errors.push(w + ' lesson 5: ' + DUD + ' should lose money at every length');
  // Lesson 6: the cut bet is positive alone; the best plan that funds it to the end scores lower.
  let withCut = null; for (const p of PF.all()) { if (p[ix(CUT)] !== 5) continue; const r = PF.play(PFD, p); if (r.valid && (!withCut || r.value > withCut.value)) withCut = r; }
  const cutNet = PF.betResult(cu, 5).net;
  if (!(cutNet > 0 && withCut && withCut.value < R.vb)) errors.push(w + ' lesson 6: ' + CUT + ' should be worth something alone and still lose its place');
  if (PF.play(PFD, bestPlan.map((s, i) => bets[i].id === CUT ? 5 : s)).valid) errors.push(w + ' lesson 6: adding ' + CUT + ' to the best plan should break the quarter 1 budget');
  // Lesson 7: the quarter 1 slack, and only the dud fits in it.
  const slack = PFD.budgetQ - B.spendQ[0], fits = bets.filter((b, i) => bestPlan[i] === 1 && b.cost[0] <= slack).map(b => b.id);
  if (!(slack > 0 && fits.join() === DUD)) errors.push(w + ' lesson 7: only ' + DUD + ' should fit in the best plan\'s quarter 1 slack');
  // Rounded scores keep their order.
  if (!(+sc(R.sunk) < +sc(R.usage) && +sc(R.usage) < 100 && +sc(withCut) < 100 && +sc(withCut) > +sc(R.usage))) errors.push(w + ': rounded scores lose their order');
  const V = { company: PFD.company, budget: usd0(PFD.budgetQ), nValid: R.valid.toLocaleString('en-US'), nPlans: R.n.toLocaleString('en-US'),
    betText: listText(bets.map(b => b.name + ' (' + b.kind[0].toLowerCase() + b.kind.slice(1) + ')')),
    bestFull: listText(fullIds.map(name)), trapName: t.name, bestNever: listText(neverIds.map(name), 'or'), bestSpend: usd0(B.spend), bestValue: usd0(B.value),
    allQ1: usd0(R.everything.spendQ[0]), trapQ3Add: usd0(q3Add), trapQ3Cost: usd0(t.cost[2]), trapQ4Add: usd0(q4Add), trapQ4Cost: usd0(t.cost[3]), trapSpent: usd0(t.cost[0] + t.cost[1]),
    sunkScore: sc(R.sunk), slowName: sl.name, slowNet: usd0(slowNet), usageScore: sc(R.usage), dudName: du.name, dudCost1: usd0(du.cost[0]), dudWorth1: usd0(du.value[1]),
    cutName: cu.name, cutNet: usd0(cutNet), withCutScore: sc(withCut), slackQ1: usd0(slack) };
  const { out } = simText(PFC, V, w);
  for (const b of bets) { if (bareAcronym(b.name) || bareAcronym(b.kind)) errors.push(w + ': bare colliding acronym in bet ' + b.id); for (const sg of b.signals) if (bareAcronym(sg[3])) errors.push(w + ': bare colliding acronym in a signal of ' + b.id); }
  const text = p => bets.map((b, i) => b.name + ' ' + (p[i] === 1 ? 'never funded' : p[i] === 5 ? 'to the end' : 'stopped before Q' + p[i])).join(', ');
  return Object.assign(out, { data: PFD, v0: R.v0, vb: R.vb, nValid: R.valid, compared: R.compared,
    ref: ['best', 'usage', 'sunk', 'none', 'everything'].map(k => ({ k, plan: R[k].plan, text: text(R[k].plan), valid: R[k].valid, overQ: R[k].overQ, over: R[k].over, spend: R[k].spend, value: R[k].value, score: R[k].score })) });
})();

// ---- Design system adoption (NSN-2): engine math/designsystem.js, checked against math/designsystem.py above. Every claim
// the debrief makes is asserted here from the engine.
const DS = require('./math/designsystem.js'), DSD = require('./data/designsystem.json'), DSC = require('./content/designsystem.js');
claim(DSC.id, 'game'); GAMES.push(DSC.id);
const designsystem = (() => {
  const w = 'design system', R = mc.designsystem, B = R.best, P = DS.params(DSD), F = id => DSD.focuses.find(x => x.id === id);
  const sc = r => DS.score(r, R.vb).toFixed(1), cnt = x => (Math.round(x * 10) / 10).toFixed(1), pct = x => Math.round(100 * x) + '%';
  const ON = { build: 'building components', adopt: 'supporting adoption', a11y: 'on accessibility work' };
  const halfText = h => h.people === 0 ? 'nobody' : h.people + (h.people === 1 ? ' person ' : ' people ') + ON[h.focus];
  const planText = r => r.halves.map((h, i) => 'half-year ' + (i + 1) + ', ' + halfText(h)).join('; ');
  const last = r => r.halves[r.halves.length - 1];
  // Design rules: a unique best that uses every focus, is neither the full team every half nor doing nothing.
  if (R.ties !== 1) errors.push(w + ': the best plan should be unique (' + R.ties + ' tie)');
  const bf = B.halves.map(h => h.focus);
  if (!(bf.indexOf('build') !== -1 && bf.indexOf('adopt') !== -1 && bf.indexOf('a11y') !== -1)) errors.push(w + ': the best plan should use all three focuses');
  // Lesson 1: build, build, support, accessibility.
  if (bf.join() !== 'build,build,adopt,a11y') errors.push(w + ' lesson 1: the best plan should build twice, then support adoption, then do accessibility work');
  // Lesson 2: three people in half 2 finish coverage; four add nothing.
  const alt = B.plan.slice(); alt[1] = DS.code(4, 'build'); const A4 = DS.play(DSD, alt);
  if (!(B.halves[1].people === 3 && B.halves[1].coverage === 1 && A4.halves[1].coverage === 1 && Math.abs(A4.value - (R.vb - P.person)) < 1e-6)) errors.push(w + ' lesson 2: three people in half 2 should finish coverage, and a fourth should cost one salary and add nothing');
  // Lesson 3: components only: coverage complete by half 2, few teams adopt, value below zero.
  const CO = R.componentsOnly;
  if (!(CO.halves[1].coverage === 1 && CO.value < 0 && last(CO).adopted < last(B).adopted / 2)) errors.push(w + ' lesson 3: components only should finish coverage by half 2, adopt few teams and lose money');
  // Lesson 4: big team: more teams adopt than the best plan, coverage stuck below 1, scores well below the best.
  const BT = R.bigTeam;
  if (!(last(BT).adopted > last(B).adopted && last(BT).coverage < 1 && BT.value > 0 && BT.value < R.vb / 2)) errors.push(w + ' lesson 4: the big team should adopt more teams than the best plan with coverage below 100% and score under 50');
  // Lesson 5: no support scores low; no accessibility spends its last half on support and scores below the best.
  const NS = R.noSupport, NA = R.noA11y;
  if (!(NS.value < BT.value && NA.halves[3].focus === 'adopt' && NA.plan.slice(0, 3).join() === B.plan.slice(0, 3).join() && NA.value < R.vb)) errors.push(w + ' lesson 5: the best no-support plan should score below the big team; the best no-accessibility plan should match the best for three half-years and support in the fourth');
  // Lesson 6: swapping the last two halves is worse.
  const SW = DS.play(DSD, [B.plan[0], B.plan[1], B.plan[3], B.plan[2]]);
  // The swap ends in the same state: the gap is the third half-year.
  const lastSame = (a, b) => ['coverage', 'audited'].every(k => Math.abs(a[k] - b[k]) < 1e-9) && Math.abs(a.adopted - b.adopted) < 1e-9;
  if (!lastSame(last(SW), last(B)) || !(SW.halves[2].adopted < B.halves[2].adopted)) errors.push(w + ' lesson 6: the swapped plan should end where the best plan ends, with fewer teams on the system in half-year 3');
  let nZero = 0; for (const p of DS.all()) if (Math.abs(DS.play(DSD, p).value) < 1e-9) nZero++;
  if (!(SW.value < NA.value)) errors.push(w + ' lesson 6: accessibility before support should be worth less than never doing accessibility work');
  if (!(+sc(CO) < 0 && +sc(NS) < +sc(BT) && +sc(BT) < +sc(NA) && +sc(NA) < 100)) errors.push(w + ': rounded scores lose their order');
  const V = { company: DSD.company, teams: DSD.teams, person: usd0(DSD.person), maxPeople: DSD.maxPeople, nPlans: R.n.toLocaleString('en-US'), tail: DSD.tail,
    bestText: planText(B), bestCost: usd0(B.cost), bestValue: usd0(B.value), bestAdopted: cnt(last(B).adopted), bestH2People: B.halves[1].people, alt4Value: usd0(A4.value),
    coScore: sc(CO), coAdopted: cnt(last(CO).adopted), btScore: sc(BT), btAdopted: cnt(last(BT).adopted), btCoverage: pct(last(BT).coverage),
    nsScore: sc(NS), naScore: sc(NA), a11yGain: usd0(R.vb - NA.value), swapValue: usd0(SW.value),
    decayPct: Math.round(100 * P.decay) + '%', nLose: (R.n - R.positive - nZero).toLocaleString('en-US'), bestH3Adopted: cnt(B.halves[2].adopted), swapH3Adopted: cnt(SW.halves[2].adopted) };
  const { out } = simText(DSC, V, w);
  for (const x of DSD.focuses) if (bareAcronym(x.name)) errors.push(w + ': bare colliding acronym in focus ' + x.id);
  const ref = k => ({ k, plan: R[k].plan, text: planText(R[k]), value: R[k].value, cost: R[k].cost, score: R[k].score });
  return Object.assign(out, { data: DSD, vb: R.vb, n: R.n, compared: R.compared, ref: ['best', 'noA11y', 'bigTeam', 'noSupport', 'none', 'componentsOnly'].map(ref) });
})();

// ---- Digital transformation program (NSN-3): engine math/transformation.js, checked against math/transformation.py
// above. Every claim the debrief makes is asserted here from the engine.
const DT = require('./math/transformation.js'), DTD = require('./data/transformation.json'), DTC = require('./content/transformation.js');
claim(DTC.id, 'game'); GAMES.push(DTC.id);
const transformation = (() => {
  const w = 'transformation', R = mc.transformation, B = R.best, I = DTD.initiatives, ix = id => DT.ixOf(DTD, id), it = id => I[ix(id)];
  const sc = r => DT.score(r, R.vb).toFixed(1), lc = s => s[0].toLowerCase() + s.slice(1);
  const planText = r => I.map((x, i) => x.name + (r.plan[i] ? ' in quarter ' + r.plan[i] : ' never')).join(', ');
  const cdp = it('cdp'), app = it('app'), api = it('api'), ret = it('retire'), tr = it('train');
  if (R.ties !== 1) errors.push(w + ': the best plan should be unique (' + R.ties + ' tie)');
  if (B.plan.some(s => !s)) errors.push(w + ' lesson 1: the best plan should start every initiative');
  // Lesson 2: everything in quarter 1 is blocked by the dependency, and its quarter 1 load passes capacity.
  const AQ1 = DT.loadIn(DTD, R.allAtOnce.plan, 1);
  if (!(R.allAtOnce.problem && R.allAtOnce.problem.kind === 'dep' && R.allAtOnce.problem.id === 'app' && AQ1 > DTD.capacity)) errors.push(w + ' lesson 2: everything in quarter 1 should fail on the app\'s dependency and over capacity');
  // Lesson 3: the data platform pays less than the app and retirement, starts first, and three initiatives depend on it (two directly, one through the app).
  const dependents = I.filter(x => x.dep === 'cdp').map(x => x.name);
  if (!(cdp.value < app.value && cdp.value < ret.value && B.plan[ix('cdp')] === 1 && dependents.length === 2 && ret.dep === 'app' && app.dep === 'cdp' && R.noCdp.value < R.vb / 2)) errors.push(w + ' lesson 3: the data platform should start first and carry the dependents');
  // Lesson 4: without training, the retirement and API cannot overlap; the best plan overlaps them in a quarter where training lifts capacity.
  let crunchQ = null; for (let q = 1; q <= DTD.quarters; q++) { const run = id => B.plan[ix(id)] && q >= B.plan[ix(id)] && q < B.plan[ix(id)] + it(id).dur; if (run('retire') && run('api')) { crunchQ = q; break; } }
  const crunchLoad = crunchQ && DT.loadIn(DTD, B.plan, crunchQ), capAfter = crunchQ && DT.capacityIn(DTD, B.plan, crunchQ);
  if (!(tr.value === 0 && crunchQ && crunchLoad === ret.load + api.load && crunchLoad > DTD.capacity && crunchLoad <= capAfter && capAfter === DTD.capacity + tr.capacity && R.noTrain.value < R.vb)) errors.push(w + ' lesson 4: the best plan should overlap retirement and the API in a quarter only training makes room for');
  // Lesson 5: retirement last; most of its worth arrives in the tail.
  const retS = B.plan[ix('retire')], retLive = retS + ret.dur, retTail = ret.value * DTD.tail, retWorth = B.items[ix('retire')].worth;
  if (!(retS === Math.max(...B.plan) && retLive <= DTD.quarters && retTail > retWorth / 2 && R.noRetire.value < R.noTrain.value)) errors.push(w + ' lesson 5: retirement should start last, go live by quarter 8 and earn most of its worth after the plan');
  // Lesson 6: the tail share of the best plan.
  const tailValue = B.items.reduce((a, x, i) => a + (x.live ? I[i].value * DTD.tail : 0), 0);
  // The earliest the retirement can start: the chain data platform -> app -> retirement.
  const retireEarliest = 1 + cdp.dur + app.dur;
  if (!(retireEarliest === DTD.lastStart && retS === retireEarliest)) errors.push(w + ' lesson 5: the dependency chain should make quarter ' + DTD.lastStart + ' the earliest and only start for retirement');
  // Lesson 6: the best plan judged with no tail.
  const noTail = Object.assign({}, DTD, { tail: 0 }); let inPlan = null;
  for (const p of DT.all()) { const r = DT.play(noTail, p); if (r.valid && (!inPlan || r.value > inPlan.value)) inPlan = r; }
  if (!(inPlan.plan[ix('retire')] === 0 && inPlan.plan[ix('api')] === 0 && inPlan.plan[ix('train')] === 0)) errors.push(w + ' lesson 6: with no tail the best plan should skip retirement, the API and training');
  if (!(tailValue > 0 && tailValue < B.worth)) errors.push(w + ' lesson 6: the tail should be part of the best plan\'s worth');
  if (!(+sc(R.noCdp) < +sc(R.noRetire) && +sc(R.noRetire) < +sc(R.noTrain) && +sc(R.noTrain) < 100)) errors.push(w + ': rounded scores lose their order');
  const V = { company: DTD.company, lastStart: DTD.lastStart, capacity: DTD.capacity, tail: DTD.tail, nValid: R.valid.toLocaleString('en-US'), nPlans: R.n.toLocaleString('en-US'),
    itemText: listText(I.map(x => x.name + ' (' + lc(x.kind) + ')')), depText: listText(I.filter(x => x.dep).map(x => x.name + ' needs ' + it(x.dep).name)) , trainName: tr.name, trainCap: tr.capacity,
    bestText: planText(B), bestCost: usd0(B.cost), bestValue: usd0(B.value), appName: app.name, cdpName: cdp.name, cdpLiveEarliest: 1 + cdp.dur, allQ1Load: AQ1,
    dependents: listText(dependents) + ', and through ' + app.name + ', ' + ret.name, retireName: ret.name, noCdpScore: sc(R.noCdp), noTrainScore: sc(R.noTrain), crunchQ, retireLoad: ret.load, apiName: api.name, apiLoad: api.load, crunchLoad, capAfter,
    legacy: 'the legacy portal', noRetireScore: sc(R.noRetire), retireLive: retLive, retireTail: usd0(retTail), retireWorth: usd0(retWorth), tailValue: usd0(tailValue), retireEarliest, bestWorth: usd0(B.worth),
    inPlanText: listText(I.filter((x, i) => inPlan.plan[i]).map((x) => x.name + ' in quarter ' + inPlan.plan[ix(x.id)])) + ', and nothing else' };
  const { out } = simText(DTC, V, w);
  for (const x of I) if (bareAcronym(x.name) || bareAcronym(x.blurb) || bareAcronym(x.kind)) errors.push(w + ': bare colliding acronym in ' + x.id);
  const ref = k => ({ k, plan: R[k].plan, text: planText(R[k]), valid: R[k].valid, problem: R[k].problem, value: R[k].value, cost: R[k].cost, score: R[k].score });
  return Object.assign(out, { data: DTD, vb: R.vb, n: R.n, nValid: R.valid, compared: R.compared, ref: ['best', 'noTrain', 'noRetire', 'noCdp', 'none', 'allAtOnce'].map(ref) });
})();

// Engines (Phase 4b, outline approved Nov 29): Craft packets NS-n (content/craft/ns-n.js + craft-src/*.md, numbers filled
// from math/ into build/craft/) and role-plays NSL-n (content/roleplay/nsl-n.js), validated by study-kit's tools, as in
// Run Rate. Each item carries lane, section and levels; each stage carries the level it practises. Each item sits in its
// own chair's lane (decision 4B).
const listJs = d => fs.existsSync(path.join(here, d)) ? fs.readdirSync(path.join(here, d)).filter(x => /\.js$/.test(x)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })) : [];
const craftDefs = listJs('content/craft').map(f => require('./content/craft/' + f));
const craftDir = path.join(here, 'build', 'craft'); fs.mkdirSync(craftDir, { recursive: true });
for (const d of craftDefs) {
  try { fs.writeFileSync(path.join(craftDir, d.file), fill(fs.readFileSync(path.join(here, 'craft-src', d.file), 'utf8'), 'packet ' + d.id)); } catch (e) { errors.push('packet ' + d.id + ': ' + e.message); }
  for (const st of d.stages) st.checklist = st.checklist.map(x => fill(x, 'stage ' + st.id));
}
const craft = loadCraft(craftDefs, { dir: craftDir, idPrefix: PREFIX.craft, lessonIds: lessonIdSet, takenIds: new Set() });
errors.push(...craft.errors);
const rpDefs = listJs('content/roleplay').map(f => require('./content/roleplay/' + f)(fill));
const sims = validateSims({ runs: [], roleplays: rpDefs, runPrefix: PREFIX.run, rpPrefix: PREFIX.rp, lessonIds: lessonIdSet, takenIds: new Set(craft.ids.concat(GAMES)) });
errors.push(...sims.errors);
for (const x of [].concat(craftDefs, rpDefs)) {
  if (sectionIds.indexOf(x.lane + '-' + x.section) === -1) errors.push(x.id + ': unknown section ' + x.lane + '-' + x.section);
  if (badLevels(x.levels)) errors.push(x.id + ': levels must be a non-empty list of director, vp, c-level');
  if (x.status !== 'Draft') errors.push(x.id + ': Draft until Kristen reviews');
}
for (const d of craftDefs) for (const st of d.stages) if (['director', 'vp', 'c-level'].indexOf(st.level) === -1) errors.push(st.id + ': stage level must be director, vp or c-level');
for (const p of craft.packets) { const d = craftDefs.find(x => x.id === p.id); p.lane = d.lane; p.outside = (d.outside || []).map(outLink).filter(Boolean); p.levels = d.levels; p.section = d.section; p.status = d.status; p.stages.forEach((st, i) => { st.level = d.stages[i].level; }); }
const ptexts = [].concat(...craft.packets.map(p => [p.title, p.role, p.blurb, JSON.stringify(p.lead), JSON.stringify(p.sections), JSON.stringify(p.key), JSON.stringify(p.grading), p.taskLead, p.planted].concat(p.taskList, p.stages.map(st => JSON.stringify(st)))), sims.roleplays.map(r => JSON.stringify(r)));
for (const t of ptexts) {
  if (/\{\{|NaN|Infinity|undefined/.test(t)) errors.push('unfilled or bad number in a packet or role-play: ' + String(t).slice(0, 80));
  if (bareAcronym(t)) errors.push('bare colliding acronym in a packet or role-play: ' + String(t).slice(0, 80));
}
for (const id of [].concat(craft.ids, sims.ids, GAMES)) if (TAKEN.some(p => new RegExp('^' + p + '-\\d').test(id))) errors.push(id + ': starts with a prefix another app uses');

// Published link ids: the build refuses to drop any.
const PUB = path.join(here, 'published-ids.json');
const pub = JSON.parse(fs.readFileSync(PUB, 'utf8'));
const now = { lanes: laneIds, sections: sectionIds, craft: craft.ids, sims: sims.ids,
  lessons: [].concat(...DECKS.map(d => d.lessons.map(l => l.id))), questions: [].concat(...DECKS.map(d => d.questions.map(q => q.id))),
  cards: [].concat(...DECKS.map(d => d.cards.map(c => c.id))), decks: DECKS.map(d => d.id), games: GAMES };
for (const k of Object.keys(pub)) if (k !== 'note' && !(k in now)) errors.push('published-ids.json has an unknown kind ' + k);
for (const k of Object.keys(now)) for (const id of (pub[k] || [])) if (now[k].indexOf(id) === -1) errors.push('published ' + k + ' id ' + id + ' is missing; links depend on it');
if (DECKCHECK.length) { const e = errors.filter(x => DECKCHECK.some(id => x.toLowerCase().indexOf(id) !== -1) || /bare colliding|unfilled|unknown (source|outside)|math cross-check/.test(x)); console.log(e.length ? e.join('\n') : 'deck check clean: ' + DECKCHECK.join(', ') + ' (' + DECKS.filter(d => DECKCHECK.indexOf(d.id) !== -1).map(d => d.id + ' ' + d.lessons.length + '/' + d.questions.length + '/' + d.cards.length + ' keys ' + d.keyPositions + ' longest ' + d.keyLongest).join(', ') + ')'); process.exit(e.length ? 1 : 0); }
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
if (process.argv.includes('--record')) {
  const rec = { note: pub.note };
  for (const k of Object.keys(now)) rec[k] = Array.from(new Set((pub[k] || []).concat(now[k])));
  fs.writeFileSync(PUB, JSON.stringify(rec, null, 1) + '\n');
  console.log('recorded', Object.keys(now).map(k => rec[k].length + ' ' + k).join(', '));
}

const read = f => fs.readFileSync(path.join(here, f), 'utf8');
const kitVersion = read('vendor/study-kit/VERSION').split('\n')[0].trim();
const bank = { levels: L.levels, lanes: L.lanes, sections: L.sections, planned: L.planned, exam: L.exam, craft: craft.packets, runs: sims.runs, roleplays: sims.roleplays, kitVersion, prefix: PREFIX, decks: DECKS, portfolio, designsystem, transformation };
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
const json = JSON.stringify(bank).replace(/<\//g, '<\\/').split(LS).join('\\u2028').split(PS).join('\\u2029');
const tpl = read('index.src.html');
for (const t of ['__BANK__', '__STUDY_KIT__', '__SHELL_CSS__', '__KIT_CSS__', '__PF_ENGINE__', '__DS_ENGINE__', '__DT_ENGINE__']) if (tpl.split(t).length !== 2) { console.error('template must contain one ' + t); process.exit(1); }
const kit = read('vendor/study-kit/study-kit.js').replace(/<\//g, '<\\/');
const pfEngine = read('math/portfolio.js').replace(/<\//g, '<\\/'), dsEngine = read('math/designsystem.js').replace(/<\//g, '<\\/'), dtEngine = read('math/transformation.js').replace(/<\//g, '<\\/');
const out = tpl.replace('__SHELL_CSS__', () => read('vendor/study-kit/shell.css')).replace('__KIT_CSS__', () => read('vendor/study-kit/study-kit.css'))
  .replace('__STUDY_KIT__', () => kit).replace('__PF_ENGINE__', () => pfEngine).replace('__DS_ENGINE__', () => dsEngine).replace('__DT_ENGINE__', () => dtEngine).replace('__BANK__', () => json);
fs.mkdirSync(path.join(here, 'build'), { recursive: true });
fs.writeFileSync(path.join(here, 'build', 'index.html'), out);
console.log('study-kit', kitVersion, '· lanes', laneIds.length, '(open: ' + L.lanes.filter(l => l.active).map(l => l.id).join(', ') + ') · sections', sectionIds.length,
  '· decks', DECKS.map(d => d.id + ' ' + d.lessons.length + '/' + d.questions.length + '/' + d.cards.length + ' keys ' + d.keyPositions + ' longest ' + d.keyLongest).join(', ') || 'none', '· craft', craft.packets.length, '· runs', sims.runs.length, '· role-plays', sims.roleplays.length, '· portfolio', portfolio.ref.map(r => r.k + ' ' + r.plan.join('') + ' ' + (r.valid ? r.score.toFixed(1) : 'over budget in Q' + r.overQ)).join(' '), '(' + portfolio.nValid + ' of 15625 valid) · design system', designsystem.ref.map(r => r.k + ' ' + DS.key(r.plan) + ' ' + r.score.toFixed(1)).join(' '), '· transformation', transformation.ref.map(r => r.k + ' ' + r.plan.join('') + ' ' + (r.valid ? r.score.toFixed(1) : 'invalid')).join(' '), '· values checked', mc.n, '· bytes', Buffer.byteLength(out));
