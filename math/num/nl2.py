# NSL-2 twin, written separately from nl2.js. Capacity is built team by team; shares as exact fractions.
from fractions import Fraction as F


def values():
    roadmap = [('north', 10), ('sched', 8), ('aipa', 6), ('deny', 7), ('mobile', 11)]
    team_sprints = [5] * 10
    cap0 = sum(team_sprints)
    feat = sum(n for _, n in roadmap)
    out = dict(roadmap)
    out.update(teams=len(team_sprints), sprints=team_sprints[0], cap0=cap0, feat=feat)
    out['slack'] = cap0 - feat
    out['slackPct'] = F(cap0 - feat, cap0)
    out['ask'] = F(3, 10)
    out['askSprints'] = cap0 * 3 // 10
    out['askOver'] = out['askSprints'] - out['slack']
    # Two senior platform engineers leave: one team-sprint of output each.
    lost = [1, 1]
    cap = cap0 - sum(lost)
    out.update(leavers=len(lost), capLost=sum(lost), cap=cap)
    out['slackReal'] = cap - feat
    out['slackRealPct'] = F(cap - feat, cap)
    out['offer'] = F(1, 4)
    out['offerSprints'] = cap // 4
    out['featFit'] = cap * 3 // 4
    out['cut'] = feat - cap * 3 // 4
    out.update(outages=3, outageHours=11, credit=180000, creditHours=4, claims=4, targetHours=1)
    return out
