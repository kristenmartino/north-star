"""Digital transformation program (NSN-3): independent twin of math/transformation.js.

Written separately, with a different structure: it walks each plan quarter by quarter, keeping which initiatives are
running and live. Each quarter it starts what the plan starts (refusing a start whose dependency is not live), adds the
running load and checks it against the capacity (base plus training once live), charges the running costs, then collects
the value of everything live. After quarter 8 it adds the tail quarters of value from whatever is live. Plans come from
itertools.product; results are keyed by the engine's plan string (start quarters joined, 0 for never).
Output: every valid plan's value and score, the counts, and the best plan.
"""
import json
import os
from fractions import Fraction as F
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, '..', 'data', 'transformation.json')))
INI = D['initiatives']
POS = {x['id']: i for i, x in enumerate(INI)}


def walk(plan):
    live_from = {}
    value = F(0)
    for q in range(1, D['quarters'] + 1):
        # dependencies: a start this quarter needs its dependency live by now
        for i, x in enumerate(INI):
            if plan[i] == q and x['dep']:
                j = POS[x['dep']]
                if plan[j] == 0 or plan[j] + INI[j]['dur'] > q:
                    return None
        running = [i for i, x in enumerate(INI) if plan[i] and plan[i] <= q < plan[i] + x['dur']]
        cap = D['capacity'] + sum(x.get('capacity', 0) for i, x in enumerate(INI) if plan[i] and plan[i] + x['dur'] <= q)
        if sum(INI[i]['load'] for i in running) > cap:
            return None
        value -= sum(F(INI[i]['cost']) for i in running)
        value += sum(F(x['value']) for i, x in enumerate(INI) if plan[i] and plan[i] + x['dur'] <= q)
    # the tail: what is live at the end of quarter 8 keeps paying
    value += D['tail'] * sum(F(x['value']) for i, x in enumerate(INI) if plan[i] and plan[i] + x['dur'] <= D['quarters'])
    return value


def main():
    res = {}
    for plan in product(range(0, D['lastStart'] + 1), repeat=len(INI)):
        v = walk(plan)
        if v is not None:
            res[''.join(map(str, plan))] = v
    vb = max(res.values())
    tops = [k for k, v in res.items() if v == vb]
    print(json.dumps({'n': 7 ** len(INI), 'valid': len(res), 'best': tops[0], 'ties': len(tops), 'bestValue': float(vb),
                      'plans': {k: [float(v), float(100 * v / vb)] for k, v in res.items()}}))


if __name__ == '__main__':
    main()
