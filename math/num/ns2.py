# NS-2 twin, written separately from ns2.js. Exact fractions in thousands of dollars, scaled at the end.
from fractions import Fraction as F


def values():
    K = 1000
    # (current ARR, prior ARR) in $K
    arr = {'care': (38000, 34900), 'bill': (21500, 20700), 'eng': (3200, 2000), 'rem': (1100, 800), 'ai': (0, 0)}
    direct = {'care': 7200, 'bill': 4100, 'eng': 3000, 'rem': 2400, 'ai': 1500}
    plat = {'care': 1200, 'bill': 800, 'eng': 400, 'rem': 300, 'ai': 100}
    platform = 2800
    out = {'platform': platform * K}
    # Total spend: direct spend plus the platform team once (independent of the per-line loaded figures).
    total = sum(direct.values()) + platform
    assert sum(plat.values()) == platform
    loaded = {k: direct[k] + plat[k] for k in direct}
    for k in direct:
        out[k + 'Arr'] = arr[k][0] * K
        out[k + 'Dir'] = direct[k] * K
        out[k + 'Plat'] = plat[k] * K
        out[k + 'Ld'] = loaded[k] * K
        if k != 'ai':
            cur, prev = arr[k]
            out[k + 'Prev'] = prev * K
            out[k + 'Add'] = (cur - prev) * K
            out[k + 'Gr'] = F(cur, prev) - 1
            out[k + 'Per'] = F(cur - prev, loaded[k])
    out['platSum'] = sum(plat.values()) * K
    out['total'] = total * K
    out['arrTotal'] = sum(a for a, _ in arr.values()) * K
    out['addTotal'] = (sum(a for a, _ in arr.values()) - sum(p for _, p in arr.values())) * K
    h2 = loaded['eng'] + loaded['rem']
    h3 = loaded['ai']
    core = total - h2 - h3
    out.update(coreLd=core * K, h2Ld=h2 * K, h3Ld=h3 * K, nonCoreLd=(h2 + h3) * K)
    out['h2Share'] = F(h2, total)
    out['h3Share'] = F(h3, total)
    out['coreShare'] = 1 - out['h2Share'] - out['h3Share']
    out['nonCore'] = 1 - out['coreShare']
    out['rdArr'] = F(total, sum(a for a, _ in arr.values()))
    draft = sum(loaded.values()) + platform
    out['draftTotal'] = draft * K
    out['draftCoreLd'] = (loaded['care'] + loaded['bill'] + platform) * K
    out['draftH2'] = F(h2, draft)
    out['draftH3'] = F(h3, draft)
    out['draftCore'] = 1 - out['draftH2'] - out['draftH3']
    out['draftNonCore'] = out['draftH2'] + out['draftH3']
    pilots = [3, 5, 8]
    out.update(aiP1=pilots[0], aiP2=pilots[1], aiP3=pilots[2], aiPilots=pilots[-1], aiPaid=1, aiCrit=4, aiNewCrit=2, aiNewQ=2)
    out['aiConv'] = F(1, pilots[-1])
    out['aiShort'] = 4 - 1
    out['aiSunk'] = F(loaded['ai'] * K) * F(3, 4)
    nb = 23000
    out['nextBudget'] = nb * K
    out['nextAdd'] = (nb - total) * K
    out['target'] = F(2, 5)
    out['coreMax'] = F(nb * 3, 5) * K
    out['nonCoreNeed'] = (nb - F(nb * 3, 5)) * K
    eng_n, ai_n, rem_n, core_n = 5000, 600, loaded['rem'], loaded['care'] + loaded['bill']
    reserve = nb - (eng_n + ai_n + rem_n + core_n)
    out.update(engNext=eng_n * K, remNext=rem_n * K, aiNext=ai_n * K, coreNext=core_n * K, reserve=reserve * K)
    out['engUp'] = (eng_n - loaded['eng']) * K
    out['aiCut'] = (loaded['ai'] - ai_n) * K
    h2n, h3n = eng_n + rem_n, ai_n + reserve
    out.update(h2Next=h2n * K, h3Next=h3n * K, nonCoreNext=(nb - core_n) * K)
    out['coreNextShare'] = F(core_n, nb)
    out['h2NextShare'] = F(h2n, nb)
    out['h3NextShare'] = F(h3n, nb)
    out['nonCoreNextShare'] = 1 - F(core_n, nb)
    # Committed spend outside the core leaves out the reserve: everything that is neither core nor reserve.
    committed = nb - core_n - reserve
    out['committedNonCore'] = committed * K
    out['committedNonCoreShare'] = F(committed, nb)
    # Slide's non-core share truncated to tenths of a percent, by integer division on the exact fraction.
    dn = out['draftNonCore']
    out['draftNonCoreDn'] = F((dn.numerator * 1000) // dn.denominator, 1000)
    out['aiQ'] = F(ai_n * K, 2)
    return out
