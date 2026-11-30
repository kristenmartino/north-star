# Blind check, Phase 1 (decks pom1 and dio1, sim NSN-1), Nov 29, 2026

Checkers: two Claude Sonnet agents.
- Decks: opened only `.scratch/blind1/decks.md` (lessons, questions and cards from the bank in `build/index.html`), never the key or source files.
- Sim: opened `.scratch/blind1/sim.md` (briefing and full data), wrote its own Python from it alone (`/tmp/sim_check.py`), and only then opened the debrief.

## Decks
- 27 of 27 answers equal the key (Measured: `diff` of the checker's answers against the key is empty).
- Questions it called weakly supported, now fixed:
  - DIO1-02: "a startup" pulled toward embedding; now "a young design function".
  - POM1-13: pom1-5 now says a product operations lead who approves each team's roadmap is deciding what teams build (Inferred).
  - POM1-08: pom1-3 now carries the point that a qualitative insights team coaches teams to run their own research (Read, SVPG product ops overview).
- Source checks (pages re-opened Nov 29):
  - McKinsey's operating model index is built from respondents' self-reported maturity: now tagged Read. The 60% and 16% figures compare the top half with the bottom half; POM1C-03 now says so.
  - SVPG intro: releases "usually at a minimum of once every 2 weeks, but ideally continuously"; the lesson now says that.
  - Cagan's feature-teams post does give value and viability to the stakeholder in a feature team: Read, unchanged.
  - NN/g's 557-person survey ran in late 2019 and was published Jan 3, 2021: lesson, DIO1-04 and DIO1C-04 now say both.
  - NN/g's maturity page puts most organizations that function acceptably at stage 4: Read, wording sharpened.
- Other fixes: one Torres URL made consistent (/2021/05/); POM1-05 "best shows" softened to "would help show"; POM1-12 and POM1C-10 list the three parts of product operations correctly; DIO1C-08 credits the "McKinsey sells design services" point to Dezeen; the pom1-4 title no longer uses a contrast construction ("Outcome roadmaps and OKRs for product teams").

## Sim NSN-1
- The checker's own enumeration reproduced everything (Measured): 8,361 valid plans of 15,625; best plan unique at $1,380,000 (second best $1,320,000); funding nothing $0; funding everything invalid (quarter 1 $200,000 over). Reference scores 100, 79.0, 63.0, 0 and invalid; every debrief number and claim matched.
- Flags fixed:
  1. "Keeping every bet that started well" did not define "started well". The debrief and the reference label now name the rule (every bet whose first usage signal was up), and the build asserts the plan funds exactly those bets.
  2. Scheduling refresh shows flat pipeline while its value curve pays: the debrief now says its pipeline was accurate (no new revenue) and that its value shows only in what each quarter adds against its cost.
- Not changed: the overrun note's mention of higher costs repeats what the cost row shows (minor); "strongest start" for AI visit notes holds on net value after quarter 1.

Bare colliding acronyms: none. "Not X but Y", "X rather than Y", "instead of": none.

After the fixes: decks clean (pom1 key strictly longest 2/15, dio1 2/12); build cross-check 32,348 values JS = Python; Playwright 336 of 336 (Measured).
