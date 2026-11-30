// NSL-4 numbers: a business-unit head resists Lattice Health's shared digital platform (fictional). Inputs, then
// everything derived. Python twin: nl4.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const units = 3, othersQ = 1, maxDelayQ = 2, deadlineQ = 4;
  const msgRun = 1400000, vendorYr = 720000, charge = 600000, eng = 6, engLeft = 2, calder = 4800000;
  const peopleHost = msgRun - vendorYr, netSave = msgRun - charge, chargeQ = charge / 4, runQ = msgRun / 4;
  const engStay = eng - engLeft, herQ = othersQ + maxDelayQ, chargeEarly = chargeQ * (herQ);
  // Vendor contract: renews in renewMonths; a three-year commitment or a six-month extension
  const renewMonths = 5, commit = 2160000, commitMonths = 36, ext = 450000, extMonths = 6;
  const commitMonth = commit / commitMonths, extMonth = ext / extMonths;
  const migrateMonth = herQ * 3, usedMonths = migrateMonth - renewMonths;
  const stranded = commit - usedMonths * commitMonth, extPremium = ext - extMonths * commitMonth;
  return { units, othersQ, maxDelayQ, deadlineQ, msgRun, vendorYr, charge, eng, engLeft, calder, peopleHost, netSave,
    chargeQ, runQ, engStay, herQ, chargeEarly, renewMonths, commit, commitMonths, ext, extMonths, commitMonth, extMonth,
    migrateMonth, usedMonths, stranded, extPremium };
} };
