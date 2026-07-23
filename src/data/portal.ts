export type FAQ = { q: string; a: string };
export type FAQCategory = {
  id: string;
  title: string;
  description: string;
  faqs: FAQ[];
};

export const topFAQs: FAQ[] = [
  { q: "What is GCC?", a: "The Global Capability Centre (GCC) is a value-led capability platform designed to strengthen select corporate and enabling activities across Arvind's businesses. It is a centralized hub leveraging advanced technologies, standardized processes, and deeper functional expertise to support the Group's growth journey." },
  { q: "Why is GCC being created?", a: "As the Arvind Group scales, our enabling functions need to operate with greater predictability and depth. The GCC allows business leaders to dedicate more time to what truly matters — customers, markets, and growth — while reducing time spent on coordination, reconciliations, and operational follow-ups." },
  { q: "Is this about reducing headcount?", a: "No. This is not a headcount reduction initiative. The GCC is being set up to strengthen capabilities, improve efficiency, and enable greater scalability through better processes, technology, and functional depth." },
  { q: "Will my role change?", a: "The immediate priority is business continuity while employees continue to deliver in their area of specialization. As the GCC evolves, technology and best practices may reshape certain roles — creating more specialized, value-added opportunities for growth." },
  { q: "Will my reporting manager change?", a: "Reporting structures may evolve as part of the GCC design. Details specific to each role will be shared through one-on-one interactions and workshops during the transition. Employees may connect with the GCC HR SPOC for any questions." },
  { q: "Will I need to relocate?", a: "The Arvind GCC will operate from Ahmedabad. However, moving to the GCC does not automatically mean physical relocation. In some cases, employees may transition to the GCC while continuing from their current work location, depending on business and operational requirements. If relocation is required, it will be discussed individually with adequate notice and appropriate support." },
  { q: "What happens if I do not want to relocate?", a: "The transition is driven by how roles and work are structured, not purely by personal choice. Arvind is committed to handling the process with openness, care, and clear communication. No one will be moved without a detailed conversation, a transparent process, and enough time to prepare. Employees with specific concerns should connect with the GCC HR SPOC." },
  { q: "Will my salary change?", a: "Salary will not be impacted by the transition. As part of moving to the GCC, employees will transition to the GCC benefits framework, which is designed to provide an enhanced employee experience." },
  { q: "Will my benefits change?", a: "Employees will transition to the GCC benefits framework, designed to provide an enhanced employee experience. Details of applicable benefits will be shared separately." },
  { q: "Will working hours change?", a: "Yes. Employees will move to a 5-day work week (Monday to Friday). Standard working hours will be 9:30 AM to 6:30 PM, with flexibility to start up to 60 minutes later while completing the required 9-hour workday." },
  { q: "Will my performance rating change?", a: "No. The performance rating for the previous cycle has already been concluded and will remain unaffected. For the ongoing cycle, performance will be evaluated based on contributions throughout the year — both prior to joining the GCC and within the GCC — to ensure a fair and comprehensive assessment." },
  { q: "Will I receive a new appointment letter?", a: "Yes. Since the entity is changing, a new appointment letter will be issued. Service continuity and gratuity will be protected from the Group Date of Joining." },
  { q: "When will I receive system access?", a: "Employees shall receive new credentials and system access on 1 September 2026. In the initial phase, core ERP and current systems will remain unchanged." },
];

export const categories: FAQCategory[] = [
  {
    id: "understanding-gcc",
    title: "Understanding GCC",
    description: "The purpose, scope, and vision of the Arvind Global Capability Centre.",
    faqs: [
      { q: "What is the Global Capability Centre (GCC)?", a: "The GCC is a value-led capability platform designed to strengthen select corporate and enabling activities that cut across Arvind's businesses. It is a centralized hub that will leverage advanced technologies, standardized processes, and deeper functional expertise to support the Group's growth journey." },
      { q: "Why are we setting up the GCC?", a: "As the Arvind Group scales, our enabling functions need to operate with greater predictability and depth. The GCC allows business leaders to dedicate more time to what truly matters — customers, markets, and growth — while reducing time spent on coordination, reconciliations, and operational follow-ups." },
      { q: "What specific functions and capabilities will the GCC handle?", a: "To start with, the Arvind GCC will cover functions such as HR, Finance, Procurement, and IT." },
      { q: "Is this about reducing headcount?", a: "No. This is not a headcount reduction initiative. The GCC is being set up to strengthen capabilities, improve efficiency, and enable greater scalability through better processes, technology, and functional depth. The intent is to build an operating model that can support business growth and evolving needs more effectively." },
      { q: "Is the GCC simply a back office?", a: "No. The GCC is not a transaction-only centre. It is envisioned as a capability centre and transformation platform. Over time, it will drive process excellence, analytics, automation, and new ways of working across the Arvind Group." },
      { q: "Does this change how our businesses are run?", a: "No. Ownership and decision-making remain with the businesses, exactly as they are today. The GCC strengthens execution behind the businesses — reliably and at scale." },
    ],
  },
  {
    id: "role-reporting",
    title: "Your Role & Reporting",
    description: "Clarity on role continuity, reporting structures, and day-to-day impact.",
    faqs: [
      { q: "What happens to my current role?", a: "The immediate priority is to ensure business continuity while employees continue to deliver in their area of specialization. As the GCC evolves, technology, automation, and best practices may reshape certain roles. This evolution is intended to create more specialized, value-added roles and expand opportunities for learning, growth, and enterprise-wide impact." },
      { q: "Will my reporting structure change?", a: "Reporting structures may evolve as part of the GCC design. Details specific to each role will be shared through one-on-one interactions and workshops during the transition. Employees may connect with the GCC HR SPOC for any questions." },
      { q: "How does the GCC impact me?", a: "Work will continue as-is in the initial phase. As the GCC starts introducing standardized processes across entities, stronger analytics, automation of routine activities, and deeper specialization, employees will have more space to focus on higher-value work." },
    ],
  },
  {
    id: "working-model",
    title: "Working Model & Relocation",
    description: "Location, work-week structure, and relocation considerations.",
    faqs: [
      { q: "Will I need to relocate?", a: "The Arvind GCC will operate from Ahmedabad. However, moving to the GCC does not automatically mean physical relocation. This applies to both Ahmedabad-based and non-Ahmedabad teams. In some cases, employees may transition to the GCC as part of the new operating model while continuing from their current work location, depending on business and operational requirements. If relocation is required, it will be discussed individually, with adequate notice and appropriate support." },
      { q: "What if I prefer not to move to the GCC?", a: "The transition is driven by how roles and work are structured, and not purely by personal choice. Arvind is committed to handling the process with openness, care, and clear communication. No one will be moved without a detailed conversation, a transparent process, and enough time to prepare. Employees with specific concerns should connect with the GCC HR SPOC." },
      { q: "Will working hours change?", a: "Yes. As part of the transition to Arvind GCC, employees will move to a 5-day work week from Monday to Friday. Standard working hours will be 9:30 AM to 6:30 PM, with flexibility to start up to 60 minutes later while completing the required 9-hour workday. This change is designed to provide greater flexibility and support better work-life balance while ensuring business needs continue to be met." },
    ],
  },
  {
    id: "career-growth",
    title: "Career Growth",
    description: "New pathways, exposure, and long-term development opportunities.",
    faqs: [
      { q: "Will my role evolve over time?", a: "Not immediately. As the GCC matures and moves from stabilization into transformation, roles may be enhanced. Any such changes will be communicated clearly and well in advance." },
      { q: "What new opportunities does the GCC open up?", a: "The GCC can provide broader exposure across businesses, hands-on experience with automation, analytics, and AI-led workflows, cross-functional collaboration, and over time, the possibility to move between the GCC and retained organization as part of structured career progression." },
    ],
  },
  {
    id: "performance-kras",
    title: "Performance & KRAs",
    description: "How ratings, goals, and variable pay will be handled through the transition.",
    faqs: [
      { q: "Will this transition impact my current performance rating?", a: "No. The performance rating for the previous cycle has already been concluded and will remain unaffected by the transition to the GCC. For the ongoing performance cycle, performance will be evaluated based on contributions throughout the year, including both work prior to joining the GCC and contributions within the GCC, to ensure a fair and comprehensive assessment." },
      { q: "Will my goals or KRAs change?", a: "As the transition to GCC progresses, goals and KRAs will be aligned with GCC priorities and ways of working. Some existing goals may continue, while others may be updated to reflect new responsibilities, standardized processes, technology enablement, and enterprise-wide objectives. Managers will discuss these changes and ensure expectations are clear." },
      { q: "How will variable pay be handled during the transition year?", a: "Variable pay for the transition year will be calculated on a pro-rata basis, based on the period of service in the respective organization and business unit during the performance year. Applicable performance outcomes and variable pay plans of each organization will be considered for the corresponding period of service." },
    ],
  },
  {
    id: "comp-benefits",
    title: "Compensation & Benefits",
    description: "Salary, appointment letter, PF, NPS, insurance and other continuity details.",
    faqs: [
      { q: "Will my salary or benefits change?", a: "Salary will not be impacted by the transition. As part of moving to the GCC, employees will transition to the GCC benefits framework, which is designed to provide an enhanced employee experience. Details of applicable benefits will be shared separately." },
      { q: "Will I receive a new appointment letter?", a: "Yes. Since the entity is changing, a new appointment letter will be issued." },
      { q: "Will my gratuity and service continuity be protected?", a: "Yes. Service continuity and gratuity will be protected from the Group Date of Joining." },
      { q: "What happens to my PF and NPS?", a: "PF and NPS are expected to continue as per existing terms. For details relevant to individual cases, employees should reach out to the GCC HR SPOC." },
      { q: "What about existing loans, advances, or car lease?", a: "These are expected to continue as per existing terms. For confirmation on specific cases, employees should connect with the GCC HR SPOC." },
      { q: "Will my Mediclaim and insurance continue?", a: "Coverage is expected to continue as per existing terms. For policy-specific details, employees should connect with the GCC HR SPOC." },
    ],
  },
  {
    id: "relocation-support",
    title: "Relocation Support",
    description: "Support available for employees relocating to Ahmedabad.",
    faqs: [
      { q: "What relocation support will be available?", a: "For employees relocating to Ahmedabad, the GCC offers comprehensive relocation support to ensure a smooth transition. Support may include: temporary accommodation up to 15 days at the joining location; joining travel reimbursement for employee and family as per grade-based domestic travel eligibility; household goods transportation reimbursement based on distance caps; vehicle transportation support for eligible grades; brokerage reimbursement of one month's rent subject to documents; house deposit support as an interest-free advance recovered over 10 monthly instalments; local conveyance support for a limited period based on grade eligibility; and either one pre-joining visit of up to 3 days or one post-joining relocation leave of 3 days (both cannot be availed together). All joining-related expense claims must be submitted within one year from the date of joining." },
      { q: "What should I do to prepare before transitioning?", a: "A clear checklist covering pending reimbursements, tax declarations, leave regularisation, and open workflows will be shared well ahead of the transition date." },
    ],
  },
  {
    id: "onboarding-systems",
    title: "Onboarding, Systems & Access",
    description: "Timelines for credentials, system access, and continuity of tools.",
    faqs: [
      { q: "When will I receive new credentials and system access?", a: "Employees shall receive new credentials and system access on 1 September 2026." },
      { q: "Will my existing systems continue to work?", a: "Yes, in the initial phase. Core ERP and current systems will remain unchanged. If new tools are introduced later, employees will receive adequate training and support." },
    ],
  },
  {
    id: "how-we-work",
    title: "How We Work Together",
    description: "Governance, SLAs and operating rhythms between the GCC and businesses.",
    faqs: [
      { q: "How will the GCC and businesses coordinate on a daily basis?", a: "The GCC and businesses will coordinate through a well-defined governance framework with Service Level Agreements, a clear RACI matrix, and dashboards offering real-time visibility. Operating rhythms will be co-created with business leaders so collaboration feels natural rather than imposed." },
    ],
  },
];

export const journeyStages = [
  { title: "Current State", desc: "Existing business operations and enabling functions continue." },
  { title: "Stabilization", desc: "Ensure business continuity and employee clarity." },
  { title: "Standardization", desc: "Common processes, governance, and operating rhythms." },
  { title: "Automation", desc: "Reduce repetitive tasks through technology and workflow automation." },
  { title: "Analytics", desc: "Use dashboards and insights for better decision-making." },
  { title: "Transformation", desc: "Build scalable, specialized, future-ready capabilities." },
];

export const benefits = [
  { title: "5-Day Work Week", desc: "Monday to Friday for better work-life balance." },
  { title: "Flexible Timings", desc: "Start up to 60 minutes later within a 9-hour workday." },
  { title: "Enhanced Employee Experience", desc: "A modern benefits framework designed for you." },
  { title: "Cross Functional Exposure", desc: "Work across HR, Finance, Procurement, and IT." },
  { title: "Automation & AI Exposure", desc: "Hands-on with modern workflows and AI-led tools." },
  { title: "Career Development", desc: "Structured pathways and specialized growth tracks." },
];

export const hrSpocs = [
  { name: "Manish Upadhyaya", fn: "Talent Acquisition", email: "manish.upadhyaya@arvind.in" },
  { name: "M. Durga Prasanth", fn: "Employee Life Cycle Management", email: "durga.prasanth@arvind.in" },
  { name: "Prashant Sharma", fn: "HR Transformation & Analytics", email: "Prashant.Sharma@arvind.in" },
  { name: "Vinit Shah", fn: "Payroll", email: "Vinit.shah@arvind.in" },
];

export const financeSpocs = [
  { name: "Saurabh Arora / Lalit Chhag", fn: "Accounts Payable", email: "Saurabh.arora@arvind.in,lalit.chhag@arvind.in" },
  { name: "Sandeep Bhatt", fn: "Record to Report", email: "Sandeep.bhatt@arvind.in" },
  { name: "Saurabh Arora", fn: "Treasury", email: "Saurabh.arora@arvind.in" },
  { name: "Mahendra Tank", fn: "Exports Account Receivables", email: "Mahendra.tank@arvind.in" },
  { name: "Jitendra Acharya", fn: "Direct Tax", email: "Jitendra.acharya@arvind.in" },
  { name: "Surendra Zala", fn: "Indirect Tax", email: "surendra.zala@arvind.in" },
];
