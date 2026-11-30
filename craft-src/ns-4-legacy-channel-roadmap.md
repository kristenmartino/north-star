# A digital transformation roadmap around a legacy channel

Lattice Health (fictional) sells scheduling, billing and patient-messaging software to clinics. Most of its clinics bought through regional resellers, who install the on-premises product, give first-line support and keep a margin on what they bill. A self-serve pilot for small clinics ran last year. You are the new Chief Digital Officer, and the CEO wants the two-year transformation roadmap before the budget meeting. Figures, companies and people are invented.

## Packet

### Channels last fiscal year

Lattice uses one price list in every channel. Small clinics are on the {{ns4.price|$}} a year Essentials plan whichever channel sells them. Resellers keep {{ns4.resMargin|%0}} of what they bill.

| Channel | Customers at year end | Billed revenue | New customers in the year | First-line support |
|---|---|---|---|---|
| Resellers ({{ns4.nResellers}} regional partners) | {{ns4.resClin}} clinics | {{ns4.resBilled|$}} | {{ns4.resNew}} | Reseller |
| Direct sales (multi-site groups) | {{ns4.dirCust}} groups | {{ns4.dirRev|$}} | {{ns4.dirNew}} | Lattice |
| Self-serve pilot (small clinics) | {{ns4.ssClin}} clinics | {{ns4.ssRev|$}} | {{ns4.ssNew}} | Lattice |

The three largest resellers serve {{ns4.top3}} of the reseller clinics.

Lattice's own support desk takes second-line calls for reseller clinics and every call from direct and self-serve customers. Lattice pays for the support and hosting of the on-premises product.

### Self-serve pilot

- {{ns4.pilotN}} clinics signed up online. {{ns4.pilotLive}} were live within 30 days of signing up.
- {{ns4.pilotSwitched}} of the {{ns4.pilotN}} were in a reseller's open pipeline when they signed up, and the resellers expected to close all of them. Two resellers have complained to the head of sales.

### Draft business case from the strategy team

For the first full year after launch.

| Benefit | Draft amount | Basis |
|---|---|---|
| Self-serve sign-ups | {{ns4.draftSS|$}} | {{ns4.planSignups}} new clinics × {{ns4.price|$}} |
| Phone order desk retired | {{ns4.deskSave|$}} | Running cost saved |
| Customer portal | {{ns4.portalSave|$}} | {{ns4.calls}} calls a year to Lattice's support desk moved to the portal × {{ns4.callCost|$}} a call |
| Cloud migration | {{ns4.cloudSave|$}} | On-premises support and hosting cost avoided |
| Total | {{ns4.draftTotal|$}} | |

> One-time cost {{ns4.oneTime|$}}. The program pays back within a year.

### The partner program on the table

Resellers would sign new contracts before the cloud migration or self-serve touches their clinics. The customer portal and the order desk change only how clinics reach Lattice and need no new reseller contract. Under the new contracts they are paid {{ns4.cMigFee|$}} for each clinic they move to the cloud, and a referral fee of {{ns4.refFee|%0}} of the first year's subscription for any self-serve sign-up that was in their open pipeline. They keep their margin on every clinic they bill.

### Draft roadmap

Change load is how much each initiative asks of the resellers and their clinics in each quarter it runs (training, new processes, migrations). The reseller channel can take a total load of {{ns4.cap}} a quarter. An initiative goes live in the quarter after it finishes. All {{ns4.resClin}} reseller clinics move in the cloud migration. The on-premises database reaches its vendor's end of support at the end of quarter {{ns4.eosQ}}.

| Initiative | Quarters in the draft | Duration (quarters) | Change load | Needs live first | One-time cost |
|---|---|---|---|---|---|
| Partner program | 1 | {{ns4.pDur}} | {{ns4.pLoad}} | None | {{ns4.pCost|$}} |
| Customer portal | 1 to 2 | {{ns4.gDur}} | {{ns4.gLoad}} | None | {{ns4.gCost|$}} |
| Cloud migration of reseller clinics | 2 to 5 | {{ns4.cDur}} | {{ns4.cLoad}} | Partner program | {{ns4.cCost|$}}, including the migration fees |
| Self-serve at scale | 2 to 3 | {{ns4.sDur}} | {{ns4.sLoad}} | Partner program | {{ns4.sCost|$}} |
| Retire the phone order desk | 3 | {{ns4.dDur}} | {{ns4.dLoad}} | Customer portal | {{ns4.dCost|$}} |

### Task

Hand back four stages.

1. Read the channel data and say what job each channel should do, with the reseller channel's weight in customers and revenue, and each channel's new customers as a share of its year-end customers.
2. Check the draft business case and correct it.
3. Sequence the roadmap within the change capacity and the end-of-support date, and say how you will fund and measure it.
4. Write the note of three sentences or fewer to the CEO.

Planted: a self-serve benefit that counts clinics the resellers would have brought in anyway as new revenue, and a draft roadmap that goes over the reseller channel's change capacity in two quarters.

## Key

### Channel jobs

- Resellers keep {{ns4.resPaid|$}} of the {{ns4.resBilled|$}} they bill, so Lattice's net revenue from them is {{ns4.resNet|$}}, or {{ns4.resPer|$}} a clinic. Self-serve brings {{ns4.ssPer|$}} a clinic and direct sales {{ns4.dirPer|$}} a group.
- Net revenue in total: {{ns4.resNet|$}} + {{ns4.dirRev|$}} + {{ns4.ssRev|$}} = {{ns4.netTotal|$}}. Resellers hold {{ns4.resClin}} of {{ns4.allCust}} customers ({{ns4.resCustShare|%0}}) and {{ns4.resNetShare|%0}} of net revenue.
- New customers as a share of year-end customers: resellers {{ns4.resNew}} ÷ {{ns4.resClin}} = {{ns4.resNewRate|%1}}, direct sales {{ns4.dirNew}} ÷ {{ns4.dirCust}} = {{ns4.dirNewRate|%0}}, and every one of the pilot's {{ns4.ssClin}} clinics is new. Of all {{ns4.newTotal}} new customers, {{ns4.resNewShare|%0}} came through resellers and {{ns4.ssNewShare|%0}} through the pilot.
- The three largest resellers serve {{ns4.top3}} clinics, {{ns4.top3Share|%0}} of the reseller base. Signing them first covers most of the migration.
- One workable split: resellers install, migrate and support the installed base and sell to clinics that want local help; self-serve signs up new small clinics; direct sales keeps multi-site groups. The referral fee is the price-and-territory rule that lets self-serve and resellers sell side by side.

### Self-serve benefit

- In the pilot, {{ns4.pilotSwitched}} of {{ns4.pilotN}} sign-ups ({{ns4.pilotSwitchShare|%0}}) were already in a reseller's pipeline, and the resellers expected to close them. Applied to the plan: {{ns4.switched}} of {{ns4.planSignups}} would have closed through a reseller, and {{ns4.incr}} are new. The {{ns4.switchedAdd|$}} below holds only if those clinics would have closed; a solver may also show the case where some would not.
- A switched clinic was already worth {{ns4.price|$}} minus the {{ns4.resMargin|%0}} margin, {{ns4.switchedNetBefore|$}}, to Lattice through its reseller. Online it brings {{ns4.price|$}} and costs a referral fee of {{ns4.refFeeAmt|$}}, so it adds {{ns4.price|$}} − {{ns4.switchedNetBefore|$}} − {{ns4.refFeeAmt|$}} = {{ns4.switchedAdd|$}}.
- Corrected self-serve benefit: {{ns4.incr}} × {{ns4.price|$}} + {{ns4.switched}} × {{ns4.switchedAdd|$}} = {{ns4.ssIncrRev|$}} + {{ns4.ssSwitchAdd|$}} = {{ns4.ssRight|$}}. The draft overstates it by {{ns4.ssOver|$}}.
- Corrected total: {{ns4.ssRight|$}} + {{ns4.deskSave|$}} + {{ns4.portalSave|$}} + {{ns4.cloudSave|$}} = {{ns4.rightTotal|$}}.
- The portal and cloud lines rest on costs Lattice carries itself (its support desk and on-premises hosting). A solver who asks whether resellers' first-line calls also fall, or whether part of the hosting cost moves to the cloud bill, earns extra credit.

### Payback

- One-time cost: {{ns4.pCost|$}} + {{ns4.cCost|$}} + {{ns4.sCost|$}} + {{ns4.gCost|$}} + {{ns4.dCost|$}} = {{ns4.oneTime|$}}. The cloud migration includes {{ns4.cMigFee|$}} × {{ns4.resClin}} = {{ns4.cMigFees|$}} of migration fees paid to resellers.
- The draft's figures give {{ns4.oneTime|$}} ÷ {{ns4.draftTotal|$}} × 12 = {{ns4.draftMonths|1}} months. Corrected: {{ns4.oneTime|$}} ÷ {{ns4.rightTotal|$}} × 12 = {{ns4.rightMonths|1}} months, so "within a year" no longer holds. Both figures assume every benefit runs at its full annual rate from launch. Under the quarterly assumption in Two sequences, where each benefit starts only when its initiative goes live, payback comes later still.

### Change load

- Draft quarter 2: cloud migration {{ns4.cLoad}} + self-serve {{ns4.sLoad}} + portal {{ns4.gLoad}} = {{ns4.draftQ2}}, {{ns4.draftOverQ2}} over the capacity of {{ns4.cap}}.
- Draft quarter 3: cloud migration {{ns4.cLoad}} + self-serve {{ns4.sLoad}} + order desk {{ns4.dLoad}} = {{ns4.draftQ3}}, {{ns4.draftOverQ3}} over.
- The partner program has to come first: the migration and self-serve both need it live, and the referral fee is what keeps resellers working with self-serve.

### Two sequences

Both plans run the partner program in quarter 1 and the portal in quarters 1 to 2, and both stay within a load of {{ns4.cap}}.

| Plan | Self-serve | Cloud migration | Order desk | Migration done |
|---|---|---|---|---|
| Cloud first | Quarters 4 to 5, live quarter 6 | Quarters 2 to 5, live quarter 6 | Quarter 3, live quarter 4 | End of quarter 5 |
| Self-serve first | Quarters 2 to 3, live quarter 4 | Quarters 3 to 6, live quarter 7 | Quarter 4, live quarter 5 | End of quarter 6 |

- Assumption: each benefit runs at a quarter of its annual figure from the quarter it goes live. That is {{ns4.ssQ|$}} a quarter for self-serve (corrected), {{ns4.cQ|$}} for the cloud migration and {{ns4.dQ|$}} for the order desk.
- Through quarter 8, self-serve first gains {{ns4.sGainQ}} quarters of self-serve and gives up {{ns4.cLoseQ}} quarter of cloud savings and {{ns4.dLoseQ}} of order desk savings: {{ns4.sGainQ}} × {{ns4.ssQ|$}} − {{ns4.cQ|$}} − {{ns4.dQ|$}} = {{ns4.planGain|$}} more. This adds new revenue and cost savings as if they were alike; the CFO may weigh them differently.
- Self-serve first finishes the migration in quarter 6 and is live in quarter {{ns4.eosQ}}, the last quarter of support, so a one-quarter slip misses the date. Cloud first is live in quarter 6, one quarter ahead. The migration pace in either plan is {{ns4.resClin}} ÷ {{ns4.cDur}} = {{ns4.pace}} clinics a quarter, so self-serve first should have {{ns4.gateN}} clinics moved by the end of quarter 4.
- A third plan that fits: partner program in quarter 1, migration and portal in quarters 2 to 3, migration and self-serve in quarters 4 to 5, order desk in quarter 6. It is also acceptable, with the reason given.

## Model answer

### Stage 1

- Resellers are the legacy channel and the base of the business: {{ns4.resCustShare|%0}} of customers, {{ns4.resNetShare|%0}} of net revenue and {{ns4.resNewShare|%0}} of new customers. Self-serve is small: {{ns4.ssNewShare|%0}} of new customers at {{ns4.ssPer|$}} a clinic against {{ns4.resPer|$}} through resellers.
- Channel jobs: resellers install, migrate and support the installed base and sell to clinics that want local help; self-serve signs up new small clinics; direct sales keeps multi-site groups.
- The rule between resellers and self-serve: one price list, and a referral fee when a self-serve sign-up was in a reseller's pipeline.
- The three largest resellers serve {{ns4.top3Share|%0}} of reseller clinics. They sign the new contracts first.

### Stage 2

- The draft counts {{ns4.switched}} switched clinics as new revenue. Each was already worth {{ns4.switchedNetBefore|$}} through its reseller and adds {{ns4.switchedAdd|$}} after the referral fee.
- Self-serve is worth {{ns4.ssRight|$}}, {{ns4.ssOver|$}} below the draft. The program total is {{ns4.rightTotal|$}} a year against {{ns4.oneTime|$}} one-time.
- Payback is about {{ns4.rightMonths|1}} months at full run rate, longer while adoption ramps. The deck drops "within a year".
- Ask the strategy team to baseline each benefit before launch and name an owner for each.

### Stage 3

- The draft goes over capacity in quarters 2 and 3, a load of {{ns4.draftQ2}} against {{ns4.cap}} in each.
- Recommended sequence: partner program in quarter 1, starting with the three largest resellers; portal in quarters 1 to 2; self-serve in quarters 2 to 3; cloud migration in quarters 3 to 6 at {{ns4.pace}} clinics a quarter; order desk in quarter 4. It earns {{ns4.planGain|$}} more than migrating first, counting revenue and savings together, and the migration is live in quarter {{ns4.eosQ}}, the last quarter of support, so a one-quarter slip misses the date.
- Gate at the end of quarter 4: if fewer than {{ns4.gateN}} clinics have moved, move resources from self-serve to the migration so the end-of-support date holds.
- Fund in tranches: release each initiative's next tranche at a quarterly review when its measures move, and treat stopping as a normal outcome.
- Measures: clinics migrated a quarter, share of self-serve sign-ups live within 30 days ({{ns4.pilotLiveShare|%0}} in the pilot), portal use beside its delivery date, and reseller referrals paid.

### Stage 4

- "The corrected roadmap returns {{ns4.rightTotal|$}} a year against {{ns4.oneTime|$}} one-time, a payback of about {{ns4.rightMonths|1}} months, because the draft counted clinics our resellers would have brought us anyway. We sign the partner program with our three largest resellers first, launch self-serve next and have every clinic on the cloud in quarter {{ns4.eosQ}}, the quarter the on-premises database loses support, with a gate in quarter 4 to protect that date. I will report migrations, adoption and benefits against this plan every quarter."

## Grading notes

- A strong hand-back reads the reseller channel as the base of the business before it plans around it.
- It catches the switched clinics in the self-serve benefit and works the corrected figure with the referral fee.
- It finds both quarters over capacity and keeps the partner program first because the other initiatives depend on it.
- It weighs the two sequences against the end-of-support date and sets a gate that protects it.
- The CEO note gives the corrected return, the sequence and how progress will be reported.
