"""NSL-4 numbers, written separately from nl4.js. The stranded commitment is counted month by month; the early
charge-back is summed quarter by quarter while her own stack still runs."""
from fractions import Fraction as F


def values():
    v = dict(units=3, othersQ=1, maxDelayQ=2, deadlineQ=4, msgRun=1400000, vendorYr=720000, charge=600000, eng=6,
             engLeft=2, calder=4800000, renewMonths=5, commit=2160000, commitMonths=36, ext=450000, extMonths=6)
    v['peopleHost'] = v['msgRun'] - v['vendorYr']
    v['chargeQ'] = F(v['charge'], 4)
    v['runQ'] = F(v['msgRun'], 4)
    v['netSave'] = 4 * (v['runQ'] - v['chargeQ'])
    v['engStay'] = len([e for e in range(v['eng']) if e >= v['engLeft']])
    v['herQ'] = v['othersQ'] + v['maxDelayQ']
    v['chargeEarly'] = sum(v['chargeQ'] for qtr in range(1, v['deadlineQ'] + 1) if qtr <= v['herQ'])
    v['commitMonth'] = F(v['commit'], v['commitMonths'])
    v['extMonth'] = F(v['ext'], v['extMonths'])
    v['migrateMonth'] = 3 * v['herQ']
    term = range(v['renewMonths'] + 1, v['renewMonths'] + 1 + v['commitMonths'])     # months the commitment covers
    used = [m for m in term if m <= v['migrateMonth']]
    v['usedMonths'] = len(used)
    v['stranded'] = sum(v['commitMonth'] for m in term if m > v['migrateMonth'])
    v['extPremium'] = v['extMonths'] * (v['extMonth'] - v['commitMonth'])
    return v
