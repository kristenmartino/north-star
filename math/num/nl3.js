// NSL-3 A sales leader wants a custom build to close a deal (Lattice Health, fictional). Twin: nl3.py. Draft.
'use strict';
module.exports = { compute() {
  const v = { acv: 900000, weeks: 6, attain: 0.82, cPeople: 6, cWeeks: 12, hrsWk: 40, rate: 100, upkeep: 90000,
    tPeople: 2, tWeeks: 4, otherA: 600000, otherB: 450000, years: 3 };
  v.custom = v.cPeople * v.cWeeks * v.hrsWk * v.rate;
  v.custom3 = v.custom + v.years * v.upkeep;
  v.theme = v.tPeople * v.tWeeks * v.hrsWk * v.rate;
  v.others = v.otherA + v.otherB;
  v.pipe = v.acv + v.others;
  v.late = v.cWeeks - v.weeks;
  v.share3 = v.custom3 / v.acv;
  return v;
} };
