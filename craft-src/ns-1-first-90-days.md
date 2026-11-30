# First 90 days as Chief Product Officer

Lattice Health (fictional) sells clinical workflow software to clinics and health systems: scheduling, a care team inbox and a new AI visit notes product. You joined three weeks ago as its first Chief Product Officer, reporting to the CEO. You inherited a roadmap that three executives each call their own, and the company tracks almost nothing about how customers use the product. The CEO wants your plan for next quarter before the board meeting. Figures, companies and people are invented.

## Packet

### Product and engineering capacity

| Measure | Amount |
|---|---|
| Product teams (product manager, designer, engineers) | {{ns1.teams}} |
| Weeks in the quarter | {{ns1.weeks}} |
| Share of each team's time on keep-the-lights-on work (support escalations, security patches, on-call), average of the last four quarters | {{ns1.ktloPct|%0}} |

### The inherited roadmap for next quarter

| Item | Sponsor | Team-weeks estimated | Evidence offered |
|---|---|---|---|
| AI visit notes, general release to all customers | CEO | {{ns1.aWk}} | A pilot at {{ns1.pilotClinics}} clinics. Clinicians liked the demo; nobody has measured use after the first week. The draft board deck shows general release this quarter. |
| Single sign-on and audit log for health systems | VP of Sales | {{ns1.bWk}} | {{ns1.ssoDeals}} open deals worth {{ns1.ssoArr|$}} of ARR list it as a requirement. Brightwater Health signed last quarter at {{ns1.brightArr|$}} of ARR, and its contract requires single sign-on by June 30. |
| Scheduling reliability and refresh | VP of Customer Success | {{ns1.cWk}} | Exit interviews: customers who left last year cited scheduling errors and slow booking screens. |
| Eleven small requests from sales and support | Various | {{ns1.oWk}} | {{ns1.oContract}} team-weeks of these are written into customer contracts with dates this quarter. |

The roadmap's cover note, from the previous head of product, reads:

> Capacity: {{ns1.teams}} teams × {{ns1.weeks}} weeks = {{ns1.draftCap}} team-weeks. Requested: {{ns1.ask}}. We are {{ns1.draftOver}} team-weeks over, which we can close by trimming the small requests.

### What the company measures today

There is no product analytics tool and no event tracking. The only numbers come from finance and customer success.

| Last year | Amount |
|---|---|
| ARR at the start of the year | {{ns1.arr0|$}} |
| ARR lost from customers who left | {{ns1.churn|$}} |
| ARR lost from customers who stayed but cut seats | {{ns1.contr|$}} |
| Expansion ARR from existing customers | {{ns1.exp|$}} |
| New-customer ARR | {{ns1.newArr|$}} |
| ARR at the end of the year | {{ns1.arr1|$}} |
| Customers at the end of the year | {{ns1.customers}} |

- Of the expansion ARR, {{ns1.exp3|$}} came from three large health systems adding sites.
- Of the ARR lost from customers who left, {{ns1.schedChurn|$}} came from customers whose exit interview named scheduling as a main reason.
- Renewals due in the next two quarters total {{ns1.renewDue|$}} of ARR. Customer success flags {{ns1.atRisk|$}} of it as at risk, every one with open scheduling complaints.

### Draft board slide from finance

> Revenue: ARR grew to {{ns1.arr1|$}}. Churn held at {{ns1.churnWrong|%1}} of ARR. Net revenue retention of {{ns1.nrr|%0}} shows customers are staying and growing.

### What each sponsor told you this week

- CEO: "AI visit notes is the story investors want. I need general release this quarter."
- VP of Sales: "Single sign-on is losing us health-system deals every month, and Brightwater's date is in a signed contract."
- VP of Customer Success: "We are bleeding customers over scheduling. Nothing else matters if they leave."

### Task

Hand back four stages.

1. Size next quarter's roadmap against the capacity the teams really have, and say what the cover note gets wrong.
2. Say what the board slide's revenue figures show and hide, and propose the first product measures you will put in place, with a leading measure the teams can move.
3. Choose among the three priorities: a quarter plan that fits capacity, what you will not do this quarter, and what each sponsor hears.
4. Write the note to the CEO, three sentences or fewer.

Planted: a capacity figure that leaves out keep-the-lights-on work, and a churn rate taken on ending ARR.

## Key

### Capacity

- Total: {{ns1.teams}} teams × {{ns1.weeks}} weeks = {{ns1.cap}} team-weeks.
- Keep-the-lights-on: {{ns1.cap}} × {{ns1.ktloPct|%0}} = {{ns1.ktlo}} team-weeks. Free for roadmap work: {{ns1.cap}} − {{ns1.ktlo}} = {{ns1.avail}}.
- Requested: {{ns1.aWk}} + {{ns1.bWk}} + {{ns1.cWk}} + {{ns1.oWk}} = {{ns1.ask}} team-weeks. Over by {{ns1.ask}} − {{ns1.avail}} = {{ns1.over}}, against the cover note's {{ns1.draftOver}}.
- Trimming every small request frees at most {{ns1.oWk}} team-weeks, and {{ns1.oContract}} of those are contracted. The three large items alone, {{ns1.aWk}} + {{ns1.bWk}} + {{ns1.cWk}}, exceed the {{ns1.avail}} available, so at least one of them has to shrink or move.

### Revenue figures

- Churn on starting ARR: {{ns1.churn|$}} ÷ {{ns1.arr0|$}} = {{ns1.churnPct|%0}}. The slide divides by ending ARR, {{ns1.churn|$}} ÷ {{ns1.arr1|$}} = {{ns1.churnWrong|%1}}, which grows smaller as new sales grow.
- Revenue kept from the starting base: {{ns1.arr0|$}} − {{ns1.churn|$}} − {{ns1.contr|$}} = {{ns1.kept|$}}, which is {{ns1.grr|%0}} of starting ARR. With expansion, {{ns1.kept|$}} + {{ns1.exp|$}} is {{ns1.nrr|%0}} of starting ARR, the slide's net figure.
- Three health systems gave {{ns1.exp3|$}} of the {{ns1.exp|$}} expansion, {{ns1.exp3Share|%0}}. Without them the net figure would be {{ns1.nrrNo3|%0}}. The net figure rests on three accounts and hides a base losing {{ns1.lost|$}} a year.
- Scheduling sits behind {{ns1.schedChurn|$}} of the {{ns1.churn|$}} lost, {{ns1.schedShare|%0}}, and behind all {{ns1.atRisk|$}} of at-risk renewals, {{ns1.atRiskShare|%0}} of the {{ns1.renewDue|$}} due.

### Quarter plan

| Item | Team-weeks |
|---|---|
| Scheduling reliability and refresh, in full | {{ns1.cWk}} |
| Single sign-on and audit log, in full | {{ns1.bWk}} |
| AI visit notes: a measured pilot at the {{ns1.pilotClinics}} clinics | {{ns1.aPilot}} |
| Event tracking for scheduling and AI visit notes | {{ns1.instr}} |
| Contracted small requests | {{ns1.oContract}} |
| Total | {{ns1.plan}} |

- {{ns1.cWk}} + {{ns1.bWk}} + {{ns1.aPilot}} + {{ns1.instr}} + {{ns1.oContract}} = {{ns1.plan}}, the {{ns1.avail}} available, with {{ns1.spare}} to spare. A plan this full has no room for surprises; a solver who keeps some slack by trimming the pilot or the refresh scope, and says so, is also right.
- Deferred: {{ns1.aDefer}} team-weeks of the AI general release and {{ns1.oDefer}} of uncontracted small requests, {{ns1.deferred}} in all.
- Other plans can be defended if the arithmetic fits {{ns1.avail}} and the reasons use the packet: for example, a smaller scheduling scope that keeps part of the AI release. A plan that funds the AI release in full while dropping scheduling needs a reason that answers the {{ns1.atRisk|$}} at risk.

## Model answer

### Stage 1

- {{ns1.cap}} team-weeks in total, {{ns1.ktlo}} of them on keep-the-lights-on work, so {{ns1.avail}} are free.
- The roadmap asks for {{ns1.ask}}: {{ns1.over}} over, against the cover note's {{ns1.draftOver}}.
- Trimming the small requests cannot close it. One of the three large items must shrink or move.

### Stage 2

- Correct the churn line to {{ns1.churnPct|%0}} of starting ARR before the board sees it.
- Show gross retention, {{ns1.grr|%0}}, beside the {{ns1.nrr|%0}} net figure, and say that three accounts supply {{ns1.exp3Share|%0}} of expansion; without them net would be {{ns1.nrrNo3|%0}}.
- Revenue figures lag. The board can see churn only after customers have gone.

### First measures

- North star candidate: completed visits booked through Lattice per active clinic each week, because it reflects the value clinics get and leads renewal. Confirm it with the executive team before the board sees it.
- Inputs the teams can move: booking errors, time to book, and for AI visit notes, the share of visits where a clinician keeps the draft note.
- Counter measures: support tickets per clinic and gross retention, so a push on one input does not cause harm elsewhere.
- Leading measure for renewals: scheduling use and errors at the clinics up for renewal, reviewed weekly with customer success.
- This needs event tracking, which goes into the quarter plan.

### Stage 3

- Fund scheduling in full ({{ns1.cWk}} team-weeks): it sits behind {{ns1.schedShare|%0}} of lost ARR and all {{ns1.atRisk|$}} of at-risk renewals.
- Fund single sign-on in full ({{ns1.bWk}}): Brightwater's June 30 date is contractual and {{ns1.ssoArr|$}} of pipeline needs it. Make it the only new dated commitment this quarter.
- AI visit notes: a {{ns1.aPilot}}-team-week measured pilot at the {{ns1.pilotClinics}} clinics with event tracking ({{ns1.instr}}), and a release decision at the end of the quarter on use data. The {{ns1.aDefer}} team-weeks of general release move out.
- Keep the {{ns1.oContract}} contracted small requests; the rest wait. Tell sales which requests will not ship this quarter.
- Each sponsor hears the reason in person before the plan circulates: the CEO hears that the AI story is told with real use data at the next board meeting; the VP of Sales gets a single sign-on date the teams can keep; the VP of Customer Success gets scheduling in full and a weekly renewal-risk review.
- Teams get outcomes: booking errors down at at-risk clinics, single sign-on live for Brightwater by June 30, and a measured pilot result.

### Stage 4

- "Our teams have {{ns1.avail}} team-weeks next quarter against {{ns1.ask}} requested, so I am funding scheduling and single sign-on in full and running AI visit notes as a measured pilot, with a release decision at quarter end. Scheduling sits behind {{ns1.schedShare|%0}} of the ARR we lost and all {{ns1.atRisk|$}} of renewals at risk, and churn is {{ns1.churnPct|%0}} of starting ARR; the draft slide's {{ns1.churnWrong|%1}} divides by ending ARR, and I am correcting it. I will bring usage data on AI visit notes and scheduling to the next board meeting."

## Grading notes

- A strong hand-back finds the keep-the-lights-on work before it argues about priorities, and shows that trimming small requests cannot close the gap.
- It corrects the churn rate to starting ARR and puts gross retention beside the net figure.
- It proposes product measures with a leading measure, an input the teams can move and a counter measure, and plans the tracking they need.
- The quarter plan fits the capacity, says what is deferred and why, makes one dated commitment, and gives each sponsor a reason in their terms.
- The CEO note gives the capacity, the choice, the correction and the next step in three sentences.
