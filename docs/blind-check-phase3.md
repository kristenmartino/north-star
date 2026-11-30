# Blind check, Phase 3 (decks dsy1, rso1, dms1, axg1, dlh1, dcs1; sim NSN-2), Nov 29, 2026

Checkers: three Claude Sonnet agents, no web access.
- Decks: each opened only its packet (`.scratch/blind3/c.md`: dsy1, rso1, dms1; `d.md`: axg1, dlh1, dcs1), built from the bank in `build/index.html`, never the key or source files.
- Sim: opened `.scratch/blind3/sim.md` (briefing and full data), wrote its own Python with exact fractions (`/tmp/ds_check.py`), and only then opened the debrief.

## Decks
- 32 of 32 and 34 of 34 answers equal the key (Measured: `diff` of each checker's answers against the key is empty).
- Fixed:
  - axg1-1, AXG1-01, the WCAG versions card: "2.2 covers 2.1 and 2.0" now attributed to W3C with the 4.1.1 exception stated.
  - axg1-2: one Inferred line that the European Accessibility Act is EU law applied by each member state, and that its reach to non-EU and small sellers is for counsel; AXG1-06 now says "runs e-commerce services for EU consumers" and "to check".
  - AXG1C-08 drops "A W3C Note" (not in the lesson); AXG1C-09 restated positively.
  - dlh1-2: dropped "2026" for the undated newsletter and tagged its mechanisms Relayed (one weak source); a GOV.UK Service Manual paragraph on service assessments (Read, Nov 29) now gives the lesson a second, government source.
  - dlh1-3: "leads the product design function" (was "the whole function", which clashed with GitLab's Chief Design Officer in dcs1-3).
  - DLH1-10 now asks which concern Wienke raises (the lesson had no claim about withdrawals); DLH1-03 and DCS1-09 stems ask what the lesson points to, since their keys rest on Inferred lines.
  - dlh1-1 and dcs1-2: two negative constructions restated positively.
  - dcs1-2: Nielsen's 8% to 13% is the usability share of project budgets.
  - dms1-1, DMS1-03, the success rate card: the averaging argument is now Inferred (the checker doubted it is on the page; not re-opened, see below); "developed by John Brooke in 1986".
  - DMS1-07: the option that wrote out an ROI formula is now in words; the option naming McKinsey's index (not in the lesson) is generic. DMS1-08's key is no longer circular. DMS1-09 spells out Net Promoter Score.
  - dsy1-1: dropped "nobody is meant to run all nine". dsy1-3: the two-to-five team sizes are now noted as below the minimum for a dedicated team in dsy1-2. dsy1-4, DSY1-10, DSY1C-09: the inserts-and-detachments reading is hedged as an inference.
  - rso1-1: the larger job is stated first. RSO1-02: "all of their data" (the lesson's words). rso1-4: "the foundation end of that order" (was "the bottom", which read as the luxury end).

## Sim NSN-2
- The checker's own enumeration reproduced every debrief number (Measured): 28,561 plans; the best plan unique at $3,552,599.05 (second best $3,516,845.54); reference scores 100, 85.8, 33.3, 8.4, 0 and −14.4; the four-people-in-half-two plan $3,462,599; the swapped plan $2,919,632.05; the $505,385 gap.
- It found that the numbers depend on reading choices the briefing did not state. The briefing now says: the team's work lands first in a half, then adoption, then the half is valued at its end; each person works only on the half's focus; a half with nobody has no focus; coverage with nobody drops by 15% of its level; everything starts at zero; the tail holds the final state with no change.
- Debrief claims tightened: lesson 3 says "at this model's adoption rate"; lesson 4 is about that plan; lesson 5 says part of the accessibility gain comes from the tail; lesson 6 now says both orders end in the same place and the gap is the third half-year (5.4 teams against 1.0), asserted by the build. Lesson 1 adds the count of plans that lose money (23,634 with the engine's multiplicative decay; the checker's subtractive reading gave 23,171).

## Source checks after merge (Nov 29, about 20:45 ET, once web permission was answered)
- ADA.gov's web rule page: compliance April 26, 2027 (50,000 or more people) and April 26, 2028 (smaller governments and special districts), set by an interim final rule published April 20, 2026. Read; unchanged.
- NN/g ResearchOps 101: ten times the research for nine times the cost, and a goal of eight times or lower. Read; unchanged.
- NN/g success rate article: it does say the levels form an ordinal scale and must not be averaged, and suggests word labels. The claim is Read again, and DMS1-03 and the card say so.
- The European Commission's EAA page still shows no application date. axg1-2 adds a Relayed line from law firm briefings (June 28, 2025 across the EU; transition to June 28, 2030 for some services) and Ireland's regulator's microenterprise guidelines (services by microenterprises are out of scope), both seen through search snippets.

Bare colliding acronyms: none. "Not X but Y", "X rather than Y", "instead of": none.

After the fixes: deck checks clean (key strictly longest: dsy1 0, rso1 0, dms1 2, axg1 0, dlh1 0, dcs1 0); build cross-check 89,471 values JS = Python; Playwright 1,223 of 1,223 (Measured).
