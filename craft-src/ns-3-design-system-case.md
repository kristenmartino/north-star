# The business case for a design system

Lattice Health (fictional) sells clinical and patient software to hospital systems. Its {{ns3.teams}} product teams each build their own screens, and the CFO has asked the Chief Design Officer for a business case before funding a design system next year. A design manager has drafted one. Figures, companies and people are invented.

## Packet

### The product teams today

| Measure | Per team, per year |
|---|---|
| Hours on UI design and front-end build | {{ns3.uiHours}} |
| UI consistency defects logged | {{ns3.cdef}} |
| Cost to fix one consistency defect | {{ns3.ccost|$}} |
| Accessibility defects found in hospital buyers' reviews | {{ns3.adef}} |
| Cost to fix one accessibility defect | {{ns3.acost|$}} |

Blended cost of a design or engineering hour: {{ns3.rate|$}}. The {{ns3.uiHours}} hours include designers and front-end engineers.

### What the pilot showed

One team used a starter component library for a quarter. On screens the library covered, it spent {{ns3.reuse|%0}} fewer UI hours, and consistency and accessibility defects on those screens fell to nearly zero. The design manager assumes the same on every covered screen and counts those defects as zero, which is an assumption.

### The plan

| Year | Share of screens the system covers | Teams on the system all year | Teams that join at the start of the year |
|---|---|---|---|
| 1 | {{ns3.cov1|%0}} | {{ns3.ad1}} | {{ns3.new1}} |
| 2 | {{ns3.cov2|%0}} | {{ns3.ad2}} | {{ns3.new2}} |
| 3 | {{ns3.cov3|%0}} | {{ns3.ad3}} | {{ns3.new3}} |

### Costs

| Item | Amount |
|---|---|
| Design system team: {{ns3.teamN}} people at {{ns3.salary|$}} loaded, each year | {{ns3.teamCost|$}} |
| Tools and hosting, each year | {{ns3.tools|$}} |
| Setup in year 1: audit and first components | {{ns3.setup|$}} |
| Migration: {{ns3.migHours}} hours once for each team that joins | {{ns3.migCost|$}} a team |

### Draft business case from the design manager

> Benefits over three years: {{ns3.dBen|$}}. Costs: {{ns3.cTot|$}}. Net: {{ns3.dNet|$}}, {{ns3.dRatio|x1}} return on cost.
>
> Method: every team gets the pilot's savings on covered screens from year 1 ({{ns3.dAdopt|$}}), plus engineering capacity freed for roadmap work, valued at the hours saved ({{ns3.dCap|$}}).
>
> Industry evidence: McKinsey found design-led companies grow revenue {{ns3.mck}}% faster.

### Task

Hand back four stages.

1. Size the benefit by year, using the plan's coverage and the teams on the system each year, then the costs, the net and when the cumulative net turns positive.
2. Say what is wrong with the draft business case.
3. Propose how to fund, staff and govern the system, including what happens if adoption stalls after year 1 and the review that releases year 2 money.
4. Write the note of three sentences or fewer to the CFO.

Planted: the draft puts all {{ns3.teams}} teams on the system from year 1, and it counts the hours saved twice, once as savings and again as engineering capacity freed.

## Key

### Benefit by year

- One adopted team in year 1: {{ns3.uiHours}} × {{ns3.reuse|%0}} × {{ns3.cov1|%0}} = {{ns3.hrs1}} hours, worth {{ns3.hv1|$}}; consistency {{ns3.cdef}} × {{ns3.cov1|%0}} = {{ns3.cn1}} defects × {{ns3.ccost|$}} = {{ns3.cv1|$}}; accessibility {{ns3.adef}} × {{ns3.cov1|%0}} = {{ns3.an1}} defects × {{ns3.acost|$}} = {{ns3.av1|$}}. Total {{ns3.pt1|$}}.
- Year 2 at {{ns3.cov2|%0}}: {{ns3.hrs2}} hours ({{ns3.hv2|$}}), {{ns3.cn2}} consistency defects ({{ns3.cv2|$}}), {{ns3.an2|1}} accessibility defects ({{ns3.av2|$}}). Total {{ns3.pt2|$}}.
- Year 3 at {{ns3.cov3|%0}}: {{ns3.hrs3}} hours ({{ns3.hv3|$}}), {{ns3.cn3}} consistency defects ({{ns3.cv3|$}}), {{ns3.an3|1}} accessibility defects ({{ns3.av3|$}}). Total {{ns3.pt3|$}}.
- Benefits: {{ns3.ad1}} × {{ns3.pt1|$}} = {{ns3.b1|$}}; {{ns3.ad2}} × {{ns3.pt2|$}} = {{ns3.b2|$}}; {{ns3.ad3}} × {{ns3.pt3|$}} = {{ns3.b3|$}}. Three years: {{ns3.bTot|$}}.
- Costs: year 1 {{ns3.teamCost|$}} + {{ns3.tools|$}} + {{ns3.setup|$}} + {{ns3.new1}} migrations {{ns3.mig1|$}} = {{ns3.c1|$}}; year 2 {{ns3.teamCost|$}} + {{ns3.tools|$}} + {{ns3.new2}} migrations {{ns3.mig2|$}} = {{ns3.c2|$}}; year 3 {{ns3.teamCost|$}} + {{ns3.tools|$}} + {{ns3.new3}} migrations {{ns3.mig3|$}} = {{ns3.c3|$}}. Three years: {{ns3.cTot|$}}.
- Net by year: a loss of {{ns3.loss1|$}}, then {{ns3.n2|$}} and {{ns3.n3|$}}. Cumulative: {{ns3.cum2|$}} at the end of year 2 and {{ns3.net|$}} at the end of year 3.
- These are estimates in the sense dms1-3 teaches: they rest on one pilot's {{ns3.reuse|%0}} reuse figure, and on counting covered-screen defects as zero when the pilot saw nearly zero. Report them with those sources.

### The draft

- All teams from year 1: {{ns3.teams}} × ({{ns3.pt1|$}} + {{ns3.pt2|$}} + {{ns3.pt3|$}}) = {{ns3.teams}} × {{ns3.ptSum|$}} = {{ns3.dAdopt|$}}, against {{ns3.bTot|$}} on the plan's adoption. Overstated by {{ns3.overAdopt|$}}.
- The capacity line is the same hours again: {{ns3.teams}} × ({{ns3.hv1|$}} + {{ns3.hv2|$}} + {{ns3.hv3|$}}) = {{ns3.dCap|$}}. Hours saved can be spent on roadmap work or taken as savings, once. Remove it.
- Corrected benefits are {{ns3.bTot|$}}; the draft overstates them by {{ns3.overTotal|$}} in total. Net {{ns3.net|$}}; benefits are {{ns3.ratio|x1}} the cost, against the draft's {{ns3.dRatio|x1}}.
- The McKinsey line is a correlation reported by a firm that sells design services (dio1-5). Ask for the study and check what it measured before quoting it, or drop it; the case should rest on Lattice's own pilot. (dio1-5 notes the study reports percentage points of growth for its top quartile, a narrower claim than the draft's wording.)

### Adoption stalls

- If adoption stays at {{ns3.ad1}} teams and coverage still rises to {{ns3.cov2|%0}} and {{ns3.cov3|%0}} as planned: benefits {{ns3.ad1}} × {{ns3.ptSum|$}} = {{ns3.sBen|$}}. Costs {{ns3.team3|$}} + {{ns3.tools3|$}} + {{ns3.setup|$}} + {{ns3.ad1}} migrations at {{ns3.migCost|$}} = {{ns3.sCost|$}}. A loss of {{ns3.sLoss|$}}.
- If coverage also stays at {{ns3.cov1|%0}}: benefits {{ns3.ad1}} × {{ns3.pt1|$}} × 3 years = {{ns3.sBen50|$}} against the same {{ns3.sCost|$}}. A loss of {{ns3.sLoss50|$}}. Either reading is fair if the solver names the coverage assumption.
- Break-even at {{ns3.cov1|%0}} coverage: the yearly team and tools cost of {{ns3.yrCost|$}} needs {{ns3.yrCost|$}} ÷ {{ns3.pt1|$}} = {{ns3.be50}} teams on the system. The plan's year 1 position, {{ns3.ad1}} teams at {{ns3.cov1|%0}}, is the stall case, so a gate set there would pass a stalled program.
- The year 2 gate therefore asks for more than the year 1 position: {{ns3.ad1}} teams on the system and {{ns3.cov1|%0}} coverage, plus signed commitments with migration dates from the next {{ns3.gateNext}} teams (the year 2 plan of {{ns3.ad2}}). A floor of {{ns3.be50}} teams on the system by month 12 is an acceptable alternative.

## Model answer

### Stage 1

- One adopted team is worth {{ns3.pt1|$}}, {{ns3.pt2|$}} and {{ns3.pt3|$}} in years 1 to 3 as coverage rises.
- With {{ns3.ad1}}, {{ns3.ad2}} and {{ns3.ad3}} teams on the system, benefits are {{ns3.bTot|$}} over three years against costs of {{ns3.cTot|$}}: net {{ns3.net|$}}.
- Year 1 loses {{ns3.loss1|$}}; the cumulative net turns positive in year 2 and reaches {{ns3.net|$}} by year 3.
- These are estimates from one pilot, and the case says so.

### Stage 2

- The draft assumes all {{ns3.teams}} teams adopt in year 1, which adds {{ns3.overAdopt|$}} the plan does not support.
- It counts the hours saved twice: the {{ns3.dCap|$}} capacity line is the same hours as the savings line.
- The draft net of {{ns3.dNet|$}} corrects to {{ns3.net|$}}, and benefits are {{ns3.ratio|x1}} the cost.
- Remove the McKinsey line, or ask for the study and quote it as McKinsey states it: it is a correlation from a firm that sells design work. Our own pilot is the stronger evidence.

### Stage 3

- Fund the system as a product: a yearly budget line, a named design system product owner, and a roadmap reviewed with the Chief Product Officer and the CTO each quarter.
- Staff a central team of {{ns3.teamN}} that owns architecture, tooling, documentation and core components. Product teams contribute patterns through a one-off or reusable triage, with champions in each team.
- Fund adoption: migration time for each joining team, office hours and documentation, since a stall at {{ns3.ad1}} teams turns the case into a loss of {{ns3.sLoss|$}} if coverage keeps rising, or {{ns3.sLoss50|$}} if it stays at {{ns3.cov1|%0}}.
- Gate year 2: break-even at {{ns3.cov1|%0}} coverage is {{ns3.be50}} teams, so the plan's year 1 position alone would pass a stalled program. Release year 2 money when {{ns3.ad1}} teams are on the system at {{ns3.cov1|%0}} coverage and the next {{ns3.gateNext}} teams have signed commitments with migration dates. Track adoption in the design tool's library analytics (teams using components, inserts and detachments), with UI hours per release as the business measure.
- Build WCAG 2.2 AA conformance into the components and test it in the release process, so hospital buyers' accessibility reviews find fewer defects on covered screens.

### Stage 4

- "Corrected for adoption and a double count in the draft, the design system returns a net {{ns3.net|$}} over three years on {{ns3.cTot|$}} of cost, with a loss of {{ns3.loss1|$}} in year 1 and payback in year 2. The case depends on adoption: if only {{ns3.ad1}} teams join, it loses {{ns3.sLoss|$}} or more, so year 2 money is released at month 12 only if the next {{ns3.gateNext}} teams have committed migration dates. I am asking for year 1 funding of {{ns3.c1|$}}."

## Grading notes

- A strong hand-back builds benefits from coverage and adoption year by year before it reads the draft.
- It catches both planted errors and corrects the net to {{ns3.net|$}}.
- It treats outside evidence with its limits and leads with the company's own pilot.
- It ties funding to adoption, with a named owner, a central team and a dated review.
- The CFO note gives the corrected figure, the condition and one ask.
