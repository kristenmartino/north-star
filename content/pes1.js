// Platforms and ecosystems (pes1), Chief Digital Officer lane. Phase 4a, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: the network effects framework is Going Concern's strategy deck (linked once, not re-taught); build, buy or
// partner is ppi1-5; marketplaces as a sales channel are dce1-2.
'use strict';
const D = 'Draft', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'pes1', lane: 'chief-digital-officer', title: 'Platforms and ecosystems', prefix: 'pes1', qPrefix: 'PES1', cPrefix: 'PES1C' },
  sources: {
    pes1a: ['Harvard Business Review, M. W. Van Alstyne, G. G. Parker and S. P. Choudary, Pipelines, platforms, and the new rules of strategy (Apr 2016; public summary and opening only)', 'https://hbr.org/2016/04/pipelines-platforms-and-the-new-rules-of-strategy', 'Read'],
    pes1b: ['MIT CISR, P. Weill, I. M. Sebastian and S. L. Woerner, Key decisions to create an attractive ecosystem, Research Briefing XVIII-4 (Apr 19, 2018)', 'https://cisr.mit.edu/publication/2018_0401_EcosystemDriver_WeillSebastianWoerner', 'Read'],
    pes1c: ['MIT CISR, S. L. Woerner, I. M. Sebastian and P. Weill, All companies need a modular producer strategy, Research Briefing XIX-2 (Feb 21, 2019)', 'https://cisr.mit.edu/publication/2019_0201_ModularProducer_WoernerSebastianWeill', 'Read'],
    pes1d: ['Stripe, B. Leach, APIs as infrastructure: future-proofing Stripe with versioning (Aug 5, 2017)', 'https://stripe.com/blog/api-versioning', 'Read'],
    pes1e: ['Postman, 2025 State of the API Report (Oct 2025)', 'https://www.postman.com/state-of-api/2025/', 'Read'],
    pes1f: ['Apple Developer, App Review Guidelines, introduction (no date shown)', 'https://developer.apple.com/app-store/review/guidelines/', 'Read'],
    pes1g: ['Salesforce Developers, Security review overview, ISV packaging guide (no date shown)', 'https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/security_review_overview.htm', 'Read'],
    pes1h: ['Shopify.dev, Revenue share for App Store developers (no date shown; terms from Jan 1, 2025)', 'https://shopify.dev/docs/apps/launch/distribution/revenue-share', 'Read'],
    pes1i: ['Harvard Business Review, M. Iansiti and R. Levien, Strategy as ecology (Mar 2004; public summary only)', 'https://hbr.org/2004/03/strategy-as-ecology', 'Read'],
    pes1j: ['Harvard Business Review, F. Zhu and M. Iansiti, Why some platforms thrive and others don\'t (Jan to Feb 2019; public summary only)', 'https://hbr.org/2019/01/why-some-platforms-thrive-and-others-dont', 'Read'],
    pes1k: ['HBS Working Knowledge, T. R. Eisenmann, G. Parker and M. Van Alstyne, Opening platforms: how, when and why? Working Paper 09-030 (Oct 16, 2008)', 'https://hbswk.hbs.edu/item/opening-platforms-how-when-and-why', 'Read'],
    pes1l: ['European Commission, About the Digital Markets Act (no date shown)', 'https://digital-markets-act.ec.europa.eu/about-dma_en', 'Read']
  },
  lessons: [
    { id: 'pes1-1', title: 'Platform business models', status: D, levels: [VP, C], sources: ['pes1a', 'pes1b'], links: [], body: [
      'Van Alstyne, Parker and Choudary separate pipeline businesses, which win by running a value chain they mostly own, from platforms, which connect producers and consumers and whose key asset is the community of members outside the firm. The platform\'s focus is orchestrating resources and enabling more outside interactions. Their example: the five leading handset makers held about 90% of industry profits in 2007, and by 2015 the iPhone took 92% of global mobile phone profits. (Read, HBR, 2016; the full article is paywalled)',
      'MIT CISR places four business models on two axes: whether a company runs a value chain or works in a digital ecosystem, and how well it knows its end customers. The four are Supplier, Omnichannel, Modular Producer and Ecosystem Driver. An Ecosystem Driver becomes the main destination for a customer need, such as home buying, by offering complementary products, often including competitors\'. CISR calls it the highest-performing model of the digital era so far and also the hardest. (Read, MIT CISR, 2018)',
      'CISR reports that the share of companies that were mainly Ecosystem Drivers fell from 20% to 9% between 2013 and 2017, and mainly Modular Producers from 18% to 8%. The data come from CISR surveys (2017 ecosystem survey, n=158; 2017 transformation survey, n=400) and executive interviews. Single source. (Read, MIT CISR, 2018)',
      'Few companies can run the destination platform, and the falling shares above suggest as much. The first platform decision for a Chief Digital Officer is which role to play in each domain: drive an ecosystem, plug into others as a Modular Producer, or both. (Inferred)'
    ] },
    { id: 'pes1-2', title: 'APIs as products', status: D, levels: [VP, C], sources: ['pes1c', 'pes1d', 'pes1e'], links: [], body: [
      'CISR\'s Modular Producer briefing says companies that supply products through other ecosystems need three things: continuous innovation, connectability (finding the crown-jewel capabilities and making them easy to plug in, on a simple modern architecture) and brand strength. Its examples are PayPal\'s payments API and Fidelity\'s APIs for opening accounts and moving money. Modular Producers in the top third on these factors grew 10 percentage points faster than the rest (2017 survey, n=158). Single source. (Read, MIT CISR, 2019)',
      'Stripe\'s 2017 post treats its API as infrastructure that other businesses depend on. Stripe says it has kept compatibility with every API version since 2011, pins each account to a dated version, avoids breaking changes such as removing or renaming fields, and treats added fields and endpoints as safe. It builds the changelog from the same code that handles versions. (Read, Stripe, 2017)',
      'Postman\'s 2025 survey of more than 5,700 developers, architects and executives found that 65% of organizations earn revenue from their APIs, 25% call themselves fully API-first, and 24% design APIs with AI agents in mind. Postman sells API tools and gives no method beyond calling it a survey; its press release rounds the figures slightly differently. Single source. (Read, Postman, 2025)',
      'An API run as a product has an owner, named customers (developers inside and outside), a roadmap, a deprecation policy and usage measures. ppi1-5 covers whether to build, buy or partner for a capability; an API product decides how others reach it. (Inferred)'
    ] },
    { id: 'pes1-3', title: 'Partner ecosystems and their governance', status: D, levels: [VP, C], sources: ['pes1i', 'pes1f', 'pes1g', 'pes1h'], links: [], body: [
      'Iansiti and Levien compare business networks to biological ecosystems: a company\'s moves affect the network\'s health, and that health comes back to its own performance. They ask whether a firm is a niche player, a keystone or a dominator, and note the answer can differ across one business. (Read, HBR, 2004; public summary only)',
      'Platform owners write the rules partners live by. Apple says every app is reviewed by experts and scanned for malware, under guidelines in five sections: safety, performance, business, design and legal. Salesforce requires a security review before a solution is listed on its exchange, and says passing it does not guarantee quality or security; customers still judge partner apps themselves. (Read, Apple; Read, Salesforce)',
      'The economics are governance too. Shopify takes no share of a developer\'s first $1,000,000 of lifetime app revenue and 15% after that; the largest developers pay 15% on everything. (Read, Shopify.dev)',
      'The governance package is entry rules, quality and security review, the revenue share, data access, and how disputes and removals work. Each rule trades partner growth against risk to customers, so the Chief Digital Officer should own it with legal, security and the partner team. (Inferred)'
    ] },
    { id: 'pes1-4', title: 'Network effects at the decision level', status: D, levels: [VP, C], sources: ['pes1j', 'pes1a'], links: ['gc-strategy'], body: [
      'This lesson covers the decisions network effects drive; Going Concern\'s strategy deck teaches the framework. (Inferred)',
      'Zhu and Iansiti write that scale alone does not protect a platform. They name five properties of its networks: how strong the network effects are, whether the network clusters into many local markets, the risk that users bypass the platform to deal directly (disintermediation), how easily users join rival platforms at the same time (multihoming), and whether the platform can bridge users and data into another network. Their example is Didi, which won China after a costly fight with Uber and then cut driver and passenger subsidies to improve margins. (Read, HBR, 2019; public summary only)',
      'Van Alstyne, Parker and Choudary add that platform competitors can come from unrelated industries and from within the platform itself. (Read, HBR, 2016)',
      'Each property maps to a decision: local clusters favor city-by-city launch and defense, bypass risk calls for services that make staying worthwhile, and multihoming limits how much a platform can raise prices. Before funding a platform bet, ask the team to rate all five. (Inferred)'
    ] },
    { id: 'pes1-5', title: 'When to open the platform', status: D, levels: [VP, C], sources: ['pes1k', 'pes1b', 'pes1l'], links: [], body: [
      'Eisenmann, Parker and Van Alstyne separate four roles: the sponsor who owns the technology, the providers who give users access, end users, and complementors who build for the platform. Each can be open or closed. Opening raises adoption, eases users\' fear of lock-in and draws varied complements; it also lowers switching costs and increases competition, which makes it harder for the owner to capture profit and keep control. (Read, HBS Working Knowledge, 2008)',
      'They advise defining exactly which role is being opened, and they find that both proprietary and shared platforms tend toward a hybrid: the sponsor keeps control of the core while providers share the work of serving users. Ways to adjust a mature platform include licensing more providers, interoperating with rivals, keeping backward compatibility, and absorbing popular complements into the core. (Read, HBS Working Knowledge, 2008)',
      'CISR\'s 2017 ecosystem survey (n=158) found four of seven design choices significant in explaining top-quartile revenue growth: closed or open, targeted or broad customer mix, whether to include competitor products, and physical or digital offerings. (Read, MIT CISR, 2018)',
      'The EU Digital Markets Act limits the choice for designated gatekeepers. It requires designated gatekeepers to allow interoperation in some cases, give business users their data and let them deal with customers off the platform, and bars ranking the gatekeeper\'s own products above rivals\'. Fines reach 10% of worldwide turnover, 20% for repeat breaches. (Read, European Commission; not legal advice)'
    ] }
  ],
  questions: [
    { id: 'PES1-01', lesson: 'pes1-1', level: 'Understand', stem: 'In Van Alstyne, Parker and Choudary\'s account, where does a platform\'s key asset sit?',
      options: ['In the value chain the firm owns and runs', 'In the community of members outside the firm', 'In the patents that protect its core technology', 'In the cost advantage from running at scale'], answer: 1,
      why: 'They say a platform\'s critical asset is external: the member community.',
      whyNot: { 0: 'That describes a pipeline business.', 2: 'The public page does not name patents as the asset.', 3: 'Scale economics are a pipeline strength.' } },
    { id: 'PES1-02', lesson: 'pes1-1', level: 'Remember', stem: 'Which MIT CISR business model makes a company the main destination for a customer need?',
      options: ['Supplier', 'Omnichannel', 'Modular Producer', 'Ecosystem Driver'], answer: 3,
      why: 'CISR defines the Ecosystem Driver as the main destination in a domain, offering complementary products, often competitors\'.',
      whyNot: { 0: 'A Supplier sells through others\' channels.', 1: 'Omnichannel runs its own value chain across channels.', 2: 'A Modular Producer plugs into others\' ecosystems.' } },
    { id: 'PES1-03', lesson: 'pes1-1', level: 'Apply', stem: 'An insurer\'s CEO wants to "become the platform" for home buying. According to the lesson, what should the Chief Digital Officer settle first?',
      options: ['Which role to play in that domain and in others', 'Which cloud provider should host the new platform build', 'How many partners to sign in the first quarter', 'Which competitor to acquire to gain scale fast'], answer: 0,
      why: 'The lesson recommends deciding the role first: drive the ecosystem, plug in as a Modular Producer, or both.',
      whyNot: { 1: 'Hosting follows the business model choice.', 2: 'Partner targets depend on the role chosen.', 3: 'An acquisition presumes the driver role.' } },
    { id: 'PES1-04', lesson: 'pes1-2', level: 'Remember', stem: 'Which three success factors does CISR name for Modular Producers?',
      options: ['Low prices, wide reach and fast delivery', 'Patents, exclusive deals and lock-in', 'Continuous innovation, connectability, brand', 'Scale, vertical integration and cost control'], answer: 2,
      why: 'CISR names continuous innovation, connectability and brand strength.',
      whyNot: { 0: 'These are not the factors CISR names.', 1: 'Lock-in works against easy plug-in.', 3: 'These describe a pipeline value chain.' } },
    { id: 'PES1-05', lesson: 'pes1-2', level: 'Apply', stem: 'Your team wants to rename three fields in a public API used by partners. What does the lesson imply from Stripe\'s practice?',
      options: ['Ship it in a new dated version; leave old pins working', 'Rename them now and email every partner about the change', 'Rename them only after the next major release ships', 'Keep the old names forever and never add new fields'], answer: 0,
      why: 'Stripe treats renames as breaking, ships them in dated versions and keeps each account pinned to its version.',
      whyNot: { 1: 'An email does not stop partner systems breaking.', 2: 'Stripe moved away from disruptive major releases.', 3: 'Stripe treats added fields as safe.' } },
    { id: 'PES1-06', lesson: 'pes1-2', level: 'Evaluate', stem: 'A deck cites Postman\'s finding that 65% of organizations earn API revenue. How should you weigh it?',
      options: ['As an audited figure drawn from company filings', 'As proof your own APIs will earn revenue soon', 'As a census of every company that publishes APIs', 'As one vendor\'s survey with no method described'], answer: 3,
      why: 'Postman sells API tools and gives no method beyond calling it a survey; it is single-source.',
      whyNot: { 0: 'It is a survey, with no filings behind it.', 1: 'A survey share says nothing about your APIs.', 2: 'It surveyed about 5,700 people, a sample.' } },
    { id: 'PES1-07', lesson: 'pes1-3', level: 'Apply', stem: 'Customers ask whether your exchange\'s security review means partner apps are safe. What does Salesforce\'s own page say?',
      options: ['Yes; a listed app carries Salesforce\'s warranty', 'Passing does not guarantee quality or security', 'Only apps that charge a fee get the review', 'The review repeats every month for each app'], answer: 1,
      why: 'Salesforce says passing does not guarantee quality or security, and customers judge partner apps themselves.',
      whyNot: { 0: 'Salesforce makes no such guarantee.', 2: 'The page ties the review to solution types and mentions no fees.', 3: 'The page does not say whether it repeats.' } },
    { id: 'PES1-08', lesson: 'pes1-3', level: 'Apply', stem: 'A small app developer earns its first $400,000 on Shopify\'s App Store. What share does Shopify take?',
      options: ['Fifteen percent of all of it', 'Thirty percent of all of that revenue', 'None, under the first-million tier', 'Fifteen percent of revenue above $100,000'], answer: 2,
      why: 'Shopify takes no share of a developer\'s first $1,000,000 of lifetime app revenue.',
      whyNot: { 0: 'Only the largest developers pay 15% on everything.', 1: 'Shopify\'s page gives 15% as its rate.', 3: 'The threshold is $1,000,000.' } },
    { id: 'PES1-09', lesson: 'pes1-4', level: 'Apply', stem: 'Your services marketplace sees buyers and sellers meet once, then trade directly. Which risk is this?',
      options: ['Disintermediation, users bypassing the platform', 'Multihoming, users joining rival platforms', 'Clustering, a network split into many local markets', 'Bridging, data moved into another network'], answer: 0,
      why: 'Zhu and Iansiti name the risk that users bypass the platform to deal directly.',
      whyNot: { 1: 'Multihoming is using two platforms at once.', 2: 'Clustering is about local markets.', 3: 'Bridging is the platform reusing users or data elsewhere.' } },
    { id: 'PES1-10', lesson: 'pes1-4', level: 'Evaluate', stem: 'A team says its ride platform is safe because it is already the largest. What does the lesson suggest, drawing on Zhu and Iansiti?',
      options: ['Agree; network effects make the largest safe', 'Cut prices to widen the lead even further', 'Buy the nearest rival to remove the threat', 'Check its five network properties first'], answer: 3,
      why: 'They say scale alone does not protect a platform; the five properties decide it.',
      whyNot: { 0: 'They reject scale alone as protection.', 1: 'Price cuts ignore the five properties.', 2: 'An acquisition leaves the five properties unchecked.' } },
    { id: 'PES1-11', lesson: 'pes1-5', level: 'Understand', stem: 'What trade-off do Eisenmann, Parker and Van Alstyne describe in opening a platform?',
      options: ['Lower cost against slower releases', 'More security against less partner innovation', 'More adoption against less profit and control', 'Faster user growth against a weaker brand'], answer: 2,
      why: 'Opening raises adoption but lowers switching costs and adds competition, making profit and control harder.',
      whyNot: { 0: 'The paper frames adoption and appropriability.', 1: 'They name adoption against profit and control.', 3: 'Branding plays no part in their account.' } },
    { id: 'PES1-12', lesson: 'pes1-5', level: 'Analyze', stem: 'A designated gatekeeper ranks its own products first in search results. What does the Digital Markets Act say?',
      options: ['It is allowed if users can opt out', 'It is barred against third-party equivalents', 'It applies only to app stores, not search', 'It is a matter for national regulators alone'], answer: 1,
      why: 'The Commission lists ranking the gatekeeper\'s own products above third-party equivalents as a don\'t.',
      whyNot: { 0: 'The page lists no opt-out exception.', 2: 'Search engines are named core platform services.', 3: 'The Commission designates and enforces.' } }
  ],
  cards: [
    { id: 'PES1C-01', front: 'Pipeline and platform (Van Alstyne, Parker, Choudary, 2016)', back: 'Pipelines run a value chain they own; platforms orchestrate outside producers and consumers. Key asset: the member community.' },
    { id: 'PES1C-02', front: 'Four digital business models (MIT CISR)', back: 'Supplier, Omnichannel, Modular Producer, Ecosystem Driver; axes: value chain or ecosystem, and knowledge of the end customer.' },
    { id: 'PES1C-03', front: 'Ecosystem Driver (MIT CISR, 2018)', back: 'Main destination for a customer need, offering complements including competitors\'. Highest-performing and hardest model.' },
    { id: 'PES1C-04', front: 'Modular Producer success factors (MIT CISR, 2019; n=158)', back: 'Continuous innovation, connectability, brand strength. Top third grew 10 points faster than the rest.' },
    { id: 'PES1C-05', front: 'Stripe API versioning (2017)', back: 'Dated versions, accounts pinned, compatibility kept since 2011; renames and removals are breaking, added fields safe.' },
    { id: 'PES1C-06', front: 'Postman 2025 survey (5,700+; vendor, single source)', back: '65% earn revenue from APIs; 25% fully API-first; 24% design for AI agents.' },
    { id: 'PES1C-07', front: 'Partner governance package', back: 'Entry rules, quality and security review, revenue share, data access, disputes and removal.' },
    { id: 'PES1C-08', front: 'Five platform network properties (Zhu and Iansiti, 2019)', back: 'Network effect strength, clustering, disintermediation risk, multihoming, network bridging.' },
    { id: 'PES1C-09', front: 'Opening a platform (Eisenmann, Parker, Van Alstyne, 2008)', back: 'More adoption, less lock-in fear; lower switching costs and harder profit capture. Platforms drift to hybrids.' },
    { id: 'PES1C-10', front: 'Digital Markets Act gatekeeper rules (European Commission)', back: 'Interoperation in some cases, business-user data access, no self-preferencing; fines up to 10%, 20% if repeated.' }
  ]
};
