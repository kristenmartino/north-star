// NSL-2 The Chief Technology Officer pushes back on the roadmap (Phase 4b, Draft). Lattice Health is fictional.
// Every input and derived number the role-play prints. Twin: nl2.py, written separately.
'use strict';
module.exports = {
  compute() {
    const teams = 10, sprints = 5;
    const items = { north: 10, sched: 8, aipa: 6, deny: 7, mobile: 11 };
    const v = { teams, sprints };
    for (const k in items) v[k] = items[k];
    v.cap0 = teams * sprints;
    v.feat = Object.values(items).reduce((a, b) => a + b, 0);
    v.slack = v.cap0 - v.feat; v.slackPct = v.slack / v.cap0;
    v.ask = 0.30; v.askSprints = v.ask * v.cap0; v.askOver = v.feat + v.askSprints - v.cap0;
    v.leavers = 2; v.capLost = 2; v.cap = v.cap0 - v.capLost;
    v.slackReal = v.cap - v.feat; v.slackRealPct = v.slackReal / v.cap;
    v.offer = 0.25; v.offerSprints = v.offer * v.cap; v.featFit = v.cap - v.offerSprints; v.cut = v.feat - v.featFit;
    v.outages = 3; v.outageHours = 11; v.credit = 180000; v.creditHours = 4; v.claims = 4; v.targetHours = 1;
    return v;
  }
};
