// NS-1 numbers: first 90 days as Chief Product Officer at Lattice Health (fictional). Inputs, then everything derived.
// Python twin: ns1.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // Capacity and the inherited roadmap (team-weeks)
  const teams = 8, weeks = 12, ktloPct = 0.25;
  const aWk = 40, bWk = 30, cWk = 28, oWk = 12, oContract = 4, draftCap = teams * weeks;
  const cap = teams * weeks, ktlo = cap * ktloPct, avail = cap - ktlo;
  const ask = aWk + bWk + cWk + oWk;
  const draftOver = ask - draftCap, over = ask - avail;
  // The plan: scheduling in full, single sign-on in full, a measured AI pilot, event tracking, the contracted small items
  const aPilot = 6, instr = 4;
  const plan = cWk + bWk + aPilot + instr + oContract;
  const fromAsk = cWk + bWk + aPilot + oContract;
  const deferred = ask - fromAsk, aDefer = aWk - aPilot, oDefer = oWk - oContract;
  const spare = avail - plan;
  const aFullSso = aWk + bWk + oContract, aFullSched = aWk + cWk + oContract;
  // Finance's revenue figures for last year
  const arr0 = 24000000, churn = 3360000, contr = 480000, exp = 5040000, newArr = 4800000;
  const arr1 = arr0 - churn - contr + exp + newArr;
  const churnPct = churn / arr0, churnWrong = churn / arr1;
  const kept = arr0 - churn - contr, grr = kept / arr0, nrr = (kept + exp) / arr0;
  const exp3 = 3600000, exp3Share = exp3 / exp, nrrNo3 = (kept + exp - exp3) / arr0;
  const lost = churn + contr;
  // Churn reasons, renewals, deals
  const schedChurn = 2016000, schedShare = schedChurn / churn;
  const renewDue = 6000000, atRisk = 1800000, atRiskShare = atRisk / renewDue;
  const ssoDeals = 4, ssoArr = 2400000, brightArr = 600000, pilotClinics = 6, customers = 210;
  return { teams, weeks, ktloPct, cap, ktlo, avail, draftCap, aWk, bWk, cWk, oWk, oContract, ask, draftOver, over,
    aPilot, instr, plan, fromAsk, deferred, aDefer, oDefer, spare, aFullSso, aFullSched,
    arr0, churn, contr, exp, newArr, arr1, churnPct, churnWrong, kept, grr, nrr, exp3, exp3Share, nrrNo3, lost,
    schedChurn, schedShare, renewDue, atRisk, atRiskShare, ssoDeals, ssoArr, brightArr, pilotClinics, customers };
} };
