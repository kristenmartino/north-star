"""NS-4 numbers, written separately from ns4.js. Exact fractions. Shares come from counts; the corrected self-serve
benefit is reached by taking the overstatement off the draft; the plan comparison is found by simulating both
schedules quarter by quarter and checking each against the change capacity."""
from fractions import Fraction as F


def values():
    v = {}
    v.update(nResellers=14, resClin=2400, resBilled=36000000, resMargin=F(1, 5), resNew=300, top3=1300,
             dirCust=150, dirRev=27000000, dirNew=12, ssClin=120, ssRev=1080000, ssNew=120)
    v['resBilledPer'] = F(v['resBilled'], v['resClin'])
    v['resPer'] = v['resBilledPer'] * (1 - v['resMargin'])          # net per clinic first, then totals
    v['resNet'] = v['resPer'] * v['resClin']
    v['resPaid'] = v['resBilled'] - v['resNet']
    v['ssPer'] = F(v['ssRev'], v['ssClin'])
    v['dirPer'] = F(v['dirRev'], v['dirCust'])
    v['allCust'] = sum([v['resClin'], v['dirCust'], v['ssClin']])
    v['netTotal'] = v['resPer'] * v['resClin'] + v['dirPer'] * v['dirCust'] + v['ssPer'] * v['ssClin']
    v['resCustShare'] = 1 - F(v['dirCust'] + v['ssClin'], v['allCust'])
    v['resNetShare'] = 1 - F(v['dirRev'] + v['ssRev'], 1) / v['netTotal']
    v['top3Share'] = F(v['top3'], v['resClin'])
    v['newTotal'] = v['resNew'] + v['dirNew'] + v['ssNew']
    v['resNewShare'] = F(v['resNew'], v['newTotal'])
    v['ssNewShare'] = F(v['ssNew'], v['newTotal'])
    v['resNewRate'] = F(v['resNew'] * 1000 // v['resClin'], 1000)     # 125 per 1,000 clinics
    v['dirNewRate'] = F(v['dirNew'] * 100 // v['dirCust'], 100)
    assert v['resNewRate'] * v['resClin'] == v['resNew'] and v['dirNewRate'] * v['dirCust'] == v['dirNew']
    # Pilot
    v.update(pilotN=120, pilotSwitched=30, pilotLive=84)
    v['pilotSwitchShare'] = F(v['pilotSwitched'], v['pilotN'])
    v['pilotLiveShare'] = F(v['pilotLive'], v['pilotN'])
    # Draft business case
    v.update(planSignups=400, price=9000, refFee=F(1, 10), deskSave=650000, calls=30000, callCost=12, cloudSave=1200000)
    v['draftSS'] = v['price'] * v['planSignups']
    v['portalSave'] = v['callCost'] * v['calls']
    v['draftTotal'] = v['draftSS'] + v['deskSave'] + v['portalSave'] + v['cloudSave']
    # Correction: a switched clinic was already worth price x (1 - margin) to Lattice, and now also costs the fee.
    v['switched'] = F(v['planSignups'] * v['pilotSwitched'], v['pilotN'])
    v['incr'] = F(v['planSignups'] * (v['pilotN'] - v['pilotSwitched']), v['pilotN'])
    v['switchedNetBefore'] = v['price'] - v['price'] * v['resMargin']
    v['refFeeAmt'] = F(v['price'], 10)
    v['switchedAdd'] = v['price'] * (v['resMargin'] - v['refFee'])
    v['ssOver'] = v['switched'] * (v['switchedNetBefore'] + v['refFeeAmt'])
    v['ssRight'] = v['draftSS'] - v['ssOver']
    v['ssIncrRev'] = v['incr'] * v['price']
    v['ssSwitchAdd'] = v['ssRight'] - v['ssIncrRev']
    v['rightTotal'] = v['draftTotal'] - v['ssOver']
    # One-time costs
    costs = {'p': 300000, 'c': 3200000, 's': 1100000, 'g': 900000, 'd': 150000}
    v.update(pCost=costs['p'], cCost=costs['c'], sCost=costs['s'], gCost=costs['g'], dCost=costs['d'], cMigFee=400)
    v['cMigFees'] = v['cMigFee'] * v['resClin']
    v['oneTime'] = sum(costs.values())
    v['draftMonths'] = F(v['oneTime']) / v['draftTotal'] * 12
    v['rightMonths'] = F(v['oneTime']) / v['rightTotal'] * 12
    # Roadmap
    dur = {'p': 1, 'c': 4, 's': 2, 'g': 2, 'd': 1}
    load = {'p': 1, 'c': 2, 's': 1, 'g': 1, 'd': 1}
    v.update(pDur=dur['p'], cDur=dur['c'], sDur=dur['s'], gDur=dur['g'], dDur=dur['d'],
             pLoad=load['p'], cLoad=load['c'], sLoad=load['s'], gLoad=load['g'], dLoad=load['d'],
             cap=3, quarters=8, eosQ=7)
    v['pace'] = F(v['resClin'], dur['c'])

    def loads(starts):
        return [sum(load[k] for k, s in starts.items() if s <= q < s + dur[k]) for q in range(1, 9)]

    def live(starts, k):
        return starts[k] + dur[k]                      # first quarter it is live

    draft = {'p': 1, 'g': 1, 'c': 2, 's': 2, 'd': 3}
    dl = loads(draft)
    v['draftQ2'], v['draftQ3'] = dl[1], dl[2]
    v['draftOverQ2'], v['draftOverQ3'] = dl[1] - v['cap'], dl[2] - v['cap']
    cloud_first = {'p': 1, 'g': 1, 'c': 2, 'd': 3, 's': 4}
    ss_first = {'p': 1, 'g': 1, 's': 2, 'c': 3, 'd': 4}
    for plan in (cloud_first, ss_first):
        assert max(loads(plan)) <= v['cap']
        assert live(plan, 'c') <= v['eosQ'] + 1          # migration done by the end of quarter 7
        assert plan['c'] >= live(plan, 'p') and plan['s'] >= live(plan, 'p') and plan['d'] >= live(plan, 'g')
    q = {'s': F(v['ssRight']) / 4, 'c': F(v['cloudSave'], 4), 'd': F(v['deskSave'], 4), 'g': F(v['portalSave'], 4)}
    v['ssQ'], v['cQ'], v['dQ'], v['gQ'] = q['s'], q['c'], q['d'], q['g']

    def delivered(plan):
        return sum(q[k] for k in q for t in range(1, 9) if t >= live(plan, k))

    v['planGain'] = delivered(ss_first) - delivered(cloud_first)
    # Gate at the end of quarter 4 in the self-serve-first plan: clinics expected moved, counted quarter by quarter
    v['gateN'] = sum(v['pace'] for t in range(1, 5) if ss_first['c'] <= t < ss_first['c'] + dur['c'])
    v['sGainQ'] = live(cloud_first, 's') - live(ss_first, 's')
    v['cLoseQ'] = live(ss_first, 'c') - live(cloud_first, 'c')
    v['dLoseQ'] = live(ss_first, 'd') - live(cloud_first, 'd')
    return v
