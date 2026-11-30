"""NS-3 twin, written separately from ns3.js. Works from the value of one adopted team at full coverage and scales by
coverage, with exact fractions; costs are summed by line over three years, cumulative net by running totals."""
from fractions import Fraction as F


def values():
    teams, ui, reuse, rate = 8, 8000, F(3, 10), 100
    cov = [F(1, 2), F(7, 10), F(4, 5)]
    cdef, ccost, adef, acost = 40, 500, 12, 2500
    adopted = [3, 6, 8]
    team_n, salary, tools, setup, mig_hours = 3, 180000, 40000, 200000, 400
    out = dict(teams=teams, uiHours=ui, reuse=reuse, rate=rate, cov1=cov[0], cov2=cov[1], cov3=cov[2],
               cdef=cdef, ccost=ccost, adef=adef, acost=acost, ad1=3, ad2=6, ad3=8,
               teamN=team_n, salary=salary, tools=tools, setup=setup, migHours=mig_hours, mck=32)
    # value per adopted team at 100% coverage, by line
    full_h = ui * reuse * rate          # delivery hours in dollars
    full_c = cdef * ccost               # consistency defects
    full_a = adef * acost               # accessibility defects
    team_cost = salary * team_n
    mig = rate * mig_hours
    out.update(teamCost=team_cost, migCost=mig)
    running = 0
    for y, c in enumerate(cov, start=1):
        out['hrs%d' % y] = ui * reuse * c
        out['hv%d' % y] = full_h * c
        out['cn%d' % y] = cdef * c
        out['cv%d' % y] = full_c * c
        out['an%d' % y] = adef * c
        out['av%d' % y] = full_a * c
        out['pt%d' % y] = (full_h + full_c + full_a) * c
        out['b%d' % y] = out['pt%d' % y] * adopted[y - 1]
        joined = adopted[y - 1] - (adopted[y - 2] if y > 1 else 0)
        out['new%d' % y] = joined
        out['mig%d' % y] = joined * mig
        out['c%d' % y] = team_cost + tools + joined * mig + (setup if y == 1 else 0)
        running += out['b%d' % y] - out['c%d' % y]
        out['cum%d' % y] = running
    sum_cov = sum(cov)
    per_team_3yr = (full_h + full_c + full_a) * sum_cov
    hours_3yr = full_h * sum_cov
    benefits = sum(a * c for a, c in zip(adopted, cov)) * (full_h + full_c + full_a)
    costs = 3 * team_cost + 3 * tools + setup + adopted[-1] * mig
    out.update(bTot=benefits, cTot=costs, net=benefits - costs, ptSum=per_team_3yr, hvSum=hours_3yr,
               loss1=out['c1'] - out['b1'], n2=out['b2'] - out['c2'], n3=out['b3'] - out['c3'],
               ratio=F(benefits) / costs, team3=3 * team_cost, tools3=3 * tools, migTot=teams * mig)
    d_adopt = teams * per_team_3yr
    d_cap = teams * hours_3yr
    out.update(dAdopt=d_adopt, dCap=d_cap, dBen=d_adopt + d_cap, dNet=d_adopt + d_cap - costs,
               dRatio=F(d_adopt + d_cap) / costs, overAdopt=d_adopt - benefits, overTotal=d_adopt + d_cap - benefits)
    s_ben = adopted[0] * per_team_3yr
    s_cost = 3 * (team_cost + tools) + setup + adopted[0] * mig
    out.update(sBen=s_ben, sCost=s_cost, sLoss=s_cost - s_ben)
    # coverage frozen at year 1: three teams, three years, each year at the first coverage
    frozen = sum(adopted[0] * (full_h + full_c + full_a) * cov[0] for _ in range(3))
    out.update(sBen50=frozen, sLoss50=s_cost - frozen)
    # smallest whole team count whose yearly value at year 1 coverage covers the yearly team and tools cost
    per_team = (full_h + full_c + full_a) * cov[0]
    n = 0
    while n * per_team < team_cost + tools:
        n += 1
    assert n * per_team == team_cost + tools  # break-even falls on a whole team here
    out.update(yrCost=team_cost + tools, be50=n, gateNext=adopted[1] - adopted[0])
    return out
