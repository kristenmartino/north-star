"""Design system adoption (NSN-2): independent twin of math/designsystem.js.

Written separately, with a different structure: it follows each of the eight product teams on its own, in exact fractions.
For every team it keeps the chance that the team is on the system; each half a team not yet on it joins with chance
coverage x (base + perSupport x support people). A team's benefit in a half is its chance of being on the system x
coverage x (its delivery and consistency benefit + its accessibility benefit x audited share). The half's team cost is
added once. Plans are enumerated with itertools.product over (people, focus) pairs, so the order and encoding differ from
the engine's; results are keyed by the engine's plan key (letters a-m for choices 0-12).
Output: every plan's value and score, the best plan, the count of plans tied with it, and the reference plans' values.
"""
import json
import os
from fractions import Fraction as F
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, '..', 'data', 'designsystem.json')))
TEAMS = D['teams']
BUILD, AUDIT, DECAY = F(D['build']), F(D['audit']), F(D['decay'])
BASE, PER_SUP = F(D['base']), F(D['perSupport'])
DELIVERY = F(D['hours'] * D['rate'] + D['consistencyDefects'] * D['consistencyCost'])
A11Y = F(D['a11yDefects'] * D['a11yCost'])
PERSON, TAIL = F(D['person']), F(D['tail'])
FOCUS = ['build', 'adopt', 'a11y']
OPTIONS = [(0, None)] + [(p, f) for p in range(1, D['maxPeople'] + 1) for f in FOCUS]


def letter(option):
    people, focus = option
    return chr(97 + (0 if people == 0 else (people - 1) * 3 + FOCUS.index(focus) + 1))


def walk(plan):
    on = [F(0)] * TEAMS          # each team's chance of being on the system
    coverage, audited = F(0), F(0)
    value = F(0)
    last = F(0)
    for people, focus in plan:
        if people == 0:
            coverage -= coverage * DECAY
        if focus == 'build':
            coverage = min(F(1), coverage + BUILD * people)
        if focus == 'a11y':
            audited = min(F(1), audited + AUDIT * people)
        support = people if focus == 'adopt' else 0
        join = coverage * (BASE + PER_SUP * support)
        half = F(0)
        for t in range(TEAMS):
            on[t] = on[t] + (1 - on[t]) * join
            half += on[t] * coverage * (DELIVERY + A11Y * audited)
        value += half - PERSON * people
        last = half
    return value + TAIL * last


def main():
    res = {}
    for plan in product(OPTIONS, repeat=D['halves']):
        res[''.join(letter(o) for o in plan)] = walk(plan)
    vb = max(res.values())
    tops = [k for k, v in res.items() if v == vb]
    out = {k: [float(v), float(100 * v / vb)] for k, v in res.items()}
    print(json.dumps({'n': len(res), 'best': tops[0], 'ties': len(tops), 'bestValue': float(vb), 'plans': out}))


if __name__ == '__main__':
    main()
