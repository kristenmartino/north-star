# North Star

Product, design and digital leadership study app: the Chief Product Officer, Chief Design Officer and Chief Digital Officer chairs. Plan of record: `claude/product-design-app-plan.md` in the claude.ai Project "Interview, Cert Exam, and Career Prep Apps". Status and handoffs: `claude/north-star-status.md`. Shared rules: `claude/study-apps-index.md`. Shared module owners: `claude/c-suite-series-plan.md`.

## Rules
- Engines come from study-kit, pinned in `vendor/study-kit/VERSION` (v0.2.3, 0fd3156). Never edit `vendor/study-kit/` by hand: engine fixes go to study-kit, get a new tag, and are copied in. Kit changes this app needs are listed in the status doc for Kristen's approval.
- Routes use the dash form only (`#lane-chief-product-officer`, `#stage-ns-1-1`, `#run-nsn-1`).
- Never rename or drop a published id. `build.js` refuses to build if an id in `published-ids.json` is missing. After a publish, run `node build.js --record`. Section ids are claimed only when a phase's outline is approved; until then a lane lists its topics as Planned, with no ids.
- Lane names and all text use full titles. No bare colliding acronyms (CDO, CRO, CPO, CCO): all three chairs here collide (Chief Product Officer with People and Procurement; Chief Design and Chief Digital Officer with each other and with Data), so write the full title every time. The build checks lane names, blurbs and planned topics.
- Role-plays: rules `guarded`, `noCoaching`, `noUnpromptedOffer` and scoring `outcomeAgreesWithScore`, `verifiedQuotes` are on. Learner label 'product leader' (approved Nov 29).
- Id prefixes (approved Nov 29): Craft packets NS-n, runs NSN-n, role-plays NSL-n. Run Rate's RT-, RTN-, RTL-, RTD-, RTM- and the other apps' prefixes are in `TAKEN` in `build.js`.
- Level tags Director / VP / C-level on every item in a leveled lane; the filter is the saved preference `levels`.
- Saving: study-kit's `save.createStore`; confirmations use the in-page dialog (`host.confirm`), never `window.confirm`.
- New content: helper drafts; sources opened before writing, every claim tagged Read, Relayed or Inferred; blind check by a second model (record and fixes in `docs/`); all arithmetic in `math/`, JS checked against an independently written Python twin, text gets numbers only through placeholders; Draft label until Kristen reviews. No vendor diagrams copied.
- Answer keys: the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a deck, and each letter is keyed 20–30% of the time.
- Boundaries (link, never copy; check each address exists in the other repo): PM interview craft, product-sense cases and all metric formulas live in Dry Run (Decision 22); PSPO, SAFe and the PO and PM craft packets live in Inspect & Adapt; strategy, discovery, go-to-market and pricing decks live in Going Concern; the go-to-market motion choice lives in Run Rate (gm1); the CIO and CTO chairs, technology economics and board communication live in Blast Radius.
- One branch per phase; open the pull request with `gh api` (`gh pr create` is refused); never push to main or force-push; publish from the branch; merge only on Kristen's word.

## Content (Phase 1, Draft): the taster
- Outline: `claude/north-star-phase1-proposal.md` (approved Nov 29).
- Decks: `content/pom1.js` the product operating model (Chief Product Officer lane, section `chief-product-officer-operating-model`); `content/dio1.js` design in the org (Chief Design Officer lane, `chief-design-officer-design-in-the-org`). Each deck carries its own `sources`; `DECKCHECK=<id> node build.js` checks drafts.
- The portfolio allocation sim NSN-1 (`#run-nsn-1`, section `chief-product-officer-portfolio-sim`): fictional Lattice Health, six bets, four quarters, $950,000 a quarter. Data `data/portfolio.json`, engine `math/portfolio.js` (per bet), twin `math/portfolio.py` (quarter by quarter, exact fractions); `math/check.js` compares all 15,625 plans on every build. Score 100 × (value − value of funding nothing) ÷ (best − that). Saved in `pf`.
- Blind check record: `docs/blind-check-phase1.md`.

## Content (Phase 2, Draft): the Chief Product Officer lane complete
- Outline: `claude/north-star-phase2-proposal.md` (approved Nov 29).
- Decks: `content/psv1.js` product vision and strategy; `ppi1.js` portfolio and investment allocation; `prm1.js` roadmaps for executives and the board; `pog1.js` product org design and leveling; `pmb1.js` product metrics for the business; `pcs1.js` the Chief Product Officer in the C-suite. Sections `chief-product-officer-strategy`, `-portfolio`, `-roadmaps`, `-org`, `-metrics`, `-c-suite`.
- pmb1 teaches choosing and reading the measures; every formula stays in Dry Run (Decision 22), linked through `content/outside.js`.
- Blind check record: `docs/blind-check-phase2.md`.

## Content (Phase 3, Draft): the Chief Design Officer lane complete
- Outline: `claude/north-star-phase3-proposal.md` (approved Nov 29).
- Decks: `content/dsy1.js` design operations and the design system as a program; `rso1.js` research operations; `dms1.js` measuring design (formulas and HEART stay in Dry Run); `axg1.js` accessibility as a governance program (WCAG 2.2, the ADA, Section 508, the European Accessibility Act; not legal advice); `dlh1.js` design leadership, critique and leveling; `dcs1.js` the Chief Design Officer and the C-suite. Sections `chief-design-officer-design-ops`, `-research-ops`, `-measuring-design`, `-accessibility`, `-leadership`, `-c-suite`.
- The design system sim NSN-2 (`#run-nsn-2`, section `chief-design-officer-design-system-sim`): Lattice Health, eight product teams, four half-years; each half the team size (0 to 4) and a focus (build, adoption support, accessibility). Data `data/designsystem.json`, engine `math/designsystem.js` (team count), twin `math/designsystem.py` (each team's chance, exact fractions); `math/check.js` compares all 28,561 plans on every build. Score 100 × value ÷ best value (doing nothing is 0). Saved in `ds`.
- Blind check record: `docs/blind-check-phase3.md`.

## Content (Phase 4a, Draft): the Chief Digital Officer lane
- Outline: `claude/north-star-phase4-proposal.md` (approved Nov 29: 4a decks and sim, then 4b; Craft packets and role-plays each in its own chair's lane).
- Decks: `content/cdc1.js` the Chief Digital Officer chair; `dtp1.js` digital transformation programs; `dce1.js` digital channels and e-commerce; `pes1.js` platforms and ecosystems; `dom1.js` the digital operating model; `dmt1.js` measuring transformation. Sections `chief-digital-officer-chair`, `-transformation`, `-channels`, `-platforms`, `-operating-model`, `-measuring`.
- The transformation sim NSN-3 (`#run-nsn-3`, section `chief-digital-officer-transformation-sim`): Lattice Health, six initiatives, start quarters 1 to 6 or never, change capacity 3 (training adds 2), four tail quarters. Data `data/transformation.json`, engine `math/transformation.js` (initiative by initiative), twin `math/transformation.py` (quarter by quarter); `math/check.js` compares all 117,649 plans (1,267 allowed) on every build. Score 100 × value ÷ best value. Saved in `dt`.
- Blind check record: `docs/blind-check-phase4a.md`.

## Content (Phase 4b, Draft): Craft packets and role-plays
- Same approved outline (`claude/north-star-phase4-proposal.md`); each packet and role-play sits in its own chair's lane, in sections `<lane>-cases` and `<lane>-role-plays`.
- Craft packets (`content/craft/ns-N.js`, `craft-src/ns-N-*.md`): NS-1 first 90 days as Chief Product Officer; NS-2 a portfolio review for the board (Chief Product Officer); NS-3 the business case for a design system (Chief Design Officer); NS-4 a transformation roadmap around a legacy channel (Chief Digital Officer). Routes `#packet-ns-1`.
- Role-plays (`content/roleplay/nsl-N.js`): NSL-1 the CEO wants a feature for one customer; NSL-2 the Chief Technology Officer pushes back on the roadmap (both Chief Product Officer); NSL-3 a sales leader wants a custom build (Chief Design Officer); NSL-4 a business-unit head resists a shared platform (Chief Digital Officer). Routes `#rp-nsl-1`.
- Numbers: per-item files `math/num/<group>.js` with Python twins `math/num/<group>.py` (groups ns1..ns4, nl1..nl4), merged by `math/numbers.js` and `math/numbers.py`.
- Validated by study-kit's `loadCraft` and `validateSims`. Lattice Health throughout.
- Blind check record: `docs/blind-check-phase4b.md`.

## Build and test
```sh
node build.js        # build/index.html
node test.js         # Playwright: 360/390/414 px in light and dark, lane picker, routes, level filter, confirm dialog, idle-write check
```
