# A product portfolio review for the board

Lattice Health (fictional) sells care coordination, billing and patient software to hospitals and clinic groups. You are the Chief Product Officer. The CEO has asked you for the product portfolio section of next month's board deck: where this year's product money went, what it returned, and how you would spend next year's budget. Product operations has sent you a draft slide. Figures, products and people are invented.

## Packet

### Product lines

ARR is annual recurring revenue at the end of this year and the end of last year. Direct spend is this year's spend by the teams that work only on that line.

| Product line | Horizon | ARR now | ARR a year ago | Direct spend |
|---|---|---|---|---|
| Care Coordination | Core | {{ns2.careArr|$m}} | {{ns2.carePrev|$m}} | {{ns2.careDir|$m}} |
| Billing and Claims | Core | {{ns2.billArr|$m}} | {{ns2.billPrev|$m}} | {{ns2.billDir|$m}} |
| Patient Engagement | Horizon two | {{ns2.engArr|$m}} | {{ns2.engPrev|$m}} | {{ns2.engDir|$m}} |
| Remote Monitoring | Horizon two | {{ns2.remArr|$m}} | {{ns2.remPrev|$m}} | {{ns2.remDir|$m}} |
| AI Prior Authorization | Horizon three | none yet | none | {{ns2.aiDir|$m}} |

### The platform team

A shared platform team, {{ns2.platform|$m}} this year, builds the data, identity and integration services every line uses. Finance allocates its cost to the lines as follows.

| Product line | Platform share | Fully loaded spend |
|---|---|---|
| Care Coordination | {{ns2.carePlat|$m}} | {{ns2.careLd|$m}} |
| Billing and Claims | {{ns2.billPlat|$m}} | {{ns2.billLd|$m}} |
| Patient Engagement | {{ns2.engPlat|$m}} | {{ns2.engLd|$m}} |
| Remote Monitoring | {{ns2.remPlat|$m}} | {{ns2.remLd|$m}} |
| AI Prior Authorization | {{ns2.aiPlat|$m}} | {{ns2.aiLd|$m}} |

### AI Prior Authorization

The board approved this bet at the start of the year with a written kill criterion: at least {{ns2.aiCrit}} pilot sites converted to paid contracts by the end of the third quarter, or the bet comes back for a stop decision. Pilot sites signed, as a running total: {{ns2.aiP1}} at the end of the first quarter, {{ns2.aiP2}} at the end of the second, {{ns2.aiP3}} at the end of the third. Paid contracts at the end of the third quarter: {{ns2.aiPaid}}. The team says the pilots love the product and asks for the same budget next year. {{ns2.aiSunk|$m}} of its fully loaded spend has gone out so far this year.

### Next year

- The CFO has set next year's product budget at {{ns2.nextBudget|$m}}, up {{ns2.nextAdd|$m}}. It includes the platform team, which stays at {{ns2.platform|$m}} and is allocated to the lines in the same shares as this year.
- The CEO has told the board that Lattice Health will have a second large revenue line within three years, and wants at least {{ns2.target|%0}} of product spend outside the core.
- The CFO's counting rule for that test: spend counts by the horizon of the line it funds, fully loaded with the line's platform share, as a share of the whole budget. The platform team is not a horizon of its own. Money held in a reserve for new bets is not yet committed to any line, so report the share both with and without it.

### Draft board slide from product operations

> Product investment this year: {{ns2.draftTotal|$m}}. Core {{ns2.draftCore|%1}}, horizon two {{ns2.draftH2|%1}}, horizon three {{ns2.draftH3|%1}}.
>
> AI Prior Authorization: green. {{ns2.aiPilots}} pilot sites signed, up every quarter.
>
> Method: fully loaded spend for each product line, plus the platform team, which serves the core.

### Task

Hand back four stages.

1. Build the portfolio view: total product spend, the mix by horizon, and the ARR each line added this year against what it cost.
2. Say what is wrong with the draft slide.
3. Allocate next year's budget across the lines, with your decision on AI Prior Authorization and anything you hold back.
4. Write the note of three sentences or fewer to the CEO before the board deck goes out.

Planted: the platform team counted twice in the slide's total, and a horizon-three bet marked green on a running total of signed pilots while it has missed its kill criterion.

## Key

### Spend and mix

- Total spend: direct spend {{ns2.careDir|$m}} + {{ns2.billDir|$m}} + {{ns2.engDir|$m}} + {{ns2.remDir|$m}} + {{ns2.aiDir|$m}}, plus the platform team {{ns2.platform|$m}}, is {{ns2.total|$m}}. The fully loaded column adds to the same {{ns2.total|$m}}, since it already holds the platform team's {{ns2.platSum|$m}}.
- Core: {{ns2.careLd|$m}} + {{ns2.billLd|$m}} = {{ns2.coreLd|$m}}, {{ns2.coreShare|%1}} of {{ns2.total|$m}}.
- Horizon two: {{ns2.engLd|$m}} + {{ns2.remLd|$m}} = {{ns2.h2Ld|$m}}, {{ns2.h2Share|%1}}.
- Horizon three: {{ns2.aiLd|$m}}, {{ns2.h3Share|%1}}.
- Outside the core: {{ns2.nonCoreLd|$m}}, {{ns2.nonCore|%1}}. Product spend is {{ns2.rdArr|%1}} of total ARR of {{ns2.arrTotal|$m}}.

### Return so far

| Product line | ARR added | Growth | Fully loaded spend | ARR added per dollar of spend |
|---|---|---|---|---|
| Care Coordination | {{ns2.careAdd|$m}} | {{ns2.careGr|%1}} | {{ns2.careLd|$m}} | {{ns2.carePer|2}} |
| Billing and Claims | {{ns2.billAdd|$m}} | {{ns2.billGr|%1}} | {{ns2.billLd|$m}} | {{ns2.billPer|2}} |
| Patient Engagement | {{ns2.engAdd|$m}} | {{ns2.engGr|%1}} | {{ns2.engLd|$m}} | {{ns2.engPer|2}} |
| Remote Monitoring | {{ns2.remAdd|$m}} | {{ns2.remGr|%1}} | {{ns2.remLd|$m}} | {{ns2.remPer|2}} |

- ARR added is net: new and expansion ARR in the line minus churn and contraction.
- ARR added across the lines: {{ns2.careAdd|$m}} + {{ns2.billAdd|$m}} + {{ns2.engAdd|$m}} + {{ns2.remAdd|$m}} = {{ns2.addTotal|$m}}.
- Patient Engagement returns close to Care Coordination per dollar and grows far faster. Remote Monitoring returns least per dollar; it is young, so one year of ARR is a weak test, and it needs its own measures. Billing and Claims returns least of the core lines.
- ARR added in one year understates a line whose customers renew for years. It is a fair first comparison across lines in the same company, and the board deck should say that is all it is.

### Double count

- The slide adds the fully loaded column, {{ns2.total|$m}}, and the platform team, {{ns2.platform|$m}}, for {{ns2.draftTotal|$m}}. The fully loaded column already holds the platform cost, so {{ns2.platform|$m}} is counted twice.
- Because the slide puts the extra {{ns2.platform|$m}} in the core, core shows as {{ns2.draftCoreLd|$m}} ÷ {{ns2.draftTotal|$m}} = {{ns2.draftCore|%1}} against the real {{ns2.coreShare|%1}}. Spend outside the core shows as {{ns2.draftNonCore|%1}} against the real {{ns2.nonCore|%1}}. The error makes the portfolio look further from the CEO's {{ns2.target|%0}} than it is.

### The horizon-three bet

- The criterion was {{ns2.aiCrit}} paid sites by the end of the third quarter. There is {{ns2.aiPaid}}, {{ns2.aiShort}} short. By the rule the board approved, the bet comes back for a stop decision.
- Signed pilots, {{ns2.aiP1}}, {{ns2.aiP2}}, {{ns2.aiP3}}, is a running total: it can only rise, so "up every quarter" says nothing. The measure the board set was conversion, and {{ns2.aiPaid}} of {{ns2.aiPilots}} pilots, {{ns2.aiConv|%1}}, has converted.
- The {{ns2.aiSunk|$m}} spent so far is gone whichever way the decision goes. The question is what next year's money buys.

## Model answer

### Stage 1

- Total product spend {{ns2.total|$m}}: direct spend plus the platform team once.
- Mix: core {{ns2.coreShare|%1}}, horizon two {{ns2.h2Share|%1}}, horizon three {{ns2.h3Share|%1}}; {{ns2.nonCore|%1}} outside the core against the CEO's {{ns2.target|%0}}.
- ARR added {{ns2.addTotal|$m}}. Care Coordination {{ns2.careAdd|$m}} on {{ns2.careLd|$m}}; Patient Engagement {{ns2.engAdd|$m}} on {{ns2.engLd|$m}}, growing {{ns2.engGr|%0}}; Billing and Claims {{ns2.billAdd|$m}} on {{ns2.billLd|$m}}; Remote Monitoring {{ns2.remAdd|$m}} on {{ns2.remLd|$m}}.

### Stage 2

- The slide's {{ns2.draftTotal|$m}} counts the platform team twice. Correct it to {{ns2.total|$m}}, with core at {{ns2.coreShare|%1}} and {{ns2.nonCore|%1}} outside the core, and ask product operations to build the slide from one column.
- AI Prior Authorization is not green. It has {{ns2.aiPaid}} paid site against the {{ns2.aiCrit}} the board set as its kill criterion, and the {{ns2.aiPilots}} signed pilots is a running total. Show conversion, {{ns2.aiConv|%1}}, and bring the bet to the board as a gate decision.

### Allocation

| Line | This year | Next year | Change |
|---|---|---|---|
| Core (Care Coordination, Billing and Claims) | {{ns2.coreLd|$m}} | {{ns2.coreNext|$m}} | held flat |
| Patient Engagement | {{ns2.engLd|$m}} | {{ns2.engNext|$m}} | up {{ns2.engUp|$m}} |
| Remote Monitoring | {{ns2.remLd|$m}} | {{ns2.remNext|$m}} | held flat |
| AI Prior Authorization | {{ns2.aiLd|$m}} | {{ns2.aiNext|$m}} | down {{ns2.aiCut|$m}} |
| Reserve for new bets | none | {{ns2.reserve|$m}} | new |
| Total | {{ns2.total|$m}} | {{ns2.nextBudget|$m}} | up {{ns2.nextAdd|$m}} |

- Line figures are fully loaded, with the platform team allocated as this year, so the table adds to the whole {{ns2.nextBudget|$m}} and the platform team appears in no row of its own.
- Core {{ns2.coreNextShare|%1}}, horizon two {{ns2.h2NextShare|%1}}, horizon three and reserve {{ns2.h3NextShare|%1}}.
- Counting the reserve as outside the core: {{ns2.nonCoreNext|$m}}, {{ns2.nonCoreNextShare|%1}}, above the {{ns2.target|%0}} target. Committed spend only, leaving out the reserve: {{ns2.committedNonCore|$m}}, {{ns2.committedNonCoreShare|%1}}, below it until the reserve is released to a bet outside the core. The board deck shows both. With the reserve counted outside the core, core can take at most {{ns2.coreMax|$m}} and still meet the target; on committed spend, core and the reserve together can take at most that much.
- Other allocations pass if they add to {{ns2.nextBudget|$m}}, meet the target or explain the miss, and give the reasons below.

### Stage 3

- Hold the core flat at {{ns2.coreNext|$m}}. Ask the Billing and Claims lead for a plan to lift its return before next year's review.
- Patient Engagement to {{ns2.engNext|$m}} on its {{ns2.engGr|%0}} growth. The extra {{ns2.engUp|$m}} stays if ARR growth holds above a level agreed now for the half-year review; if growth falls below it, the extra money goes to the reserve.
- Remote Monitoring flat at {{ns2.remNext|$m}}, judged next year on its own measures: active monitored patients and renewals.
- Reserve of {{ns2.reserve|$m}}, released to a bet only when it shows results against criteria written before the money goes out.

### Gate decision

- AI Prior Authorization missed its kill criterion. Recycle it at {{ns2.aiNext|$m}}, which covers the first {{ns2.aiNewQ}} quarters only (about {{ns2.aiQ|$}} a quarter, a smaller team than this year's), with a new criterion: {{ns2.aiNewCrit}} paid sites by the end of the second quarter. If it passes, its second half is funded from the reserve under a new criterion. If it misses, it stops, and the second half of the year has no money set aside for it to return.
- The bar of {{ns2.aiNewCrit}} paid sites is a judgment call: with {{ns2.aiPaid}} paid today, it asks the team to double paid sites in {{ns2.aiNewQ}} quarters. The level should be agreed with the team when the money is approved. Stopping it now is also a sound answer if the solver says why.
- The {{ns2.aiSunk|$m}} spent this year does not enter the decision. The team's report that pilots love the product is a reason to ask why so few have paid, and the recycled budget should go on finding that out.

### Stage 4

- "Product spent {{ns2.total|$m}} this year with {{ns2.nonCore|%1}} outside the core; the draft slide showed {{ns2.draftTotal|$m}} because it counted the platform team twice, and it showed AI Prior Authorization as green although it has {{ns2.aiPaid}} paid site against the {{ns2.aiCrit}} the board required. For next year's {{ns2.nextBudget|$m}} I propose holding the core flat, adding {{ns2.engUp|$m}} to Patient Engagement, recycling AI Prior Authorization at {{ns2.aiNext|$m}} for two quarters against a new criterion and holding a {{ns2.reserve|$m}} reserve, which puts {{ns2.nonCoreNextShare|%1}} outside the core with the reserve and {{ns2.committedNonCoreShare|%1}} on committed spend. I would like ten minutes with you before the deck goes out to agree the AI Prior Authorization message."

## Grading notes

- A strong hand-back builds the total from direct spend and the platform team before it reads the slide, so the double count shows up as a difference.
- It reads the horizon-three bet against the criterion the board approved, and it names the running total as the reason the slide looks good.
- Its allocation adds up, meets the CEO's target or explains the miss with the reserve's treatment stated, and leaves money already spent out of the decision.
- The CEO note corrects both errors, gives the proposal in numbers, and fits in three sentences.
