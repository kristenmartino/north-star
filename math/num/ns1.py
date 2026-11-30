"""NS-1 numbers, written separately from ns1.js. Exact fractions; each derived value reached another way where possible."""
from fractions import Fraction as F


def values():
    v = {}
    # Inputs
    v.update(teams=8, weeks=12, ktloPct=F(1, 4), aWk=40, bWk=30, cWk=28, oWk=12, oContract=4, aPilot=6, instr=4)
    v.update(arr0=24000000, churn=3360000, contr=480000, exp=5040000, newArr=4800000, exp3=3600000)
    v.update(schedChurn=2016000, renewDue=6000000, atRisk=1800000, ssoDeals=4, ssoArr=2400000, brightArr=600000,
             pilotClinics=6, customers=210)
    # Capacity: count team-weeks per team, then multiply
    per_team_free = v['weeks'] * (1 - v['ktloPct'])          # 9 team-weeks per team after keep-the-lights-on
    v['cap'] = sum(v['weeks'] for _ in range(v['teams']))
    v['draftCap'] = v['cap']
    v['avail'] = per_team_free * v['teams']
    v['ktlo'] = v['cap'] - v['avail']
    items = {'a': v['aWk'], 'b': v['bWk'], 'c': v['cWk'], 'o': v['oWk']}
    v['ask'] = sum(items.values())
    v['draftOver'] = v['ask'] - v['draftCap']
    v['over'] = v['ask'] - v['avail']
    # Plan: what is deferred, item by item, then what is funded
    v['aDefer'] = v['aWk'] - v['aPilot']
    v['oDefer'] = v['oWk'] - v['oContract']
    v['deferred'] = v['aDefer'] + v['oDefer']
    v['fromAsk'] = v['ask'] - v['deferred']
    v['plan'] = v['fromAsk'] + v['instr']
    v['spare'] = v['avail'] - v['plan']
    # AI release in full: take the request, remove the other large item and the uncontracted small requests
    v['aFullSso'] = v['ask'] - v['cWk'] - v['oDefer']
    v['aFullSched'] = v['ask'] - v['bWk'] - v['oDefer']
    # Revenue: walk ending ARR from the parts
    v['lost'] = v['churn'] + v['contr']
    v['kept'] = v['arr0'] - v['lost']
    v['arr1'] = v['kept'] + v['exp'] + v['newArr']
    v['churnPct'] = F(v['churn'], v['arr0'])
    v['churnWrong'] = F(v['churn'], v['arr1'])
    v['grr'] = 1 - F(v['lost'], v['arr0'])
    v['nrr'] = v['grr'] + F(v['exp'], v['arr0'])
    v['exp3Share'] = F(v['exp3'], v['exp'])
    v['nrrNo3'] = v['nrr'] - F(v['exp3'], v['arr0'])
    v['schedShare'] = F(v['schedChurn'], v['churn'])
    v['atRiskShare'] = F(v['atRisk'], v['renewDue'])
    return v
