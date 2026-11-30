# Blind check, Phase 4a (decks cdc1, dtp1, dce1, pes1, dom1, dmt1; sim NSN-3), Nov 29, 2026

Checkers: three Claude Sonnet agents, no web access.
- Decks: each opened only its packet (`.scratch/blind4/e.md`: cdc1, dtp1, dce1; `f.md`: pes1, dom1, dmt1), built from the bank in `build/index.html`.
- Sim: opened `.scratch/blind4/sim.md` (briefing and full data), wrote its own Python (`/tmp/dt_check.py`), then opened the debrief.

## Decks
- 32 of 32 and 34 of 34 answers equal the key (Measured: `diff` against the key is empty).
- Fixed:
  - CDC1-09's key now says "a combined role", as cdc1-4 does (it said "the CIO", which cdc1-2 calls a narrowing line). cdc1-2's background shares carry "by 2018". cdc1-4 says Wade's account of why the role fails is his argument.
  - DTP1-05 no longer cites a 70% figure the lesson never teaches; its weak McKinsey distractor is replaced. dtp1-2's "odds more than tripled" now says "in respondents' own ratings". dtp1-3 and its card call the MIT CISR 59% against 30% self-assessed and a correlation. dtp1-4 and its card say Gartner's 29-point figure shows no method or baseline. The governance card drops "the right people", which the lesson never stated. dtp1-1's project sentence is stated positively.
  - dce1: DCE1-01's options and the card use the lesson's own words ("a place to control the brand experience", "an omnichannel engine"). dce1-4's "the two disagree" is now "the two set different bars", tagged Inferred.
  - pes1: PES1-03 and PES1-10 stems ask what the lesson suggests (their keys rest on Inferred lines); PES1-05 asks what the lesson implies from Stripe's practice; pes1-4 names disintermediation in the lesson; pes1-1's contrast and "most companies will not" are restated; pes1-5's negative opener is cut and its DMA sentence now opens with what the Act does.
  - DOM1-09 asks what McKinsey warns can increase confusion (it had "blame"). DMT1-02's stem says the dashboard shows only delivery measures.

## Sim NSN-3
- The checker's own enumeration matched all 18 figures in the debrief (Measured): 117,649 plans, 1,267 allowed; the best plan unique at $4,760,000 after $2,700,000 of cost (second best $4,600,000); scores 94.5, 82.1, 31.5 and 0; quarter 1 load 10 against 3 for everything at once; the tail figures.
- Debrief fixes:
  - Lesson 5 now gives the real reason retirement comes last: the dependency chain (data platform, then app) makes quarter 6 its earliest start, and quarter 6 is the last allowed. The build asserts it.
  - Lesson 6 compares the tail with the gross value delivered ($4,160,000 of $7,460,000) and names the plan that wins with no tail (data platform, app and scheduling only), computed and asserted by the build.
  - Lessons 2 and 3: "live from quarter 4 at the earliest"; "starts it in quarter 1".
  - Briefing: training counts toward the load while it runs; the tail counts what is live by quarter 8.
- Not changed: the margin between the best plan and the next is $160,000; the debrief's comparison table shows every reference plan's score.

Bare colliding acronyms: none. "Not X but Y", "X rather than Y", "instead of": none.

After the fixes: deck checks clean (key strictly longest: cdc1 1, dtp1 0, dce1 0, pes1 0, dom1 0, dmt1 0); build cross-check 209,655 values JS = Python; Playwright 1,718 of 1,718 (Measured).
