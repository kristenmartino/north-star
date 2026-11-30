// NS-4 numbers: a digital transformation roadmap for Lattice Health (fictional), whose regional resellers are the legacy
// channel. Inputs, then everything derived. Python twin: ns4.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // Channels, last fiscal year. One price list in every channel; resellers keep a margin on what they bill.
  const nResellers = 14, resClin = 2400, resBilled = 36000000, resMargin = 0.20, resNew = 300, top3 = 1300;
  const dirCust = 150, dirRev = 27000000, dirNew = 12;
  const ssClin = 120, ssRev = 1080000, ssNew = 120;
  const resPaid = resBilled * resMargin, resNet = resBilled - resPaid;
  const allCust = resClin + dirCust + ssClin, netTotal = resNet + dirRev + ssRev;
  const resCustShare = resClin / allCust, resNetShare = resNet / netTotal, top3Share = top3 / resClin;
  const resBilledPer = resBilled / resClin, resPer = resNet / resClin, ssPer = ssRev / ssClin, dirPer = dirRev / dirCust;
  const resNewRate = resNew / resClin, dirNewRate = dirNew / dirCust;
  const newTotal = resNew + dirNew + ssNew, resNewShare = resNew / newTotal, ssNewShare = ssNew / newTotal;
  // Self-serve pilot
  const pilotN = ssNew, pilotSwitched = 30, pilotLive = 84;
  const pilotSwitchShare = pilotSwitched / pilotN, pilotLiveShare = pilotLive / pilotN;
  // Draft business case: first full year after launch
  const planSignups = 400, price = 9000, refFee = 0.10;
  const draftSS = planSignups * price;
  const deskSave = 650000, calls = 30000, callCost = 12, portalSave = calls * callCost, cloudSave = 1200000;
  const draftTotal = draftSS + deskSave + portalSave + cloudSave;
  // Correction: a quarter of sign-ups would have come through a reseller anyway
  const switched = planSignups * pilotSwitchShare, incr = planSignups - switched;
  const switchedNetBefore = price * (1 - resMargin), refFeeAmt = price * refFee;
  const switchedAdd = price - switchedNetBefore - refFeeAmt;
  const ssIncrRev = incr * price, ssSwitchAdd = switched * switchedAdd, ssRight = ssIncrRev + ssSwitchAdd;
  const ssOver = draftSS - ssRight, rightTotal = ssRight + deskSave + portalSave + cloudSave;
  // One-time cost by initiative
  const pCost = 300000, cCost = 3200000, cMigFee = 400, sCost = 1100000, gCost = 900000, dCost = 150000;
  const cMigFees = cMigFee * resClin, oneTime = pCost + cCost + sCost + gCost + dCost;
  const draftMonths = 12 * oneTime / draftTotal, rightMonths = 12 * oneTime / rightTotal;
  // Roadmap: durations (quarters), change load per running quarter, capacity, end of support
  const pDur = 1, cDur = 4, sDur = 2, gDur = 2, dDur = 1, pLoad = 1, cLoad = 2, sLoad = 1, gLoad = 1, dLoad = 1;
  const cap = 3, quarters = 8, eosQ = 7;
  const draftQ2 = cLoad + sLoad + gLoad, draftQ3 = cLoad + sLoad + dLoad;
  const draftOverQ2 = draftQ2 - cap, draftOverQ3 = draftQ3 - cap;
  const pace = resClin / cDur, gateN = pace * 2;   // self-serve-first plan: migration quarters 3 and 4 done by the gate
  // Quarterly run-rate benefits (assumption: a quarter of the annual figure from the quarter it goes live)
  const ssQ = ssRight / 4, cQ = cloudSave / 4, dQ = deskSave / 4, gQ = portalSave / 4;
  // Self-serve first (S Q2-Q3, C Q3-Q6, D Q4) against cloud first (C Q2-Q5, D Q3, S Q4-Q5): live quarters gained or lost
  const sGainQ = 2, cLoseQ = 1, dLoseQ = 1;
  const planGain = sGainQ * ssQ - cLoseQ * cQ - dLoseQ * dQ;
  return { nResellers, resClin, resBilled, resMargin, resNew, top3, dirCust, dirRev, dirNew, ssClin, ssRev, ssNew,
    resPaid, resNet, allCust, netTotal, resCustShare, resNetShare, top3Share, resBilledPer, resPer, ssPer, dirPer,
    newTotal, resNewShare, ssNewShare, pilotN, pilotSwitched, pilotLive, pilotSwitchShare, pilotLiveShare,
    planSignups, price, refFee, draftSS, deskSave, calls, callCost, portalSave, cloudSave, draftTotal,
    switched, incr, switchedNetBefore, refFeeAmt, switchedAdd, ssIncrRev, ssSwitchAdd, ssRight, ssOver, rightTotal,
    pCost, cCost, cMigFee, sCost, gCost, dCost, cMigFees, oneTime, draftMonths, rightMonths,
    pDur, cDur, sDur, gDur, dDur, pLoad, cLoad, sLoad, gLoad, dLoad, cap, quarters, eosQ,
    draftQ2, draftQ3, draftOverQ2, draftOverQ3, pace, gateN, resNewRate, dirNewRate, ssQ, cQ, dQ, gQ, sGainQ, cLoseQ, dLoseQ, planGain };
} };
