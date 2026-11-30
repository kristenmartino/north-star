// Research operations (rso1), Chief Design Officer lane. Phase 3, outline approved by Kristen Nov 29, 2026.
// Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Boundaries: study sizes and methods are Dry Run's (UX-05..08, linked); DesignOps as a whole is dsy1's.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp';
module.exports = {
  deck: { id: 'rso1', lane: 'chief-design-officer', title: 'Research operations', prefix: 'rso1', qPrefix: 'RSO1', cPrefix: 'RSO1C' },
  sources: {
    rso1a: ['Nielsen Norman Group, K. Kaplan, ResearchOps 101 (Aug 16, 2020)', 'https://www.nngroup.com/articles/research-ops-101/', 'Read'],
    rso1b: ['ResearchOps Community, About (last modified Apr 17, 2023)', 'https://researchops.community/about/', 'Read'],
    rso1c: ['GOV.UK Service Manual, Getting users\' consent for research (updated Nov 5, 2018)', 'https://www.gov.uk/service-manual/user-research/getting-users-consent-for-research', 'Read'],
    rso1d: ['Nielsen Norman Group, K. Pernice, Democratize user research in 5 steps (Jun 12, 2022)', 'https://www.nngroup.com/articles/democratize-user-research/', 'Read'],
    rso1e: ['Nielsen Norman Group, M. Rosala, Research repositories 101 (Jul 5, 2024)', 'https://www.nngroup.com/articles/research-repositories/', 'Read'],
    rso1f: ['Microsoft UXR on Medium, L. Birtley, Budgets: user research hierarchy of needs (May 6, 2023)', 'https://medium.com/uxr-microsoft/budgets-user-research-hierarchy-of-needs-3b82f3fe4dcc', 'Read'],
    rso1g: ['User Interviews, L. Steelman, The 2025 research budget report (May 28, 2025)', 'https://www.userinterviews.com/research-budget-report', 'Read']
  },
  lessons: [
    { id: 'rso1-1', title: 'What research operations covers', status: D, levels: [DIR, VP], sources: ['rso1a', 'rso1b', 'rso1c'], links: [], body: [
      'Nielsen Norman Group treats ResearchOps as the part of DesignOps that helps researchers plan, run and apply good research at scale. It names six linked components: participants (recruiting, screening, scheduling, paying), governance (consent, privacy, storage of personal data), knowledge (synthesizing and sharing insights, often in a repository), tools (platforms, access, labs), competency (training researchers and non-researchers) and advocacy (showing research\'s value). Participant logistics is often the first visible need; the article says the larger job is building a program with consistent quality. (Read, Nielsen Norman Group, 2020)',
      'The ResearchOps Community, which reports more than 15,000 members, defines ResearchOps as the people, mechanisms and strategies that set user research in motion. Its framework, built from global workshops in 2018, has eight pillars, among them recruitment and admin, data and knowledge management, governance, and tools and infrastructure. (Read, ResearchOps Community; the member count is the community\'s own)',
      'Consent and data handling are where research carries legal risk. The GOV.UK Service Manual says participants should be told who is running the research and why, what data is collected and who will see it, that taking part is voluntary and they can withdraw at any time, and how long data is kept. Consent records stay with the data they cover; when someone withdraws, the team stops and securely deletes their data, and deletes any data found without consent. (Read, GOV.UK Service Manual, 2018)',
      'Nielsen Norman Group advises starting with internal research into researchers\' pain points and beginning where the pain is worst: recruiting delays point to participants, scattered findings to knowledge. It recommends dedicated ResearchOps roles where possible; today senior researchers and research managers often carry the work on top of their studies. (Read, Nielsen Norman Group, 2020)'
    ] },
    { id: 'rso1-2', title: 'Democratized research and its guardrails', status: D, levels: [DIR, VP], sources: ['rso1d'], links: ['dr-ux-05', 'dr-ux-08'], body: [
      'Nielsen Norman Group describes democratization as making it acceptable and possible for people in any role to do user research, and separates professional researchers from people who do research. The gain is more research where researchers are scarce or overloaded; the article holds that imperfect research usually beats none. (Read, Nielsen Norman Group, 2022)',
      'The risks it lists: people underestimate the skill good research takes, poor studies (leading questions, wrong participants, weak analysis) lead to poor design decisions, unclear ownership causes skipped or duplicated studies, and an organization with low UX maturity may treat any research as enough. (Read, Nielsen Norman Group, 2022)',
      'Its guardrails: assess who wants to do research, their time and their skill level; train and coach them, including office hours with professional researchers; keep non-researchers to simpler qualitative work such as basic interviews and qualitative tests, and leave method choice, research questions, contextual inquiry and quantitative studies to skilled people; and agree who owns each study and its quality. ResearchOps can coordinate the matching. How many participants and which method each study needs are covered in Dry Run\'s UX cards, linked here. (Read, Nielsen Norman Group, 2022, for the guardrails; Inferred for the role of the Dry Run links)',
      'For a design executive, democratization adds research capacity without adding researchers, and it needs researchers to set the boundaries and coach. Cutting the research team on the strength of democratization removes the people the guardrails depend on. (Inferred)'
    ] },
    { id: 'rso1-3', title: 'The research repository', status: D, levels: [DIR, VP], sources: ['rso1e'], links: ['dr-ux-07'], body: [
      'Nielsen Norman Group defines a research repository as a central place where research artifacts and outputs are stored so others in the organization can reach them. It makes insights easier to find, tracks findings across studies and cuts duplicated research. Contents vary: reports, standalone insights, study plans and screeners, recordings and transcripts, and raw notes. Building and keeping it is often a ResearchOps job. (Read, Nielsen Norman Group, 2024)',
      'The article contrasts two types. A document library keeps reports and study materials in folders: easy to maintain, hard to search for a specific insight. An insight database indexes findings, often as short nuggets: easy to discover, but entries can lose context, take effort to add and need upkeep. A hybrid links each insight to the folder holding its source. The trade-off is findability against the effort to contribute. (Read, Nielsen Norman Group, 2024)',
      'The failures it names include hard-to-learn tools that discourage contributions, slow adoption that needs onboarding and reminders, insights that go stale and must be updated or retired, and open access that can expose unreleased designs or participant data, so permissions need care. (Read, Nielsen Norman Group, 2024)',
      'In the article\'s survey of 411 respondents, about 70% stored reports, and fewer than a third stored participant information and consent forms. Collaboration platforms such as Confluence or SharePoint were the most common tool at 43%. Single source. (Read, Nielsen Norman Group, 2024)'
    ] },
    { id: 'rso1-4', title: 'Funding research', status: D, levels: [VP], sources: ['rso1f', 'rso1g', 'rso1a'], links: ['dr-ux-06'], body: [
      'Lori Birtley of Microsoft\'s research team orders research spending from foundation to luxury: tool licenses for running, recruiting and paying, then participant incentives, then specialist recruiting, then panels, compute and labs, then outsourced studies, then travel and analyst reports. In lean years she advises protecting the bottom of that order, chiefly tools and incentives, and asking for budget with every request for a large, lasting project. (Read, Birtley, 2023)',
      'User Interviews\' 2025 budget report, from 180 people who control or can see a research budget, found headcount took about 32% of budgets, recruitment and incentives about 20%, and tools about 19%. The C-suite set the budget most often. User Interviews sells recruiting services, and no second source was found for the split. (Read, User Interviews, 2025; single source, vendor)',
      'Nielsen Norman Group gives a scale target for ResearchOps: if research volume grows tenfold, cost should grow about ninefold or less, ideally eightfold, through shared tools and reused preparation. A budget that grows faster than volume suggests no operations are in place. (Read, Nielsen Norman Group, 2020, for the target; Inferred for the reading)',
      'The funding question for an executive is whether research is a shared service paid centrally or bought by each product team. A central budget keeps tools, consent handling and the repository consistent; team budgets tie studies to product priorities. One split is to fund the operations centrally and let teams fund their own studies. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'RSO1-01', lesson: 'rso1-1', level: 'Remember', stem: 'Which ResearchOps component covers consent, privacy and storage of personal data?',
      options: ['Participants, which covers recruiting and paying people', 'Governance, in Nielsen Norman Group\'s six components', 'Knowledge, which covers sharing insights across teams', 'Advocacy, which covers communicating research\'s value'], answer: 1,
      why: 'Nielsen Norman Group puts consent, privacy and data storage under governance.',
      whyNot: { 0: 'Participants covers recruiting, screening, scheduling and paying.', 2: 'Knowledge covers synthesizing and sharing insights.', 3: 'Advocacy covers showing research\'s value.' } },
    { id: 'RSO1-02', lesson: 'rso1-1', level: 'Apply', stem: 'A participant asks to withdraw the day after a recorded session. What does the GOV.UK Service Manual say to do?',
      options: ['Keep the recording, but take their name out of the report', 'Keep the data until the study\'s final report has been published', 'Ask them to sign a form that explains why they are leaving', 'Stop, and securely delete their recordings, notes and files'], answer: 3,
      why: 'The manual says to stop and securely delete the data when consent is withdrawn.',
      whyNot: { 0: 'Removing a name still keeps data without consent.', 1: 'Participants can withdraw at any time, and the data then goes.', 2: 'Participants can withdraw without giving reasons.' } },
    { id: 'RSO1-03', lesson: 'rso1-1', level: 'Apply', stem: 'An internal survey shows recruiting delays are researchers\' top complaint. Where should ResearchOps start?',
      options: ['Participants: recruiting, screening, scheduling and pay', 'Knowledge: a repository for findings from past studies', 'Competency: training product managers to run studies', 'Advocacy: a monthly showcase of research success stories'], answer: 0,
      why: 'Nielsen Norman Group says to start at the worst pain point, and recruiting delays point to participant management.',
      whyNot: { 1: 'A repository fixes scattered findings; recruiting stays slow.', 2: 'Training adds researchers to a queue that is already slow.', 3: 'Showcases leave recruiting as slow as before.' } },
    { id: 'RSO1-04', lesson: 'rso1-2', level: 'Understand', stem: 'Which studies does Nielsen Norman Group say people who do research can usually run?',
      options: ['Quantitative benchmark studies that compare releases', 'Contextual inquiry in customers\' own workplaces', 'Basic interviews and qualitative usability tests', 'Choosing methods and writing research questions'], answer: 2,
      why: 'The article keeps non-researchers to simpler qualitative work such as basic interviews and qualitative tests.',
      whyNot: { 0: 'Quantitative studies are left to skilled researchers.', 1: 'Contextual inquiry is left to skilled researchers.', 3: 'Method choice and research questions need skill.' } },
    { id: 'RSO1-05', lesson: 'rso1-2', level: 'Apply', stem: 'Product managers want to run their own studies and researchers worry about quality. Which guardrail fits?',
      options: ['Let each product manager pick any method they prefer', 'Ban research by anyone outside the research team', 'Require a professional researcher to run every interview in person', 'Agree who owns each study and hold researcher office hours'], answer: 3,
      why: 'The article recommends agreed ownership of each study and coaching through researcher office hours.',
      whyNot: { 0: 'Method choice is one of the skills the article keeps with researchers.', 1: 'A ban gives up the extra research the article values.', 2: 'That removes the capacity democratization adds.' } },
    { id: 'RSO1-06', lesson: 'rso1-2', level: 'Evaluate', stem: 'A low-maturity company plans to cut its research team because anyone can now do research. Best response?',
      options: ['Agree, since imperfect research beats no research at all', 'Democratized studies need researchers to plan and coach', 'Agree, provided product managers get a one-day course', 'Keep the team but stop all research by non-researchers'], answer: 1,
      why: 'The guardrails depend on skilled researchers for method choice, boundaries and coaching, and low maturity raises the risk.',
      whyNot: { 0: 'That line argues for more research; the guardrails still need researchers.', 2: 'A course does not replace planning and coaching.', 3: 'That throws away the added capacity.' } },
    { id: 'RSO1-07', lesson: 'rso1-3', level: 'Apply', stem: 'Teams want to find past insights quickly and will fund upkeep. Which repository type fits?',
      options: ['An insight database of tagged findings linked to sources', 'A document library of full reports kept in each project\'s folders', 'A shared drive where each team keeps its own files', 'Slide decks emailed to stakeholders after each study'], answer: 0,
      why: 'Insight databases make findings easy to discover; linking to sources keeps context; upkeep is their cost.',
      whyNot: { 1: 'Document libraries are easy to keep but hard to search for an insight.', 2: 'Team drives scatter findings, the problem a repository solves.', 3: 'Emailed decks scatter findings in inboxes.' } },
    { id: 'RSO1-08', lesson: 'rso1-3', level: 'Analyze', stem: 'A repository open to the whole company holds session recordings. What is the main risk?',
      options: ['Too many tags, which slows down search for everyone', 'Reports going stale before anyone gets to read them', 'Exposure of participant data and unreleased designs', 'Researchers spending too long writing short nuggets'], answer: 2,
      why: 'Nielsen Norman Group warns that open access can expose participant data or unreleased designs, so permissions need care.',
      whyNot: { 0: 'Tagging affects search; recordings raise a privacy risk.', 1: 'Staleness is a real failure, but recordings raise a privacy risk.', 3: 'Effort to contribute is a cost; open access raises a privacy risk.' } },
    { id: 'RSO1-09', lesson: 'rso1-4', level: 'Apply', stem: 'The research budget is cut in half. Following Birtley, what should you protect first?',
      options: ['Travel for in-person customer visits and site research', 'Research tool licenses and participant incentives', 'Analyst reports from Gartner, Forrester and IDC', 'Outsourced international studies run by vendors'], answer: 1,
      why: 'Birtley puts tools and incentives at the foundation and advises protecting them in lean years.',
      whyNot: { 0: 'Travel sits near the top of her order.', 2: 'Analyst reports sit at the top of her order.', 3: 'Outsourced studies are a higher-cost layer.' } },
    { id: 'RSO1-10', lesson: 'rso1-4', level: 'Evaluate', stem: 'Research volume will grow tenfold next year and the draft budget grows elevenfold. What does Nielsen Norman Group\'s target suggest?',
      options: ['Fine, since cost always grows a little faster than volume', 'Grow the budget twentyfold to be safe with the new volume', 'Hold the budget flat and let teams fund the extra studies', 'Aim for ninefold or less through shared tools and reuse'], answer: 3,
      why: 'The article says tenfold volume should cost about ninefold or less, ideally eightfold.',
      whyNot: { 0: 'The target is cost growing slower than volume.', 1: 'That is the opposite of economies of scale.', 2: 'Flat funding ignores the cost of the added work.' } }
  ],
  cards: [
    { id: 'RSO1C-01', front: 'Six ResearchOps components (Nielsen Norman Group)', back: 'Participants, governance, knowledge, tools, competency, advocacy.' },
    { id: 'RSO1C-02', front: 'ResearchOps (ResearchOps Community)', back: 'The people, mechanisms and strategies that set user research in motion; eight pillars from 2018 workshops.' },
    { id: 'RSO1C-03', front: 'What participants are told (GOV.UK)', back: 'Who and why, what data and who sees it, voluntary with withdrawal at any time, how long data is kept.' },
    { id: 'RSO1C-04', front: 'Democratized research guardrails', back: 'Assess skills, train and coach, keep non-researchers to simple qualitative work, agree who owns each study.' },
    { id: 'RSO1C-05', front: 'Document library or insight database', back: 'Library: easy to keep, hard to search. Database: easy to find insights, needs upkeep. Hybrid links the two.' },
    { id: 'RSO1C-06', front: 'Repository failures', back: 'Hard tools, slow adoption, stale insights, and open access exposing participant data.' },
    { id: 'RSO1C-07', front: 'Research budget order (Birtley, 2023)', back: 'Tools, incentives, specialist recruiting, panels and labs, outsourcing, travel and analyst reports. Protect the first two.' },
    { id: 'RSO1C-08', front: 'ResearchOps scale target (Nielsen Norman Group)', back: 'Tenfold research volume should cost about ninefold or less, ideally eightfold.' }
  ]
};
