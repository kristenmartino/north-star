// NSL-1 numbers: the CEO wants a feature for one large customer (Lattice Health, fictional). Python twin: nl1.py.
'use strict';
module.exports = { compute() {
  const northArr = 1800000, arrTotal = 30000000, renewMonths = 5, customWk = 9, planWk = 72, otherN = 3, otherArr = 2700000;
  const stdWk = 8, refreshWk = 8, discWeeks = 2;
  const northShare = northArr / arrTotal, askArr = northArr + otherArr, askShare = askArr / arrTotal, askN = otherN + 1;
  return { northArr, arrTotal, renewMonths, customWk, planWk, otherN, otherArr, stdWk, refreshWk, discWeeks, northShare, askArr, askShare, askN };
} };
