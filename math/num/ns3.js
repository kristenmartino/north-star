// NS-3 The business case for a design system (Lattice Health, fictional). Inputs and every derived number the packet prints.
// Twin: ns3.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const v = {
    teams: 8, uiHours: 8000, reuse: 0.3, rate: 100,
    cov1: 0.5, cov2: 0.7, cov3: 0.8,
    cdef: 40, ccost: 500, adef: 12, acost: 2500,
    ad1: 3, ad2: 6, ad3: 8,
    teamN: 3, salary: 180000, tools: 40000, setup: 200000, migHours: 400,
    mck: 32
  };
  const cov = [v.cov1, v.cov2, v.cov3], ad = [v.ad1, v.ad2, v.ad3];
  v.teamCost = v.teamN * v.salary;
  v.migCost = v.migHours * v.rate;
  let bTot = 0, cTot = 0, cum = 0, ptSum = 0, hvSum = 0, prevAd = 0;
  cov.forEach((c, i) => {
    const y = i + 1;
    v['hrs' + y] = v.uiHours * v.reuse * c;
    v['hv' + y] = v['hrs' + y] * v.rate;
    v['cn' + y] = v.cdef * c;
    v['cv' + y] = v['cn' + y] * v.ccost;
    v['an' + y] = v.adef * c;
    v['av' + y] = v['an' + y] * v.acost;
    v['pt' + y] = v['hv' + y] + v['cv' + y] + v['av' + y];
    v['b' + y] = v['pt' + y] * ad[i];
    v['new' + y] = ad[i] - prevAd; prevAd = ad[i];
    v['mig' + y] = v['new' + y] * v.migCost;
    v['c' + y] = v.teamCost + v.tools + v['mig' + y] + (y === 1 ? v.setup : 0);
    bTot += v['b' + y]; cTot += v['c' + y]; ptSum += v['pt' + y]; hvSum += v['hv' + y];
    cum += v['b' + y] - v['c' + y]; v['cum' + y] = cum;
  });
  v.bTot = bTot; v.cTot = cTot; v.net = bTot - cTot; v.ptSum = ptSum; v.hvSum = hvSum;
  v.loss1 = v.c1 - v.b1; v.n2 = v.b2 - v.c2; v.n3 = v.b3 - v.c3;
  v.ratio = bTot / cTot;
  v.team3 = 3 * v.teamCost; v.tools3 = 3 * v.tools; v.migTot = v.teams * v.migCost;
  // The draft: all eight teams from year 1, and the hours line counted a second time as "engineering capacity freed".
  v.dAdopt = v.teams * ptSum;
  v.dCap = v.teams * hvSum;
  v.dBen = v.dAdopt + v.dCap;
  v.dNet = v.dBen - cTot;
  v.dRatio = v.dBen / cTot;
  v.overAdopt = v.dAdopt - bTot;
  v.overTotal = v.dBen - bTot;
  // Sensitivity: adoption stalls at the year 1 teams.
  v.sBen = v.ad1 * ptSum;
  v.sCost = v.team3 + v.tools3 + v.setup + v.ad1 * v.migCost;
  v.sLoss = v.sCost - v.sBen;
  // Second stall reading: coverage also stays at the year 1 level.
  v.sBen50 = v.ad1 * v.pt1 * 3;
  v.sLoss50 = v.sCost - v.sBen50;
  // Break-even team count in a steady year at year 1 coverage: yearly team and tools cost over one team's value.
  v.yrCost = v.teamCost + v.tools;
  v.be50 = v.yrCost / v.pt1;
  v.gateNext = v.ad2 - v.ad1;
  return v;
} };
