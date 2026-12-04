// Click-tests build/index.html in headless Chrome: every screen at 360, 390 and 414 px in light and dark with no
// horizontal overflow (study-kit's width helper), the lane picker, routes, the level filter, the theme switch, the decks in
// the bank (shapes, every keyed answer marked Right, why-nots, cards, the level filter), the portfolio sim NSN-1 (reference
// plans played through the page equal the engine, the budget block, a draft surviving a reload, abandon), the in-page
// confirm dialog, persistence after a reload, and study-kit's idle-write check against a database stand-in that sorts keys.
// The deck checks follow BANK.decks, so they run with lanes.js DECKS_ON false (no decks) or true (pom1 and dio1).
// The stand-in lives in the test process (exposeBinding), so it survives the reload that plays the second device.
// Native dialogs are stubbed to fail loudly: the claude.ai frame refuses window.confirm.
// Run: node build.js && node test.js
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('/opt/npm-tools/node_modules/playwright'); } })();
const { overflow, shell, WIDTHS, SCHEMES } = require('./vendor/study-kit/widths.js');
const PE = require('./math/portfolio.js'), DE = require('./math/designsystem.js'), TE = require('./math/transformation.js');

const SCRATCH = process.env.SCRATCH || require('os').tmpdir();
// claude.ai serves the artifact body inside its own document; shell() reproduces that wrapper.
const html = fs.readFileSync(path.join(__dirname, 'build', 'index.html'), 'utf8');
const body = html.replace(/^[\s\S]*?<head>/, '').replace(/<\/head>\s*<body>/, '').replace(/<\/body>\s*<\/html>\s*$/, '').replace(/<meta[^>]*>/g, '').replace(/<title>.*?<\/title>/, '');
const file = path.join(SCRATCH, 'north-star-test.html');
fs.writeFileSync(file, shell(body));
const URL = 'file://' + file;
const BANK = JSON.parse(/const BANK = (.*?);<\/script>/s.exec(html)[1]);
const PFB = BANK.portfolio, PFD = PFB.data, PF_REFS = PE.refs(PFD), REF = k => PFB.ref.find(x => x.k === k);
const DSB = BANK.designsystem, DSD = DSB.data, DS_REFS = DE.refs(DSD), DREF = k => DSB.ref.find(x => x.k === k);
const DTB = BANK.transformation, DTD = DTB.data, DT_REFS = TE.refs(DTD), TREF = k => DTB.ref.find(x => x.k === k);
const OUTLINE = { pom1: [6, 15, 12], dio1: [5, 12, 10], psv1: [5, 12, 10], ppi1: [5, 12, 10], prm1: [4, 10, 8], pog1: [5, 12, 10], pmb1: [4, 10, 8], pcs1: [4, 10, 8], dsy1: [5, 12, 10], rso1: [4, 10, 8], dms1: [4, 10, 8], axg1: [5, 12, 10], dlh1: [5, 12, 10], dcs1: [4, 10, 8], cdc1: [4, 10, 8], dtp1: [5, 12, 10], dce1: [4, 10, 8], pes1: [5, 12, 10], dom1: [5, 12, 10], dmt1: [4, 10, 8] };
const BARE = t => /\b(CDO|CRO|CPO|CCO)\b/.test(String(t).replace(/\((CDO|CRO|CPO|CCO)\)/g, ''));
const NO_NATIVE = () => { for (const k of ['alert', 'confirm', 'prompt']) window[k] = () => { throw new Error('native ' + k + ' called'); }; };

let pass = 0; const fails = [];
function ok(c, m) { if (c) pass++; else { fails.push(m); console.log('FAIL', m); } }

(async () => {
  const browser = await chromium.launch();
  const errs = [];
  const newPage = async (opts, init) => {
    const binds = (opts || {}).__bindings; if (opts) delete opts.__bindings;
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, opts));
    for (const k in (binds || {})) await ctx.exposeBinding(k, binds[k]);
    await ctx.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await ctx.addInitScript(NO_NATIVE);
    if (init) await ctx.addInitScript(init);
    const page = await ctx.newPage(); page.setDefaultTimeout(6000);
    page.on('pageerror', e => errs.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('dialog', d => { errs.push('native dialog: ' + d.type()); d.dismiss(); });
    return { ctx, page };
  };
  const fit = async (page, label) => { const r = await overflow(page); ok(r.ok, 'overflow ' + label + ' ' + JSON.stringify(r)); };
  const act = (page, a, id) => page.locator('[data-act="' + a + '"]' + (id ? '[data-id="' + id + '"]' : '')).first().click();
  const go = async (page, hash, sel) => { if (hash && page.url() === URL + hash) await page.goto(URL); await page.goto(URL + hash); await page.waitForSelector(sel || '.playtop, .mast'); };
  // Plays a plan (six stops) through the page, quarter by quarter; returns the debrief score text.
  const playPlan = async (page, plan, opts) => {
    await go(page, '', '.lanebtn'); await go(page, '#run-nsn-1', '[data-act="pf-start"], .bet');
    if (await page.locator('[data-act="pf-start"]').count()) await act(page, 'pf-start');
    for (let q = 1; q <= 4; q++) {
      await page.waitForSelector('.bet');
      for (let i = 0; i < PFD.bets.length; i++) { const b = PFD.bets[i], t = page.locator('[data-act="pf-fund"][data-id="' + b.id + '"][data-v="' + (plan[i] > q ? 1 : 0) + '"]'); if (await t.count()) await t.click(); }
      if (opts && opts.reloadAt === q) { await page.reload(); await page.waitForSelector('.bet');
        ok((await page.locator('.playtop .meta').textContent()) === 'Quarter ' + q + ' of 4', 'portfolio: a reload mid-run keeps quarter ' + q);
        ok((await page.locator('[data-act="pf-fund"][aria-pressed="true"]').evaluateAll(b => b.map(x => x.dataset.id + x.dataset.v))).join() === PFD.bets.map((b, i) => [b, i]).filter(([b, i]) => (plan[i] >= q)).map(([b, i]) => b.id + (plan[i] > q ? 1 : 0)).join(), 'portfolio: a reload keeps this quarter\'s fund and stop choices'); }
      await act(page, 'pf-lock');
    }
    await page.waitForSelector('#pf-score');
    return (await page.locator('#pf-score .v').first().textContent()).trim();
  };

  // Plays a design system plan (four choice codes) through the page; returns the debrief score text.
  const playDs = async (page, plan, opts) => {
    await go(page, '', '.lanebtn'); await go(page, '#run-nsn-2', '[data-act="ds-start"], [data-act="ds-lock"]');
    if (await page.locator('[data-act="ds-start"]').count()) await act(page, 'ds-start');
    for (let h = 1; h <= 4; h++) {
      await page.waitForSelector('[data-act="ds-lock"]');
      const c = DE.choice(plan[h - 1]);
      await page.locator('[data-act="ds-people"][data-v="' + c.people + '"]').click();
      if (c.people) await page.locator('[data-act="ds-focus"][data-v="' + c.focus + '"]').click();
      if (opts && opts.reloadAt === h) { await page.reload(); await page.waitForSelector('[data-act="ds-lock"]');
        ok((await page.locator('.playtop .meta').textContent()) === 'Half-year ' + h + ' of 4', 'design system: a reload mid-run keeps half-year ' + h);
        ok(await page.locator('[data-act="ds-people"][data-v="' + c.people + '"]').getAttribute('aria-pressed') === 'true', 'design system: a reload keeps this half\'s team size'); }
      await act(page, 'ds-lock');
    }
    await page.waitForSelector('#ds-score');
    return (await page.locator('#ds-score .v').first().textContent()).trim();
  };

  // Plays a transformation plan (six start quarters, 0 for never) through the page; returns the debrief score text.
  const playDt = async (page, plan, opts) => {
    await go(page, '', '.lanebtn'); await go(page, '#run-nsn-3', '[data-act="dt-start"], [data-act="dt-lock"]');
    if (await page.locator('[data-act="dt-start"]').count()) await act(page, 'dt-start');
    for (let q = 1; q <= DTD.lastStart; q++) {
      await page.waitForSelector('[data-act="dt-lock"]');
      for (let i = 0; i < DTD.initiatives.length; i++) { const t = page.locator('[data-act="dt-pick"][data-id="' + DTD.initiatives[i].id + '"][data-v="' + (plan[i] === q ? 1 : 0) + '"]'); if (await t.count()) await t.click(); }
      if (opts && opts.reloadAt === q) { await page.reload(); await page.waitForSelector('[data-act="dt-lock"]');
        ok((await page.locator('.playtop .meta').textContent()) === 'Quarter ' + q + ' of ' + DTD.lastStart, 'transformation: a reload mid-run keeps quarter ' + q); }
      await act(page, 'dt-lock');
    }
    await page.waitForSelector('#dt-score');
    return (await page.locator('#dt-score .v').first().textContent()).trim();
  };

  // ---- 1. every screen, every width, both themes (system scheme and the forced opposite theme)
  const lessonIds = [].concat(...BANK.decks.map(d => d.lessons.map(l => l.id)));
  for (const w of WIDTHS) for (const scheme of SCHEMES) {
    const { ctx, page } = await newPage({ viewport: { width: w, height: 800 }, colorScheme: scheme });
    const tag = w + ' ' + scheme;
    await go(page, '', '.lanebtn'); await fit(page, tag + ' home');
    await go(page, '#lane-chief-product-officer', '.secrow'); await fit(page, tag + ' Chief Product Officer lane');
    await go(page, '#lane-chief-design-officer', '.secrow'); await fit(page, tag + ' Chief Design Officer lane');
    await page.evaluate(() => window.__ns.host.confirm('Abandon this run?', 'Your choices so far are discarded.', 'Abandon', () => {}));
    await page.waitForSelector('.cfm'); await fit(page, tag + ' confirm dialog');
    await page.keyboard.press('Escape');
    await page.goto(URL + '#craft'); await page.waitForTimeout(150); await fit(page, tag + ' craft list');
    await page.goto(URL + '#sims'); await page.waitForTimeout(150); await fit(page, tag + ' sims list');
    for (const p of BANK.craft) { await page.goto(URL + '#packet-' + p.id.toLowerCase()); await page.waitForTimeout(150); await fit(page, tag + ' packet ' + p.id); }
    // NS-1 links Corner Office's shared first 90 days module (Dec 1): CX-1 and fnd1-1 in a "Linked from the other apps" card; the other packets have none.
    await page.goto(URL + '#packet-ns-1'); await page.waitForTimeout(250);
    ok((await page.locator('main .pkread h3').textContent()) === 'Linked from the other apps', 'NS-1 card heading');
    const ns1Out = await page.locator('main .pkread a').evaluateAll(a => a.map(x => x.getAttribute('href')));
    ok(ns1Out.join() === 'https://claude.ai/artifact/N2VEiETpzMSibw2kviFcvN#packet-cx-1,https://claude.ai/artifact/N2VEiETpzMSibw2kviFcvN#lesson-fnd1-1', 'NS-1 links Corner Office CX-1 and fnd1-1 ' + ns1Out.join());
    await page.goto(URL + '#packet-ns-2'); await page.waitForTimeout(250);
    ok(await page.locator('main .pkread').count() === 0, 'NS-2 has no outside-link card');
    for (const r of BANK.roleplays) { await page.goto(URL + '#rp-' + r.id.toLowerCase()); await page.waitForTimeout(150); await fit(page, tag + ' role-play ' + r.id); }
    for (const d of BANK.decks) {
      await go(page, '#deck-' + d.id, '.itemrow'); await fit(page, tag + ' deck ' + d.id);
      await go(page, '#cards-' + d.id, '.flash'); await act(page, 'card-flip'); await fit(page, tag + ' cards ' + d.id);
      await go(page, '#practice-' + d.id, '.opt'); await page.locator('.opt').first().click(); await fit(page, tag + ' practice ' + d.id);
    }
    for (const id of lessonIds) { await go(page, '#lesson-' + id, '.prose'); if (await page.locator('.opt').count()) await page.locator('.opt').first().click(); await fit(page, tag + ' lesson ' + id); }
    await go(page, '#run-nsn-1', '[data-act="pf-start"]'); await fit(page, tag + ' portfolio briefing');
    await act(page, 'pf-start'); await page.waitForSelector('.bet'); await fit(page, tag + ' portfolio quarter 1, over budget');
    await playPlan(page, REF('best').plan); await fit(page, tag + ' portfolio debrief');
    await go(page, '#run-nsn-2', '[data-act="ds-start"]'); await fit(page, tag + ' design system briefing');
    await act(page, 'ds-start'); await page.waitForSelector('[data-act="ds-lock"]'); await page.locator('[data-act="ds-people"][data-v="3"]').click(); await fit(page, tag + ' design system half-year 1');
    await act(page, 'ds-lock'); await page.waitForSelector('#ds-sofar'); await fit(page, tag + ' design system half-year 2 with the table');
    await act(page, 'ds-quit'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('[data-act="ds-start"]');
    await playDs(page, DREF('best').plan); await fit(page, tag + ' design system debrief');
    await go(page, '#run-nsn-3', '[data-act="dt-start"]'); await fit(page, tag + ' transformation briefing');
    await act(page, 'dt-start'); await page.waitForSelector('[data-act="dt-lock"]'); await page.locator('[data-act="dt-pick"][data-v="1"]').first().click(); await fit(page, tag + ' transformation quarter 1');
    await act(page, 'dt-quit'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('[data-act="dt-start"]');
    await playDt(page, TREF('best').plan); await fit(page, tag + ' transformation debrief');
    await go(page, '#lane-chief-digital-officer', '.secrow'); await fit(page, tag + ' Chief Digital Officer lane');
    await go(page, '', '.lanebtn');
    await act(page, 'theme', scheme === 'dark' ? 'light' : 'dark');
    ok(await page.evaluate(() => document.documentElement.getAttribute('data-theme')) === (scheme === 'dark' ? 'light' : 'dark'), tag + ' theme switch sets data-theme');
    await fit(page, tag + ' home, forced other theme');
    for (const h of ['#lane-chief-product-officer', '#lane-chief-design-officer', '#run-nsn-1', '#run-nsn-2', '#run-nsn-3', '#lane-chief-digital-officer'].concat(BANK.decks.map(d => '#deck-' + d.id), lessonIds.slice(0, 2).map(id => '#lesson-' + id))) { await go(page, h); await fit(page, tag + ' forced other theme ' + h); }
    await go(page, '#run-nsn-1', '[data-act="pf-debrief"]'); await act(page, 'pf-debrief'); await page.waitForSelector('#pf-score'); await fit(page, tag + ' portfolio debrief, forced other theme');
    await go(page, '#run-nsn-2', '[data-act="ds-debrief"]'); await act(page, 'ds-debrief'); await page.waitForSelector('#ds-score'); await fit(page, tag + ' design system debrief, forced other theme');
    await go(page, '#run-nsn-3', '[data-act="dt-debrief"]'); await act(page, 'dt-debrief'); await page.waitForSelector('#dt-score'); await fit(page, tag + ' transformation debrief, forced other theme');
    await ctx.close();
  }

  // ---- 2. lane picker, routes, level filter, confirm dialog, reload
  {
    const { ctx, page } = await newPage();
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    ok(/North Star/.test(await page.locator('.brand').textContent()), 'brand reads North Star');
    const lanes = await page.locator('.lanebtn').evaluateAll(b => b.map(x => ({ id: x.dataset.id, off: x.disabled, t: x.textContent })));
    ok(lanes.map(l => l.id).join() === 'chief-product-officer,chief-design-officer,chief-digital-officer', 'lane order ' + lanes.map(l => l.id).join());
    ok(lanes.filter(l => !l.off).map(l => l.id).join() === 'chief-product-officer,chief-design-officer,chief-digital-officer', 'Phase 4a: all three lanes are open');
    const names = ['Chief Product Officer', 'Chief Design Officer', 'Chief Digital Officer'];
    ok(names.every((n, i) => lanes[i].t.indexOf(n) === 0), 'lane names use full titles');
    const text = await page.locator('main').textContent();
    ok(!/\b(CDO|CRO|CPO|CCO)\b/.test(text.replace(/\((CDO|CRO|CPO|CCO)\)/g, '')), 'no bare colliding acronyms on the home screen');
    await act(page, 'lane', 'chief-digital-officer'); await page.waitForSelector('.secrow');
    ok(/#lane-chief-digital-officer$/.test(page.url()), 'opening the Chief Digital Officer lane sets its route');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === 'chief-digital-officer-chair,chief-digital-officer-transformation,chief-digital-officer-transformation-sim,chief-digital-officer-channels,chief-digital-officer-platforms,chief-digital-officer-operating-model,chief-digital-officer-measuring,chief-digital-officer-cases,chief-digital-officer-role-plays', 'Chief Digital Officer sections in order (Phase 4b)');
    ok(await page.locator('a.itemrow[href="#run-nsn-3"]').count() === 1, 'the digital lane lists the transformation sim');
    for (const d of BANK.decks) ok(await page.locator('a.itemrow[href="#deck-' + d.id + '"]').count() === (d.lane === 'chief-digital-officer' ? 1 : 0), 'the digital lane lists the decks of its own lane (' + d.id + ')');
    ok(!BARE(await page.locator('main').textContent()), 'no bare colliding acronyms on the digital lane');
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    await act(page, 'lane', 'chief-product-officer'); await page.waitForSelector('.secrow');
    ok(/#lane-chief-product-officer$/.test(page.url()), 'opening the Chief Product Officer lane sets #lane-chief-product-officer');
    ok(await page.locator('.planrow').count() === BANK.planned['chief-product-officer'].length, 'planned topics listed (' + BANK.planned['chief-product-officer'].length + ')');
    const secIds = l => (BANK.sections[l] || []).map(x => l + '-' + x.id).join();
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === secIds('chief-product-officer'), 'Chief Product Officer sections and ids: ' + secIds('chief-product-officer'));
    ok(BANK.decks.length === 0 || secIds('chief-product-officer') === 'chief-product-officer-operating-model,chief-product-officer-portfolio-sim,chief-product-officer-strategy,chief-product-officer-portfolio,chief-product-officer-roadmaps,chief-product-officer-org,chief-product-officer-metrics,chief-product-officer-c-suite,chief-product-officer-cases,chief-product-officer-role-plays', 'Chief Product Officer sections in order (Phase 4b)');
    ok(await page.locator('a.itemrow[href="#run-nsn-1"]').count() === 1, 'the lane lists the portfolio sim');
    ok(await page.locator('.planrow .soon').evaluateAll(r => r.every(x => !/Phase 1$/.test(x.textContent))), 'no Phase 1 row left in Planned');
    for (const d of BANK.decks) ok(await page.locator('a.itemrow[href="#deck-' + d.id + '"]').count() === (d.lane === 'chief-product-officer' ? 1 : 0), 'the lane lists the decks of its own lane (' + d.id + ')');
    const laneText = await page.locator('main').textContent();
    ok(!/\b(CDO|CRO|CPO|CCO)\b/.test(laneText.replace(/\((CDO|CRO|CPO|CCO)\)/g, '')), 'no bare colliding acronyms on the lane screen');
    // level filter: all three on by default; turn one off; the last one cannot be turned off; survives a reload
    const pressed = async () => page.locator('.tog[data-act="level"]').evaluateAll(b => b.map(x => x.dataset.id + ':' + x.getAttribute('aria-pressed')).join());
    ok(await pressed() === 'director:true,vp:true,c-level:true', 'level filter: all levels on by default');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter: C-level only');
    await act(page, 'level', 'c-level');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter: the last level stays on');
    ok(/Keep at least one level on/.test(await page.locator('.toast').last().textContent()), 'level filter: says why');
    await page.reload(); await page.waitForSelector('.secrow');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter survives a reload');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    ok(/#lane-chief-product-officer$/.test(page.url()) && await page.locator('.secrow[id]').count() === 10, 'lane route survives a reload');
    // in-page confirm: focus on Cancel; Cancel, Escape and an outside click cancel; OK runs the action
    const res = [];
    await page.exposeFunction('__cfmDone', v => res.push(v));
    const ask = () => page.evaluate(() => window.__ns.host.confirm('Abandon this run?', 'Your choices so far are discarded.', 'Abandon', () => window.__cfmDone('ok')));
    await ask(); await page.waitForSelector('.cfm');
    ok(await page.evaluate(() => document.activeElement && document.activeElement.dataset.cfm) === 'cancel', 'confirm: focus starts on Cancel');
    ok(await page.locator('.cfm[role="alertdialog"]').count() === 1, 'confirm: alertdialog role');
    await page.locator('[data-cfm="cancel"]').click(); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: Cancel closes without acting');
    await ask(); await page.keyboard.press('Escape'); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: Escape cancels');
    await ask(); await page.mouse.click(5, 5); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: outside click cancels');
    await ask(); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
    ok(await page.evaluate(() => document.activeElement && document.activeElement.dataset.cfm) === 'cancel', 'confirm: Tab stays inside the dialog');
    await page.locator('[data-cfm="ok"]').click(); await page.waitForTimeout(50);
    ok(res.join() === 'ok' && await page.locator('.cfm').count() === 0, 'confirm: OK runs the action');
    await act(page, 'home'); await page.waitForSelector('.lanebtn');
    ok(/last visited/.test(await page.locator('.lanebtn[data-id="chief-product-officer"]').textContent()), 'home marks the last lane');
    ok(/Saved on this device/.test(await page.locator('#prefs-saved').textContent()), 'save line without Claude');
    ok(BANK.craft.map(p => p.id).join() === 'NS-1,NS-2,NS-3,NS-4' && BANK.roleplays.map(r => r.id).join() === 'NSL-1,NSL-2,NSL-3,NSL-4' && BANK.runs.length === 0, 'Phase 4b: packets NS-1..4 and role-plays NSL-1..4');
    const where = { 'chief-product-officer': [['NS-1', 'NS-2'], ['NSL-1', 'NSL-2']], 'chief-design-officer': [['NS-3'], ['NSL-3']], 'chief-digital-officer': [['NS-4'], ['NSL-4']] };
    for (const ln in where) {
      await go(page, '#lane-' + ln, '.secrow');
      const rows = async sec => (await page.locator('#' + ln + '-' + sec + ' a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')))).join();
      ok(await rows('cases') === where[ln][0].map(id => '#packet-' + id.toLowerCase()).join(), ln + ' lists its Craft packets ' + await rows('cases'));
      ok(await rows('role-plays') === where[ln][1].map(id => '#rp-' + id.toLowerCase()).join(), ln + ' lists its role-plays ' + await rows('role-plays'));
    }
    for (const p of BANK.craft) { await page.goto(URL + '#packet-' + p.id.toLowerCase()); await page.waitForTimeout(250); ok((await page.locator('main').textContent()).indexOf(p.title) !== -1 && !BARE(await page.locator('main').textContent()), 'packet route opens ' + p.id + ', no bare acronym'); }
    for (const r of BANK.roleplays) { await page.goto(URL + '#rp-' + r.id.toLowerCase()); await page.waitForTimeout(250); ok((await page.locator('main').textContent()).indexOf(r.title) !== -1 && !BARE(await page.locator('main').textContent()), 'role-play route opens ' + r.id + ', no bare acronym'); }
    await go(page, '#lane-chief-design-officer', '.secrow');
    ok(await page.locator('.planrow').count() === BANK.planned['chief-design-officer'].length && BANK.planned['chief-design-officer'].length === 0, 'design lane: nothing left in Planned (Phase 4b built)');
    ok(await page.locator('a.itemrow[href="#run-nsn-2"]').count() === 1, 'the design lane lists the design system sim');
    for (const d of BANK.decks) ok(await page.locator('a.itemrow[href="#deck-' + d.id + '"]').count() === (d.lane === 'chief-design-officer' ? 1 : 0), 'the design lane lists the decks of its own lane (' + d.id + ')');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === secIds('chief-design-officer'), 'Chief Design Officer sections and ids: ' + (secIds('chief-design-officer') || 'none until the decks are switched on'));
    ok(secIds('chief-design-officer') === 'chief-design-officer-design-in-the-org,chief-design-officer-design-ops,chief-design-officer-design-system-sim,chief-design-officer-research-ops,chief-design-officer-measuring-design,chief-design-officer-accessibility,chief-design-officer-leadership,chief-design-officer-c-suite,chief-design-officer-cases,chief-design-officer-role-plays', 'Chief Design Officer sections in order (Phase 4b)');
    ok(!BARE(await page.locator('main').textContent()), 'no bare colliding acronyms on the design lane');
    ok(BANK.kitVersion === 'v0.2.3', 'study-kit pinned to v0.2.3');
    ok(BANK.prefix.craft === 'NS' && BANK.prefix.run === 'NSN' && BANK.prefix.rp === 'NSL', 'id prefixes NS, NSN, NSL');
    await page.goto(URL + '#sims'); await page.waitForTimeout(150);
    ok(/Simulations/.test(await page.locator('.playtop .ttl').textContent()), '#sims opens the Simulations list');
    await page.goto(URL + '#craft'); await page.waitForTimeout(150);
    ok(await page.locator('.playtop .ttl').count() === 1, '#craft opens the Craft list');
    await ctx.close();
  }

  // ---- 2b. decks: shapes, keyed answers, why-nots, cards, level filter (whatever decks the bank holds)
  {
    const { ctx, page } = await newPage();
    ok(BANK.decks.every(d => OUTLINE[d.id]), 'every deck in the bank has an approved outline');
    for (const d of BANK.decks) { const n = OUTLINE[d.id]; ok(d.lessons.length === n[0] && d.questions.length === n[1] && d.cards.length === n[2], 'deck ' + d.id + ' has the approved shape ' + n.join('/')); }
    let right = 0, total = 0;
    for (const d of BANK.decks) for (const l of d.lessons) {
      await go(page, '#lesson-' + l.id, '.prose');
      const txt = await page.locator('main').textContent();
      ok(!BARE(txt), 'no bare colliding acronym on lesson ' + l.id);
      ok(await page.locator('.src li').count() >= l.sources.length + l.links.length, 'lesson ' + l.id + ' lists its sources and links');
      for (const q of d.questions.filter(q => q.lesson === l.id)) {
        total++;
        await page.locator('[data-act="pick"][data-id="' + q.id + '"][data-j="' + q.answer + '"]').click();
        if (/Right/.test(await page.locator('#q-' + q.id.toLowerCase() + ' .verdict').textContent())) right++;
      }
    }
    const nq = BANK.decks.reduce((a, d) => a + d.questions.length, 0);
    ok(total === nq && right === nq, 'every keyed answer is marked Right (' + right + ' of ' + total + ')');
    for (const d of BANK.decks) {
      const q1 = d.questions[0], wrong = (q1.answer + 1) % 4;
      await go(page, '#lesson-' + q1.lesson, '.opt'); await page.reload(); await page.waitForSelector('.opt');
      await page.locator('[data-act="pick"][data-id="' + q1.id + '"][data-j="' + wrong + '"]').click();
      ok((await page.locator('#q-' + q1.id.toLowerCase()).textContent()).indexOf(q1.whyNot[wrong]) !== -1, d.id + ': a wrong pick shows its why-not');
      await go(page, '#deck-' + d.id, '.itemrow');
      ok(/right \(last try\)/.test(await page.locator('.stat').textContent()), d.id + ': the deck screen shows progress');
      await act(page, 'level', 'director'); await act(page, 'level', 'vp');
      const shown = await page.locator('a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(JSON.stringify(shown) === JSON.stringify(d.lessons.filter(l => l.levels.indexOf('c-level') !== -1).map(l => '#lesson-' + l.id)), d.id + ': C-level only shows only C-level lessons');
      await act(page, 'level', 'director'); await act(page, 'level', 'vp');
      await go(page, '#cards-' + d.id, '.flash'); await act(page, 'card-flip');
      ok((await page.locator('.flash .back').textContent()) === d.cards[0].back, d.id + ': the first card flips to its back');
      await act(page, 'card-mark', 'got');
      ok(await page.evaluate(id => (window.__ns.decks.get(id) || {}).mark, d.cards[0].id) === 'got', d.id + ': Got it is saved');
      await go(page, '#practice-' + d.id, '.opt');
      for (let i = 0; i < Math.min(10, d.questions.length); i++) { await page.locator('.opt').first().click(); await act(page, 'pnext'); }
      ok(/of \d+ right/.test(await page.locator('main h2').first().textContent()), d.id + ': practice ends with a result');
    }
    await ctx.close();
  }

  // ---- 2c. the portfolio sim (NSN-1): reference plans through the page equal the engine; the budget block; reload; abandon
  {
    const { ctx, page } = await newPage();
    ok(PFB.compared === PF_REFS.valid && PFB.nValid === PF_REFS.valid && PF_REFS.valid < 15625, 'portfolio: the build compared every valid plan (' + PF_REFS.valid + ' of 15,625)');
    ok(REF('best').plan.join('') === PF_REFS.best.plan.join('') && PF_REFS.ties === 1, 'portfolio: the bank\'s best plan is the engine\'s unique best');
    await go(page, '#run-nsn-1', '[data-act="pf-start"]');
    const brief = await page.locator('main').textContent();
    ok(PFB.briefing.every(p => brief.indexOf(p) !== -1) && !BARE(brief), 'portfolio: briefing shown, no bare acronym');
    // fund everything: the page blocks quarter 1
    await act(page, 'pf-start'); await page.waitForSelector('.bet');
    ok(await page.locator('[data-act="pf-lock"]').isDisabled(), 'portfolio: funding everything leaves the lock button disabled');
    ok(/Over budget by \$200,000/.test(await page.locator('#pf-budget').textContent()) && REF('everything').over === 200000 && REF('everything').overQ === 1, 'portfolio: the page says by how much quarter 1 is over (engine ' + REF('everything').over + ')');
    ok(await page.locator('.meter.over').count() === 1, 'portfolio: the budget meter turns to the over state');
    await page.locator('[data-act="pf-fund"][data-id="wellness"][data-v="0"]').click();
    ok(await page.locator('[data-act="pf-lock"]').isDisabled() && (await page.locator('#pf-live .v').first().textContent()) === '$1,000,000', 'portfolio: stopping one bet still leaves quarter 1 over');
    await page.locator('[data-act="pf-fund"][data-id="sched"][data-v="0"]').click();
    ok(await page.locator('[data-act="pf-lock"]').isEnabled() && (await page.locator('#pf-live .v').first().textContent()) === '$800,000', 'portfolio: stopping two bets brings quarter 1 under budget');
    await act(page, 'pf-quit'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('[data-act="pf-start"]');
    ok(!(await page.evaluate(() => { const g = window.__ns.pf.get('game'); return g && !g.done; })), 'portfolio: abandon discards the run');
    // the reference plans, played through the page
    for (const k of ['usage', 'sunk', 'none', 'best']) {
      const s = await playPlan(page, REF(k).plan, k === 'sunk' ? { reloadAt: 2 } : null), r = PE.play(PFD, REF(k).plan), want = PE.score(r, PF_REFS.v0, PF_REFS.vb).toFixed(1);
      ok(s === want && want === REF(k).score.toFixed(1), 'portfolio: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')');
    }
    ok((await page.locator('#pf-score .v').first().textContent()).trim() === '100.0' && /You found the best plan/.test(await page.locator('#pf-verdict').textContent()), 'portfolio: the best plan scores 100.0');
    const B = PE.play(PFD, REF('best').plan);
    const betRows = await page.locator('#pf-bets tbody tr').evaluateAll(r => r.map(x => [x.children[2].textContent, x.children[4].textContent]));
    ok(betRows.length === 6 && betRows.every((x, i) => x[0] === '$' + B.bets[i].net.toLocaleString('en-US') && x[1] === x[0]), 'portfolio: the bet table equals the engine');
    const qRows = await page.locator('#pf-quarters tbody tr').evaluateAll(r => r.map(x => x.children[1].textContent));
    ok(qRows.join() === B.spendQ.map(v => '$' + v.toLocaleString('en-US')).join(), 'portfolio: the quarter table equals the engine');
    ok((await page.locator('#pf-compare tbody tr').count()) === PFB.ref.length + 1 && /Not allowed: Q1 over budget by \$200,000/.test(await page.locator('#pf-compare').textContent()), 'portfolio: the comparison lists every reference plan and yours, with fund everything marked not allowed');
    const dTxt = await page.locator('main').textContent();
    ok(PFB.lesson.every(p => dTxt.indexOf(p) !== -1) && !BARE(dTxt), 'portfolio: the debrief shows every lesson paragraph, no bare acronym');
    // the usage plan again: the best so far stays 100
    await act(page, 'pf-again'); await playPlan(page, REF('usage').plan);
    ok((await page.locator('#pf-score .v').nth(3).textContent()).trim() === '100.0', 'portfolio: best so far keeps the higher score');
    // stopped bets: no toggles, no new signals
    await go(page, '#run-nsn-1', '[data-act="pf-start"]'); await act(page, 'pf-start'); await page.waitForSelector('.bet');
    await page.locator('[data-act="pf-fund"][data-id="wellness"][data-v="0"]').click(); await page.locator('[data-act="pf-fund"][data-id="sched"][data-v="0"]').click(); await act(page, 'pf-lock'); await page.waitForSelector('.bet');
    ok(await page.locator('[data-act="pf-fund"][data-id="wellness"]').count() === 0 && /Stopped before Q1/.test(await page.locator('#bet-wellness').textContent()), 'portfolio: a stopped bet has no fund toggle');
    ok(await page.locator('#bet-wellness .sigs li').count() === 1 && await page.locator('#bet-inbox .sigs li').count() === 2, 'portfolio: a stopped bet sends no more signals; a funded one gets a new signal');
    ok((await page.locator('#bet-scribe .amt').textContent()) === '$150,000 this quarter', 'portfolio: each bet shows this quarter\'s cost');
    await ctx.close();
  }

  // ---- 2d. the design system sim (NSN-2): reference plans through the page equal the engine; nobody hides the focus; reload; abandon
  {
    const { ctx, page } = await newPage();
    ok(DSB.compared === 28561 && DS_REFS.n === 28561, 'design system: the build compared all 28,561 plans');
    ok(DE.key(DREF('best').plan) === DE.key(DS_REFS.best.plan) && DS_REFS.ties === 1, 'design system: the bank\'s best plan is the engine\'s unique best');
    await go(page, '#run-nsn-2', '[data-act="ds-start"]');
    const brief = await page.locator('main').textContent();
    ok(DSB.briefing.every(p => brief.indexOf(p) !== -1) && !BARE(brief), 'design system: briefing shown, no bare acronym');
    await act(page, 'ds-start'); await page.waitForSelector('[data-act="ds-lock"]');
    ok(await page.locator('[data-act="ds-focus"]').count() === 0 && /cover less/.test(await page.locator('main').textContent()), 'design system: with nobody on the team there is no focus to pick');
    await page.locator('[data-act="ds-people"][data-v="2"]').click();
    ok(await page.locator('[data-act="ds-focus"]').count() === 3 && (await page.locator('#ds-cost').textContent()).indexOf('$180,000') !== -1, 'design system: two people show three focuses and cost $180,000');
    await act(page, 'ds-quit'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('[data-act="ds-start"]');
    ok(!(await page.evaluate(() => { const g = window.__ns.ds.get('game'); return g && !g.done; })), 'design system: abandon discards the run');
    for (const k of ['componentsOnly', 'bigTeam', 'noSupport', 'none', 'noA11y', 'best']) {
      const s = await playDs(page, DREF(k).plan, k === 'bigTeam' ? { reloadAt: 3 } : null), want = DE.score(DE.play(DSD, DREF(k).plan), DS_REFS.vb).toFixed(1);
      ok(s === want && want === DREF(k).score.toFixed(1), 'design system: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')');
    }
    ok(/You found the best plan/.test(await page.locator('#ds-verdict').textContent()), 'design system: the best plan scores 100.0');
    const B = DE.play(DSD, DREF('best').plan), usd = v => '$' + Math.round(v).toLocaleString('en-US');
    const rows = await page.locator('#ds-halves tbody tr').evaluateAll(r => r.map(x => [x.children[2].textContent, x.children[3].textContent]));
    ok(rows.length === 5 && B.halves.every((h, i) => rows[i][0] === (Math.round(h.adopted * 10) / 10).toFixed(1) && rows[i][1] === usd(h.net)) && (await page.locator('#ds-halves tbody tr').nth(4).evaluate(x => x.children[2].textContent)) === usd(B.tail), 'design system: the half-year table equals the engine');
    ok((await page.locator('#ds-compare tbody tr').count()) === DSB.ref.length + 1, 'design system: the comparison lists every reference plan and yours');
    const dTxt = await page.locator('main').textContent();
    ok(DSB.lesson.every(p => dTxt.indexOf(p) !== -1) && !BARE(dTxt), 'design system: the debrief shows every lesson paragraph, no bare acronym');
    await act(page, 'ds-again'); await playDs(page, DREF('noSupport').plan);
    ok((await page.locator('#ds-score .v').nth(3).textContent()).trim() === '100.0', 'design system: best so far keeps the higher score');
    await ctx.close();
  }

  // ---- 2e. the transformation sim (NSN-3): reference plans through the page equal the engine; dependencies; capacity; reload; abandon
  {
    const { ctx, page } = await newPage();
    ok(DTB.compared === DT_REFS.valid && DTB.nValid === DT_REFS.valid && DT_REFS.n === 117649, 'transformation: the build compared every valid plan (' + DT_REFS.valid + ' of 117,649)');
    ok(TREF('best').plan.join('') === DT_REFS.best.plan.join('') && DT_REFS.ties === 1, 'transformation: the bank\'s best plan is the engine\'s unique best');
    await go(page, '#run-nsn-3', '[data-act="dt-start"]');
    const brief = await page.locator('main').textContent();
    ok(DTB.briefing.every(p => brief.indexOf(p) !== -1) && !BARE(brief), 'transformation: briefing shown, no bare acronym');
    await act(page, 'dt-start'); await page.waitForSelector('[data-act="dt-lock"]');
    ok(await page.locator('[data-act="dt-pick"][data-id="app"]').count() === 0 && /Waits for Customer data platform/.test(await page.locator('#ini-app').textContent()), 'transformation: an initiative waits for its dependency');
    for (const id of ['cdp', 'sched', 'train']) await page.locator('[data-act="dt-pick"][data-id="' + id + '"][data-v="1"]').click();
    ok(await page.locator('[data-act="dt-lock"]').isDisabled() && /Over capacity by 1/.test(await page.locator('#dt-load').textContent()) && await page.locator('.meter.over').count() === 1, 'transformation: load past capacity disables the lock and says by how much');
    await page.locator('[data-act="dt-pick"][data-id="train"][data-v="0"]').click();
    ok(await page.locator('[data-act="dt-lock"]').isEnabled(), 'transformation: back within capacity, the lock works');
    await act(page, 'dt-quit'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('[data-act="dt-start"]');
    ok(!(await page.evaluate(() => { const g = window.__ns.dt.get('game'); return g && !g.done; })), 'transformation: abandon discards the run');
    for (const k of ['noCdp', 'noRetire', 'none', 'noTrain', 'best']) {
      const s = await playDt(page, TREF(k).plan, k === 'noRetire' ? { reloadAt: 4 } : null), want = TE.score(TE.play(DTD, TREF(k).plan), DT_REFS.vb).toFixed(1);
      ok(s === want && want === TREF(k).score.toFixed(1), 'transformation: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')');
    }
    ok(/You found the best plan/.test(await page.locator('#dt-verdict').textContent()), 'transformation: the best plan scores 100.0');
    const B = TE.play(DTD, TREF('best').plan), usd = v => '$' + Math.round(v).toLocaleString('en-US');
    const rows = await page.locator('#dt-items tbody tr').evaluateAll(r => r.map(x => x.children[2].textContent));
    ok(rows.length === 6 && B.items.every((x, i) => rows[i] === usd(x.net)), 'transformation: the initiative table equals the engine');
    const qRows = await page.locator('#dt-quarters tbody tr').evaluateAll(r => r.map(x => x.children[1].textContent));
    ok(qRows.join() === B.quarters.map(x => x.load + ' / ' + x.capacity).join(), 'transformation: the load table equals the engine');
    ok((await page.locator('#dt-compare tbody tr').count()) === DTB.ref.length + 1 && /Not allowed: Patient app needs Customer data platform live first/.test(await page.locator('#dt-compare').textContent()), 'transformation: the comparison lists every reference plan and yours, with everything-at-once marked not allowed');
    const dTxt = await page.locator('main').textContent();
    ok(DTB.lesson.every(p => dTxt.indexOf(p) !== -1) && !BARE(dTxt), 'transformation: the debrief shows every lesson paragraph, no bare acronym');
    await ctx.close();
  }

  // ---- 3. idle-write check (study-kit's method): a database that returns keys sorted; no writes once idle
  {
    const STORE = {};
    const { ctx, page } = await newPage({ __bindings: { __dbGet: () => JSON.stringify(STORE), __dbPut: (src, p, d) => { STORE[p] = d; } } }, () => {
      const sortKeys = v => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object' ? Object.keys(v).sort().reduce((o, k) => { o[k] = sortKeys(v[k]); return o; }, {}) : v;
      const docs = {}, ready = window.__dbGet().then(j => Object.assign(docs, JSON.parse(j))), sets = {}; window.__docs = docs; window.__sets = sets;
      const mkRef = p => { const ls = []; const snap = () => ({ exists: !!docs[p], data: () => docs[p] ? JSON.parse(JSON.stringify(docs[p])) : undefined });
        return { set: async d => { sets[p] = (sets[p] || 0) + 1; docs[p] = sortKeys(JSON.parse(JSON.stringify(d))); window.__dbPut(p, docs[p]); setTimeout(() => ls.forEach(f => f(snap())), 5); }, onSnapshot: next => { ls.push(next); ready.then(() => setTimeout(() => next(snap()), 30)); return () => {}; } }; };
      const refs = {}, db = { doc: p => refs[p] || (refs[p] = mkRef(p)) };
      window.claude = { use: async n => n === 'db' ? db : n === 'user' ? { id: async () => 'u_loop' } : null };
    });
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    await page.waitForTimeout(800);
    ok(/Saved to your account/.test(await page.locator('#prefs-saved').textContent()), 'save line shows the account once db attaches');
    await act(page, 'lane', 'chief-product-officer'); await page.waitForSelector('.secrow');
    await act(page, 'level', 'director');
    const D0 = BANK.decks[0];
    if (D0) { await go(page, '#lesson-' + D0.lessons[0].id, '.opt'); const q = D0.questions[0]; await page.locator('[data-act="pick"][data-id="' + q.id + '"][data-j="' + q.answer + '"]').click(); }
    await go(page, '#run-nsn-1', '[data-act="pf-start"]'); await act(page, 'pf-start'); await page.waitForSelector('.bet');
    await page.locator('[data-act="pf-fund"][data-id="wellness"][data-v="0"]').click(); await page.locator('[data-act="pf-fund"][data-id="sched"][data-v="0"]').click(); await act(page, 'pf-lock'); await page.waitForSelector('.bet');
    await page.waitForTimeout(5000);
    const n = await page.evaluate(() => Object.assign({}, window.__sets));
    await page.waitForTimeout(3000);
    const n2 = await page.evaluate(() => Object.assign({}, window.__sets));
    for (const doc of ['prefs', 'pf'].concat(D0 ? ['decks'] : [])) ok((n['data/users/u_loop/' + doc] || 0) >= 1, 'idle-write: ' + doc + ' document written (' + JSON.stringify(n) + ')');
    ok(D0 || !n['data/users/u_loop/decks'], 'idle-write: no decks document while there are no decks');
    ok(JSON.stringify(n2) === JSON.stringify(n), 'idle-write: no further writes once idle (' + JSON.stringify(n) + ' then ' + JSON.stringify(n2) + ')');
    ok(!n['data/users/u_loop/craft'] && !n['data/users/u_loop/sims'] && !n['data/users/u_loop/ds'] && !n['data/users/u_loop/dt'], 'idle-write: empty Craft, Simulations, design system and transformation documents are never written');
    const d = await page.evaluate(() => window.__docs['data/users/u_loop/prefs']);
    ok(d && d.prefs && d.prefs.lane && d.prefs.lane.v === 'chief-product-officer', 'idle-write: prefs hold the lane ' + JSON.stringify(d && d.prefs));
    ok(d && d.prefs && d.prefs.levels && d.prefs.levels.v.join() === 'vp,c-level', 'idle-write: prefs hold the level filter');
    const pfDoc = await page.evaluate(() => window.__docs['data/users/u_loop/pf']);
    ok(pfDoc && pfDoc.pf.game.q === 2 && pfDoc.pf.game.stop.join() === '0,0,0,1,0,1', 'idle-write: the portfolio run in progress is saved after quarter 1 ' + JSON.stringify(pfDoc && pfDoc.pf.game));
    if (D0) { const dd = await page.evaluate(() => window.__docs['data/users/u_loop/decks']); ok(dd && dd.decks[D0.questions[0].id].last === 1, 'idle-write: deck progress saved'); }
    // a second device: the stored copy loads, and loading it writes nothing
    await page.evaluate(() => localStorage.clear()); await page.goto(URL); await page.reload(); await page.waitForSelector('.lanebtn'); await page.waitForTimeout(3000);
    ok(/last visited/.test(await page.locator('.lanebtn[data-id="chief-product-officer"]').textContent()), 'second device: last lane comes from the account');
    const n3 = await page.evaluate(() => Object.assign({}, window.__sets));
    ok(JSON.stringify(n3) === '{}', 'second device: loading writes nothing (' + JSON.stringify(n3) + ')');
    await page.goto(URL + '#lane-chief-product-officer'); await page.waitForSelector('.secrow'); await page.waitForTimeout(1500);
    ok(await page.locator('.tog[data-act="level"][data-id="director"]').getAttribute('aria-pressed') === 'false', 'second device: level filter comes from the account');
    const n4 = await page.evaluate(() => Object.assign({}, window.__sets));
    ok(JSON.stringify(n4) === '{}', 'second device: opening a lane by its route writes nothing (' + JSON.stringify(n4) + ')');
    await go(page, '#run-nsn-1', '.bet'); await page.waitForTimeout(1500);
    ok((await page.locator('.playtop .meta').textContent()) === 'Quarter 2 of 4', 'second device: the portfolio run in progress comes from the account');
    ok(JSON.stringify(await page.evaluate(() => Object.assign({}, window.__sets))) === '{}', 'second device: opening the sim writes nothing');
    await ctx.close();
  }

  await browser.close();
  ok(!errs.length, 'page errors: ' + errs.join(' | '));
  console.log(pass + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
