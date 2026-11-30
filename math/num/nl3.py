"""NSL-3 twin, written separately from nl3.js: costs from person-hours, totals summed term by term."""
from fractions import Fraction as F


def values():
    rate, hours = 100, 40
    custom = sum(rate * hours * 6 for _ in range(12))          # six people, twelve weeks, week by week
    upkeep = 90000
    custom3 = custom + upkeep + upkeep + upkeep
    theme = sum(rate * hours * 2 for _ in range(4))
    a, b, acv = 600000, 450000, 900000
    return dict(acv=acv, weeks=6, attain=F(41, 50), cPeople=6, cWeeks=12, hrsWk=hours, rate=rate, upkeep=upkeep,
                tPeople=2, tWeeks=4, otherA=a, otherB=b, years=3, custom=custom, custom3=custom3, theme=theme,
                others=a + b, pipe=acv + a + b, late=12 - 6, share3=F(custom3, acv))
