"""Product portfolio allocation (NSN-1): independent twin of math/portfolio.js.

Written separately, with a different structure: it walks the plan quarter by quarter in exact fractions. In quarter q a
bet is funded if its stop is after q; the quarter's spend is checked against the budget, and each funded bet adds its
cost to spend and the step value[q] - value[q-1] to worth. Value = worth - spend. Plans are enumerated with
itertools.product, so the order differs from the engine's counter; results are keyed by plan.
Input on stdin: nothing needed. Output: every plan's validity, value and score (valid plans only), the counts, and the best.
"""
import json
import os
import sys
from fractions import Fraction
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, '..', 'data', 'portfolio.json')))
BUDGET = Fraction(D['budgetQ'])
BETS = D['bets']


def walk(plan):
    worth = Fraction(0)
    spend = Fraction(0)
    valid = True
    for q in range(1, D['quarters'] + 1):
        q_spend = Fraction(0)
        for bet, stop in zip(BETS, plan):
            if stop > q:
                q_spend += Fraction(bet['cost'][q - 1])
                worth += Fraction(bet['value'][q]) - Fraction(bet['value'][q - 1])
        if q_spend > BUDGET:
            valid = False
        spend += q_spend
    return valid, worth - spend


def main():
    plans = list(product(range(1, 6), repeat=len(BETS)))
    res = {p: walk(p) for p in plans}
    valid = [p for p in plans if res[p][0]]
    vb = max(res[p][1] for p in valid)
    tops = [p for p in valid if res[p][1] == vb]
    v0 = res[(1,) * len(BETS)][1]
    out = {}
    for p in plans:
        ok, v = res[p]
        out[''.join(map(str, p))] = [ok, float(v), float(100 * (v - v0) / (vb - v0)) if ok else None]
    print(json.dumps({'n': len(plans), 'valid': len(valid), 'best': list(tops[0]), 'ties': len(tops), 'bestValue': float(vb), 'v0': float(v0), 'plans': out}))


if __name__ == '__main__':
    main()
