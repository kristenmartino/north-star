# Blind check, Phase 2 (decks psv1, ppi1, prm1, pog1, pmb1, pcs1), Nov 29, 2026

Checkers: two Claude Sonnet agents. Each opened only its packet (`.scratch/blind2/a.md`: psv1, ppi1, prm1; `b.md`: pog1, pmb1, pcs1), built from the bank in `build/index.html`, never the key or source files. Checker A also opened the ProductPlan and Insight Partners pages.

## Answers
- Packet A: 34 of 34 answers equal the key. Packet B: 32 of 32 (Measured: `diff` of each checker's answers against the key is empty).

## Flags fixed
- PPI1-06 rested on flat incremental budgets, which ppi1-2 did not mention: ppi1-2 now says a last-year-plus-uplift budget is the low-reallocation pattern Atsmon describes (Inferred); option C reworded so it no longer echoes the granularity advice.
- PRM1-03: the stem now says the same item sits in different quarters.
- PRM1-06 and prm1-2: "review it with the CEO" was stronger than the sources. Now: align the deck with the CEO and leaders before the board sees it, with what each source says (Read, both pages).
- ppi1-4: the NSN-1 paragraph describes the sim, now tagged Read (the sim's data and engine).
- psv1-2: dropped "so he revisits them together" (no support).
- psv1-5: Rumelt's third hallmark now reads "blue-sky objectives that restate the challenge and are as hard to meet as the problem itself" (McKinsey page re-opened Nov 29: Read).
- psv1-3: Martin's page re-opened Nov 29: Google and Microsoft exited "with multi-billion-dollar write-offs"; "no inherently good (or bad)" where to play. Both now stated as the page has them.
- psv1-4: SVPG re-opened Nov 29: "in the majority of companies I meet, I have stopped recommending the practice" (overview); "two key results for each objective" (empowerment). The lesson now follows that wording.
- prm1-1: Aha!'s advice "may also serve as" a product pitch (motive not shown).
- Negation near-misses removed in ppi1-1, PPI1-03's why-not and PPI1C-02; psv1-3 rewritten to Martin's positive statement.
- PMB1-06 used the CRV 120% net / 75% gross example taught only in pmb1-4: pmb1-2 now carries it.
- pmb1-2 and PMB1-04: activation now defined as the milestone only; the ratio stays on Dry Run's card (Decision 22).
- PCS1-08: key now "Reconcile product's figures to finance's before presenting", matching the lesson.
- PCS1-10: stem now asks which metric Mehta names that ties features to retention; why updated.
- pcs1-1: Wikipedia URL corrected to /wiki/Chief_product_officer (re-opened Nov 29; it says the role is to the product what the CTO is to technology and names no reporting line). The lesson now uses that wording and calls Wikipedia a tertiary source.
- pog1-5: "places it under the product leader" split out as Inferred; "two sources agree" now "two sources are consistent with placement near the product leader", with the survey's "almost half".
- pog1-3: overlap now "at the small end" (no Pave middle figure in the lesson); Norton "gives no data for it".

## Not changed
- POG1-02 rests on Inferred scope dimensions; it works as a reasoning item and does not attribute them to Eriksson.
- ppi1-1 stays Read: the HBR article was opened this session (70/20/10 split; about 70% of returns from transformational work).
- Atsmon, INSEAD and Cooper figures were read when drafted; the checker could not verify them from the packet alone.
- Source titles and URL slugs that contain abbreviations (CPTO, "cpos") are verbatim source text.

Bare colliding acronyms in lesson, question and card text: none. "Not X but Y", "X rather than Y", "instead of": none.

After the fixes: deck checks clean (key strictly longest: psv1 0, ppi1 0, prm1 0, pog1 0, pmb1 2, pcs1 1); build cross-check 32,348 values JS = Python; Playwright 744 of 744 (Measured).
