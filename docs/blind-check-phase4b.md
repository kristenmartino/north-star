# Blind check, Phase 4b (Craft packets NS-1..4, role-plays NSL-1..4), Nov 29, 2026

Checkers: Claude Sonnet agents, no web access. Each solved a packet from `.scratch/blind5/packet-*.md` with its own arithmetic, then opened the key and checklist (`key-*.md`, `checklists.md`). A separate checker read the four role-plays (`roleplays.json`) for whether the good outcome can be reached from what the stakeholder will say.

## Packets
- Every number the solvers computed equals the key (Measured). The problems found were in what the keys and checklists asked for.
- NS-1, first 90 days (Chief Product Officer lane):
  - The key called a plan reasonable that is infeasible: funding the AI release in full with single sign-on needs 40 + 30 + 4 = 74 team-weeks of 72. The key now shows the arithmetic: funding it in full drops single sign-on and breaks Brightwater's signed contract.
  - Scheduling is "named in" 60% of lost ARR and the at-risk renewals "have open scheduling complaints", stated as an association.
  - The board deck's AI row says next quarter; "this quarter" now means only the current quarter.
  - The packet states June 30 falls in next quarter, keep-the-lights-on is the same for every team, Brightwater needs all 30 single sign-on team-weeks, and event tracking's 4 team-weeks come from the same capacity.
  - "Churn held" cannot be tested (no prior-year churn); the key lists it as a second flaw in the slide.
- NS-2, board portfolio review (Chief Product Officer lane):
  - The 40% rule is stated: spend counts by the horizon of the line it funds, fully loaded; the platform team is not a horizon; the reserve is reported both ways (42.2% with it, 36.1% on committed spend). Checklist 2.3 asks how the reserve is counted.
  - The bar of 2 paid sites is marked a judgment call (doubling in two quarters).
  - The $0.6M covers two quarters; the second half comes from the reserve if the bet passes.
  - The $23.0M includes the platform team. The slide's share accepts 32.4% or 32.3%. ARR added is net of churn and contraction.
- NS-3, design system case (Chief Design Officer lane):
  - The year-2 gate (3 teams, 50% coverage) equalled the stall case it guards against. Break-even at 50% coverage is $580,000 ÷ $145,000 = 4 teams. The gate is now 3 teams plus signed commitments with migration dates from the next 3; a floor of 4 teams is accepted.
  - The $320,000 stall loss states that coverage keeps rising; with coverage held at 50% the loss is $755,000. Either is accepted with the assumption named.
  - The plan table separates teams on the system all year (3, 6, 8) from teams that join (3, 3, 2).
  - The McKinsey point asks for a correlation reading and the study; defects at zero on covered screens are labeled an assumption; library analytics and WCAG 2.2 AA appear only in the model answer.
- NS-4, legacy channel roadmap (Chief Digital Officer lane):
  - The gate said "fewer than 600 clinics by the end of quarter 4" after two migration quarters at 600; it is now 1,200 (`ns4.gateN`, computed two ways).
  - The packet's reseller-signing rule contradicted the key's plans: resellers now sign before the migration or self-serve touches their clinics; the portal and order desk need no new contract. The key also accepts a delayed-portal plan.
  - The recommended plan finishes the migration in quarter 6 and is live in quarter 7, the last quarter of support, so a one-quarter slip misses the date; cloud first is live a quarter earlier. The $932,500 comparison is labeled revenue and savings together.
  - A packet line says Lattice's desk and hosting bear the portal and on-premises costs; challenging those lines earns extra credit. All 2,400 reseller clinics migrate; the pipeline clinics are ones resellers expected to close; growth is asked as new customers over year-end customers (12.5% and 8%).

## Role-plays
- NSL-1: a joint call with the customer's CIO is an allowed offer (the good outcome needs one); the hidden share clause and "starting within two weeks" are removed.
- NSL-2: the Chief Technology Officer names her 1-hour outage target if asked; the 12 reliability sprints replace the draft's 8 and land before the integration's last month; rubric 1 names the Northfield link.
- NSL-3: the accessibility conformance statement is an allowed offer.
- NSL-4: the brief opens at the start of quarter 1 and gives the deadline as a quarter; the renewal falls early in quarter 2; the charge-back starts the quarter after her stack is retired, so the $1,920,000 stranded on a three-year vendor deal follows from the facts. Every brief is 110 words or fewer.

Bare colliding acronyms: none. "Not X but Y", "X rather than Y", "instead of": none.

After the fixes: build clean, cross-check 210,061 values JS = Python; Playwright 1,780 of 1,780 (Measured).
