"""NSL-1 numbers, written separately from nl1.js (exact fractions)."""
from fractions import Fraction as F


def values():
    others = [900000, 1000000, 800000]          # the three other health systems that asked for referral reporting
    north, total = 1800000, 30000000
    asking = [north] + others
    return {
        'northArr': north, 'arrTotal': total, 'renewMonths': 5, 'customWk': 9, 'planWk': 72,
        'otherN': len(others), 'otherArr': sum(others), 'stdWk': 8, 'refreshWk': 8, 'discWeeks': 2,
        'northShare': F(north, total), 'askArr': sum(asking), 'askShare': F(sum(asking), total), 'askN': len(asking),
    }
