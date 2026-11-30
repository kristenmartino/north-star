// Digital channels and e-commerce (dce1), Chief Digital Officer lane. Phase 4a, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers; no formula written out.
// Boundaries: metric formulas live in Dry Run (dr-lc-01 linked); channel levels on the revenue side are Run Rate's dl1
// (linked once); marketplaces as platforms are pes1; build, buy or partner is ppi1-5.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'dce1', lane: 'chief-digital-officer', title: 'Digital channels and e-commerce', prefix: 'dce1', qPrefix: 'DCE1', cPrefix: 'DCE1C' },
  sources: {
    dce1a: ['McKinsey, J. Bashkin, P. Joshi, M. Pacchia and K. Ungerman, Should CPG manufacturers go direct to consumer, and if so, how? (Nov 8, 2017)', 'https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/should-cpg-manufacturers-go-direct-to-consumer-and-if-so-how', 'Read'],
    dce1b: ['McKinsey, A. Arora, H. Khan, S. Kohli and C. Tufft, DTC e-commerce: how consumer brands can get it right (Nov 30, 2020)', 'https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/dtc-e-commerce-how-consumer-brands-can-get-it-right', 'Read'],
    dce1c: ['McKinsey, H. Briedis, M. Choi, J. Huang and S. Kohli, Moving past friend or foe: how to win with digital marketplaces (Jun 18, 2020)', 'https://www.mckinsey.com/industries/retail/our-insights/moving-past-friend-or-foe-how-to-win-with-digital-marketplaces', 'Read'],
    dce1d: ['BCG, D. Bodley, A. Liedtke and P. Tekin, The business benefits of a direct-to-consumer strategy (Nov 16, 2021)', 'https://www.bcg.com/publications/2021/direct-to-consumer-strategy-business-benefits', 'Read'],
    dce1e: ['Marketplace Pulse, B. Donovan, Amazon steers third-party seller share to all-time high (Feb 13, 2025)', 'https://www.marketplacepulse.com/articles/amazon-steers-third-party-seller-share-to-all-time-high', 'Read'],
    dce1f: ['Wikipedia, Omnichannel (accessed Nov 29, 2026)', 'https://en.wikipedia.org/wiki/Omnichannel', 'Read'],
    dce1g: ['Harvard Business Review, E. Sopadjieva, U. M. Dholakia and B. Benjamin, A study of 46,000 shoppers shows that omnichannel retailing works (Jan 3, 2017)', 'https://hbr.org/2017/01/a-study-of-46000-shoppers-shows-that-omnichannel-retailing-works', 'Read'],
    dce1h: ['CNBC, Nike CEO acknowledges it went too far in direct push (Apr 12, 2024, date from the URL)', 'https://www.cnbc.com/2024/04/12/nike-ceo-acknowledges-it-went-too-far-in-direct-push.html', 'Read'],
    dce1i: ['Target Corporation, Evolving stores-as-hubs to elevate the guest experience (Sep 16, 2025)', 'https://corporate.target.com/news-features/article/2025/09/evolving-stores-as-hubs', 'Read'],
    dce1j: ['Minnesota Star Tribune, B. Johnson, Target backs off online order fulfillment at some stores (Aug 22, 2025)', 'https://www.startribune.com/target-stores-hubs-digital-online-order-fulfillment-stop-improve-experience-fiddelke-walmart/601459816', 'Read'],
    dce1k: ['Shopify, M. Keenan (updated by B. Gulati), Ecommerce metrics (Sep 13, 2026)', 'https://www.shopify.com/blog/ecommerce-metrics', 'Read']
  },
  lessons: [
    { id: 'dce1-1', title: 'Channel strategy: deciding what each channel is for', status: D, levels: [DIR, VP, C], sources: ['dce1a', 'dce1b'], links: ['rr-dl1'], body: [
      'McKinsey\'s 2017 article gives a brand\'s own direct channel four possible roles: an insight and innovation engine for testing products and prices, a place to control the brand experience, an omnichannel engine that starts shoppers on the brand site and finishes the sale at a retailer, and a sales driver that runs like a retailer. It warns that conflict with retail partners grows as the role moves toward sales. (Read, McKinsey, 2017)',
      'McKinsey\'s 2020 article puts the same choice first: decide whether the direct channel exists for added sales, brand differentiation, consumer insight or a mix, and weigh the trade-offs with existing partners before choosing assortment, pricing and capabilities. It advises online prices that generally match retail, with a premium only where a benefit such as free returns or an exclusive product justifies it. (Read, McKinsey, 2020)',
      'The 2017 article also names three ways to get there: build an online store or branded stores, partner through e-marketplaces or fulfillment partners, or buy a direct brand, as Unilever did with Dollar Shave Club. ppi1-5 covers build, buy or partner as a general choice. Run Rate\'s dl1 covers channel levels and intermediaries on the revenue side. (Read, McKinsey, 2017)',
      'For a Chief Digital Officer, the channel plan is a short document: the role of each channel, the measure that shows it is doing that job, and the rule for price and assortment across channels. Without the role written down, each channel team optimizes its own sales and the conflicts land on the CEO. (Inferred)'
    ] },
    { id: 'dce1-2', title: 'Direct to consumer and marketplaces', status: D, levels: [VP, C], sources: ['dce1d', 'dce1c', 'dce1a', 'dce1e'], links: [], body: [
      'BCG\'s 2021 article lists the benefits of selling direct beyond the sale itself: owned customer data that feeds product and marketing decisions, personalization, small-scale product tests, control of pack sizes and prices, and a defense against smaller rivals. It lists the risks too: channel conflict and cannibalization of retail sales, higher fulfillment costs at first, and acquisitions that can cost far more than building. BCG sells this kind of work and gives no sample or method for its figures. (Read, BCG, 2021)',
      'McKinsey\'s 2017 article adds an economic warning: acquisition, hosting and fulfillment costs can outweigh the benefits, especially for low-priced or impulse products, and many launches lacked an unmet consumer need. (Read, McKinsey, 2017)',
      'McKinsey\'s 2020 marketplace article asks brands to treat marketplaces as one part of the channel strategy. Marketplaces bring reach, new customers and shoppers who start their searches there. The costs are margin and discount pressure, possible cannibalization of the brand\'s own site, less control of presentation and assortment, and limited customer data. Large marketplaces bring traffic with less pricing control; niche ones bring control with less traffic. McKinsey also sells this work. (Read, McKinsey, 2020)',
      'Marketplace Pulse reported that third-party sellers made up 62% of units sold on Amazon in the fourth quarter of 2024, a record. The figure comes from its own tracking; Amazon\'s 2024 shareholder letter gives no unit share, so treat it as single-source. (Read, Marketplace Pulse, 2025)'
    ] },
    { id: 'dce1-3', title: 'Omnichannel and the legacy channel', status: D, levels: [DIR, VP, C], sources: ['dce1f', 'dce1g', 'dce1h', 'dce1i', 'dce1j'], links: [], body: [
      'Wikipedia, a tertiary source, describes omnichannel as an expansion of multichannel retail: the channels share inventory and one customer record, so a shopper moves between web, app and store as one customer. (Read, Wikipedia) A 2017 HBR article on a study of 46,000 shoppers reports that shoppers who used more channels spent more; the public page gives no figures or method. (Read, HBR, 2017)',
      'Nike pushed hard toward direct sales and cut ties with retailers such as Macy\'s and DSW, then restored those partnerships. CNBC reports CEO John Donahoe saying Nike had moved too far from wholesale and that consumers want to buy across Nike\'s site, its stores and retailers. (Read, CNBC, 2024; Relayed, from Donahoe)',
      'Target fulfills most online orders from its stores and says almost 80% of online orders are filled within one day through same-day services. In 2025 it began moving shipping work out of many stores and concentrating it in a few per market, after a Chicago test. The Star Tribune reports the reason: store fulfillment had sometimes hurt on-shelf availability and strained workers. (Read, Target, 2025; Read, Star Tribune, 2025)',
      'The legacy channel is often the omnichannel asset: stores, wholesale partners and call centers hold customers and inventory. The decision is which jobs each legacy channel keeps, and a plan to watch the cost it absorbs when digital orders flow through it. (Inferred)'
    ] },
    { id: 'dce1-4', title: 'Digital sales measures for decisions', status: D, levels: [DIR, VP, C], sources: ['dce1k', 'dce1b', 'dce1a'], links: ['dr-lc-01'], body: [
      'Shopify\'s metrics guide lists measures along the path to purchase: sessions, added-to-cart and reached-checkout rates, cart abandonment, conversion rate, average order value, returning customer rate, return rate, acquisition cost and lifetime value. Dry Run\'s cards hold the formulas; LC-01 covers the funnel stages. (Read, Shopify, 2026)',
      'At the executive level, each measure answers one question. Acquisition cost against lifetime value says whether growth pays for itself. Returning customer rate says whether the experience brings people back. Return rate and order-level margin say whether revenue survives fulfillment. Conversion and cart abandonment say where the experience leaks. (Inferred)',
      'McKinsey\'s 2020 article gives a rule of thumb that a direct model is viable when lifetime value is about twice acquisition cost before scaling, and says acquiring a customer can cost up to five times as much as keeping one. Its 2017 article relays tougher venture capital tests, such as gross margin per customer at least six times acquisition cost. The two set different bars, and neither gives a method; treat both as single-source rules of thumb. (Inferred) (Read, McKinsey, 2020 and 2017; Relayed, from venture firms)'
    ] }
  ],
  questions: [
    { id: 'DCE1-01', lesson: 'dce1-1', level: 'Remember', stem: 'Which role for a brand\'s direct channel does McKinsey say brings the most retailer conflict?',
      options: ['Insight and innovation engine', 'A place to control the brand experience', 'Sales driver run like a retailer', 'An omnichannel engine'], answer: 2,
      why: 'McKinsey says conflict with retail partners grows as the direct channel\'s role moves toward sales.',
      whyNot: { 0: 'Testing products and prices competes least with retailers.', 1: 'Controlling the brand story leaves the sale with partners.', 3: 'This role finishes many sales at retailers.' } },
    { id: 'DCE1-02', lesson: 'dce1-1', level: 'Apply', stem: 'A consumer brand plans a direct site. What should its leaders decide first, per McKinsey\'s 2020 article?',
      options: ['The role the channel plays for the business', 'The e-commerce platform vendor to license', 'The discount that pulls shoppers from retail', 'The size of the launch media campaign'], answer: 0,
      why: 'McKinsey says to decide whether the channel is for sales, differentiation, insight or a mix before assortment, pricing and capabilities.',
      whyNot: { 1: 'Technology follows the role and capability choices.', 2: 'McKinsey advises prices that generally match retail.', 3: 'Media spend depends on what the channel is for.' } },
    { id: 'DCE1-03', lesson: 'dce1-1', level: 'Analyze', stem: 'Two channel teams each hit sales targets while undercutting each other on price. What is missing?',
      options: ['A bigger marketing budget shared by both teams', 'A single executive owner for every channel team', 'More frequent price audits run by the finance team', 'A written role and price rule per channel'], answer: 3,
      why: 'The lesson recommends a channel plan stating each channel\'s role, its measure and the price and assortment rule.',
      whyNot: { 0: 'More budget funds the conflict.', 1: 'One owner without written roles still leaves each team chasing sales.', 2: 'Checks find the problem without settling the rule.' } },
    { id: 'DCE1-04', lesson: 'dce1-2', level: 'Understand', stem: 'Which benefit of selling direct does BCG name beyond the sale itself?',
      options: ['Lower fulfillment costs from the first year', 'Owned customer data that feeds decisions', 'Freedom from any channel conflict at all', 'Guaranteed lower acquisition prices'], answer: 1,
      why: 'BCG names owned customer data feeding product and marketing decisions as a benefit.',
      whyNot: { 0: 'BCG lists higher fulfillment costs at first as a risk.', 2: 'BCG lists channel conflict as a risk.', 3: 'BCG says personalization can lower acquisition costs, with no guarantee.' } },
    { id: 'DCE1-05', lesson: 'dce1-2', level: 'Apply', stem: 'A premium apparel brand wants marketplace reach but tight control of its prices. Which marketplace type fits?',
      options: ['A large wholesale-style marketplace', 'A shopper-to-shopper resale site', 'A niche marketplace in its category', 'Every marketplace that will list it'], answer: 2,
      why: 'McKinsey says niche marketplaces give brands more pricing control with less traffic.',
      whyNot: { 0: 'Large marketplaces bring traffic with less pricing control.', 1: 'Resale sites list the brand beside other sellers with little control.', 3: 'Listing everywhere gives up the control the brand wants.' } },
    { id: 'DCE1-06', lesson: 'dce1-2', level: 'Evaluate', stem: 'A snack brand proposes a direct site for single low-priced packs. What does McKinsey\'s 2017 warning suggest?',
      options: ['Fulfillment and acquisition costs may outweigh the gains', 'The site will push up retail shelf prices across the whole category', 'Marketplaces will refuse to list the same products', 'Direct sales will lift retailer margins on the brand\'s snacks'], answer: 0,
      why: 'McKinsey warns acquisition, hosting and fulfillment costs can outweigh benefits for low-priced or impulse products.',
      whyNot: { 1: 'The article does not claim that.', 2: 'The article names marketplaces as a partner route.', 3: 'The article says retailers already squeeze supplier margins.' } },
    { id: 'DCE1-07', lesson: 'dce1-3', level: 'Apply', stem: 'Your board asks whether to cut wholesale partners to grow direct sales. Which case is a caution?',
      options: ['Target, which concentrated shipping in fewer stores', 'Unilever, which bought Dollar Shave Club outright', 'Amazon, where outside sellers hold a record unit share', 'Nike, which cut retailers and then restored them'], answer: 3,
      why: 'Nike cut retailers such as Macy\'s and DSW, then restored them; its CEO said it moved too far from wholesale.',
      whyNot: { 0: 'Target changed which stores ship orders and kept its stores.', 1: 'An acquisition says nothing about cutting wholesale.', 2: 'Amazon\'s seller share is about marketplaces.' } },
    { id: 'DCE1-08', lesson: 'dce1-3', level: 'Analyze', stem: 'Store staff picking online orders leave shelves empty for walk-in shoppers. What did Target do about this?',
      options: ['Closed same-day pickup at most of its stores', 'Moved shipping into fewer stores in each market', 'Ended online ordering entirely in its weakest markets', 'Handed all online orders to third-party courier firms'], answer: 1,
      why: 'Target concentrated shipping in a few stores per market so the others could focus on walk-in and same-day service.',
      whyNot: { 0: 'Target says almost all stores offer same-day pickup.', 2: 'Target kept online ordering everywhere.', 3: 'Target moved volume to selected stores and its fulfillment centers.' } },
    { id: 'DCE1-09', lesson: 'dce1-4', level: 'Apply', stem: 'Revenue grows fast while each new buyer costs more to win. Which measure pair answers whether growth pays?',
      options: ['Sessions and bounce rate', 'Conversion rate and cart abandonment', 'Acquisition cost and lifetime value', 'Average order value and discount rate'], answer: 2,
      why: 'The lesson pairs acquisition cost with lifetime value to judge whether growth pays for itself.',
      whyNot: { 0: 'Traffic measures say nothing about the value of a buyer.', 1: 'These show where the experience leaks.', 3: 'These describe orders, with no view of acquisition.' } },
    { id: 'DCE1-10', lesson: 'dce1-4', level: 'Evaluate', stem: 'A manager cites a rule that lifetime value must be twice acquisition cost. How should you treat it?',
      options: ['As one source\'s rule of thumb, with no method shown', 'As an accounting standard that outside auditors apply', 'As the same test that venture investors use for brands', 'As a ceiling the ratio should never pass'], answer: 0,
      why: 'McKinsey gives it as a rule of thumb with no method, and its 2017 article relays a different, tougher venture test.',
      whyNot: { 1: 'No source ties it to accounting standards.', 2: 'The venture tests relayed in 2017 are stricter.', 3: 'It is a floor for viability, if anything.' } }
  ],
  cards: [
    { id: 'DCE1C-01', front: 'Four roles for a direct channel (McKinsey, 2017)', back: 'Insight and innovation engine, place to control the brand experience, omnichannel engine, sales driver. Retailer conflict grows toward sales.' },
    { id: 'DCE1C-02', front: 'First decision for a direct channel (McKinsey, 2020)', back: 'Its role: added sales, brand differentiation, consumer insight or a mix. Prices generally match retail.' },
    { id: 'DCE1C-03', front: 'Selling direct: benefits and risks (BCG, 2021)', back: 'Owned data, personalization, tests, price control, defense. Risks: channel conflict, early fulfillment cost, costly acquisitions.' },
    { id: 'DCE1C-04', front: 'Marketplace trade-off (McKinsey, 2020)', back: 'Reach and new customers; margin pressure, cannibalization, less control, limited data. Large: traffic. Niche: price control.' },
    { id: 'DCE1C-05', front: 'Amazon third-party unit share (Marketplace Pulse, Q4 2024; single source)', back: '62% of units, a record, from Marketplace Pulse\'s own tracking.' },
    { id: 'DCE1C-06', front: 'Nike and wholesale (CNBC, 2024)', back: 'Cut retailers such as Macy\'s and DSW, then restored them; its CEO said Nike moved too far from wholesale.' },
    { id: 'DCE1C-07', front: 'Target stores-as-hubs change (2025)', back: 'Shipping concentrated in fewer stores per market; store fulfillment had hurt shelf availability and strained staff.' },
    { id: 'DCE1C-08', front: 'Direct-channel rules of thumb (McKinsey; single source each)', back: 'Lifetime value about twice acquisition cost (2020); venture tests stricter (2017). Neither shows a method.' }
  ]
};
