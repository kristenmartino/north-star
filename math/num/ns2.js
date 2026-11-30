// NS-2 A product portfolio review for the board (Phase 4b, Draft). Lattice Health is fictional.
// Every input and derived number the packet prints. Twin: ns2.py, written separately.
'use strict';
module.exports = {
  compute() {
    const K = 1000; // inputs in $K
    const lines = {
      care: { arr: 38000 * K, prev: 34900 * K, dir: 7200 * K, plat: 1200 * K, h: 1 },
      bill: { arr: 21500 * K, prev: 20700 * K, dir: 4100 * K, plat: 800 * K, h: 1 },
      eng: { arr: 3200 * K, prev: 2000 * K, dir: 3000 * K, plat: 400 * K, h: 2 },
      rem: { arr: 1100 * K, prev: 800 * K, dir: 2400 * K, plat: 300 * K, h: 2 },
      ai: { arr: 0, prev: 0, dir: 1500 * K, plat: 100 * K, h: 3 }
    };
    const platform = 2800 * K;
    const v = { platform };
    let total = 0, arrTotal = 0, addTotal = 0; const byH = { 1: 0, 2: 0, 3: 0 };
    for (const [k, l] of Object.entries(lines)) {
      const ld = l.dir + l.plat;
      v[k + 'Arr'] = l.arr; v[k + 'Dir'] = l.dir; v[k + 'Plat'] = l.plat; v[k + 'Ld'] = ld;
      if (k !== 'ai') { v[k + 'Prev'] = l.prev; v[k + 'Add'] = l.arr - l.prev; v[k + 'Gr'] = (l.arr - l.prev) / l.prev; v[k + 'Per'] = (l.arr - l.prev) / ld; addTotal += l.arr - l.prev; }
      total += ld; arrTotal += l.arr; byH[l.h] += ld;
    }
    Object.assign(v, { total, arrTotal, addTotal, coreLd: byH[1], h2Ld: byH[2], h3Ld: byH[3] });
    v.platSum = v.carePlat + v.billPlat + v.engPlat + v.remPlat + v.aiPlat;
    v.coreShare = byH[1] / total; v.h2Share = byH[2] / total; v.h3Share = byH[3] / total;
    v.nonCoreLd = byH[2] + byH[3]; v.nonCore = v.nonCoreLd / total;
    v.rdArr = total / arrTotal;
    // Draft slide: the fully loaded column plus the platform row, platform counted as core.
    v.draftTotal = total + platform; v.draftCoreLd = byH[1] + platform;
    v.draftCore = v.draftCoreLd / v.draftTotal; v.draftH2 = byH[2] / v.draftTotal; v.draftH3 = byH[3] / v.draftTotal;
    v.draftNonCore = v.nonCoreLd / v.draftTotal;
    // AI Prior Authorization against its kill criterion.
    Object.assign(v, { aiP1: 3, aiP2: 5, aiP3: 8, aiPilots: 8, aiPaid: 1, aiCrit: 4, aiNewCrit: 2, aiNewQ: 2 });
    v.aiConv = v.aiPaid / v.aiPilots; v.aiShort = v.aiCrit - v.aiPaid;
    v.aiSunk = v.aiLd * 3 / 4;
    // Next year.
    v.nextBudget = 23000 * K; v.nextAdd = v.nextBudget - total; v.target = 0.40;
    v.nonCoreNeed = v.target * v.nextBudget; v.coreMax = v.nextBudget - v.nonCoreNeed;
    v.engNext = 5000 * K; v.remNext = v.remLd; v.aiNext = 600 * K; v.coreNext = byH[1];
    v.reserve = v.nextBudget - v.coreNext - v.engNext - v.remNext - v.aiNext;
    v.engUp = v.engNext - v.engLd; v.aiCut = v.aiLd - v.aiNext;
    v.h2Next = v.engNext + v.remNext; v.h3Next = v.aiNext + v.reserve; v.nonCoreNext = v.h2Next + v.h3Next;
    v.coreNextShare = v.coreNext / v.nextBudget; v.h2NextShare = v.h2Next / v.nextBudget; v.h3NextShare = v.h3Next / v.nextBudget;
    v.nonCoreNextShare = v.nonCoreNext / v.nextBudget;
    // Committed spend only: the reserve left out of the non-core figure (still divided by the whole budget).
    v.committedNonCore = v.h2Next + v.aiNext; v.committedNonCoreShare = v.committedNonCore / v.nextBudget;
    // The slide's non-core share rounded down to one decimal, so either rounding is accepted.
    v.draftNonCoreDn = Math.floor(v.draftNonCore * 1000) / 1000;
    v.aiQ = v.aiNext / v.aiNewQ;
    return v;
  }
};
