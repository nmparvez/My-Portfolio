// All homepage content lives here. Edit this file to update the site.

export const profile = {
  name: "Nadim Mahmud Parvez",
  shortName: "Nadim",
  logo: "nadim.",
  role: "AI-first Product Designer",
  // Rotates in the hero pill (first one is shown first and used for screen readers)
  roles: ["Product Designer", "AI-First Designer", "UX Designer", "UI Designer", "UX Researcher", "Workflow Designer", "Interaction Designer"],
  tag: "AI-FIRST PRODUCT DESIGNER (UX/UI) — SAAS, HRMS & ERP",
  email: "hello.nadim.uiux@gmail.com",
  linkedin: "https://www.linkedin.com/in/nadim-mahmud-parvez/",
  cv: "/Nadim_Mahmud_Parvez_CV.pdf",
  intro:
    "4+ years turning complex enterprise workflows into simple products — for ActionAid, BSRM, Edotco and Sheba. Currently the sole product designer at UpscaleBD, using AI to move faster from research to handoff.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nadim-mahmud-parvez/" },
    { label: "Dribbble", href: "#" },
    { label: "Behance", href: "#" },
  ],
};

export const nav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 4, suffix: "+", label: "Years designing products" },
  { value: 50, suffix: "+", label: "Products & modules designed" },
  { value: 4, suffix: "", label: "Industries served" },
  { value: 30, suffix: "×", label: "Faster vendor payments" },
];

export const about = {
  paragraphs: [
    "I’m Nadim — an AI-first Product Designer (UX/UI) with 4+ years of experience designing SaaS and enterprise products for NGO, telecom, manufacturing and HR clients: HRMS, ERP, payroll, procurement, case management and field operations.",
    "I own design end to end — requirement analysis and user research, user flows and information architecture, wireframes, high-fidelity UI, interactive prototypes, then developer handoff and design QA. I work directly with operations managers, PMs and developers, and use AI tools like Claude and ChatGPT to speed up research, iteration and prototyping.",
  ],
  facts: [
    { label: "BASED IN", value: "Rajshahi, Bangladesh" },
    { label: "WORKS", value: "Remote · Hybrid · On-site" },
    { label: "CURRENTLY", value: "UX Designer @ UpscaleBD" },
    { label: "FOCUS", value: "HRMS · ERP · B2B SaaS" },
  ],
};

export const services = [
  { title: "Product design", body: "End-to-end UX/UI for SaaS and enterprise products — from requirement analysis and user flows to polished, build-ready interfaces." },
  { title: "Workflow & IA", body: "Turning multi-step, multi-role processes — approvals, payroll, procurement — into clear flows and information architecture." },
  { title: "UX audits", body: "Usability reviews and interface evaluations that find friction, cut complexity and give teams a clear list of fixes." },
  { title: "Design systems", body: "Consistent, reusable UI components and patterns across modules, so products stay coherent as they grow." },
  { title: "Dashboards & web apps", body: "Responsive admin panels, dashboards and data-heavy screens that stay readable on any device." },
  { title: "Mobile app design", body: "Field-ready mobile experiences — like Power Genie for 18,000+ telecom towers — designed for real-world use." },
];

export type Category = "Enterprise" | "HR SaaS" | "Mobile" | "B2B" | "CMS" | "Web" | "Personal";

export type Project = {
  title: string;
  desc: string;
  year: string;
  tags: string[];
  tint: string;
  /** Filters on the /work page. */
  categories: Category[];
  /** Shown on the homepage "Selected work" grid. */
  featured?: boolean;
  /** Link to a case study page; without it the card shows "Case study soon". */
  href?: string;
  /** Card thumbnail (in /public). Falls back to the screen mock when absent. */
  image?: string;
  imageAlt?: string;
};

const projectList: Project[] = [
  { title: "Ghuri — Travel app", desc: "AI-first travel app concept for Bangladesh: stays, flights, cars and boats planned in one message", year: "2026", tags: ["Concept", "Mobile", "AI"], tint: "#E6ECEA", categories: ["Mobile", "Personal"], href: "/work/ghuri", image: "/projects/ghuri/shot-ai.webp", imageAlt: "Ghuri travel app — home, AI chat and trip plan screens" },
  { title: "attendX — Attendance & Leave", desc: "Location-verified check-in, leave approvals and an HR dashboard — deployed for ActionAid Bangladesh", year: "2025", tags: ["ActionAid Bangladesh", "Attendance", "UX/UI"], tint: "#F7F1F1", categories: ["HR SaaS", "Enterprise", "Mobile"], featured: true, href: "/work/actionaid-erp", image: "/projects/actionaid/app-mockup.webp", imageAlt: "attendX mobile app for ActionAid — splash, log in, Day In and Day Out screens" },
  { title: "ActionAid Payroll System", desc: "Payroll for a distributed NGO workforce — compensation, approvals, disbursement and reconciliation in one flow", year: "2025", tags: ["ActionAid Bangladesh", "Payroll", "Enterprise"], tint: "#E9ECE9", categories: ["Enterprise", "HR SaaS"], featured: true, href: "/work/actionaid-payroll", image: "/projects/actionaid-payroll/cover.webp", imageAlt: "ActionAid Payroll Management System dashboard on a laptop" },
  { title: "ActionAid ERP Suite", desc: "Procurement and ERP modules with multi-step, multi-role approval workflows", year: "2025", tags: ["ActionAid Bangladesh", "ERP", "UX/UI"], tint: "#DCE5E0", categories: ["Enterprise"] },
  { title: "AAB — Case Management System", desc: "Case intake, assignment, tracking and resolution workflows for ActionAid Bangladesh", year: "2025", tags: ["ActionAid Bangladesh", "Case management", "UX/UI"], tint: "#E4ECE6", categories: ["Enterprise"] },
  { title: "Power Genie — Field Ops", desc: "Ride-hailing-style field operations for 18,000+ telecom towers. Vendor payments: 60 days → 2 days.", year: "2025", tags: ["Edotco", "IoT · Field ops", "UX/UI"], tint: "#E2E0EE", categories: ["Enterprise", "Mobile"], featured: true },
  { title: "HRx — HR SaaS", desc: "Redesigned the HR dashboard: one sidebar, a real type scale, spacing and colour system, light + dark", year: "2025", tags: ["UpscaleBD", "HR SaaS", "Redesign"], tint: "#E8F1F8", categories: ["HR SaaS", "Enterprise"], featured: true, href: "/work/hrx", image: "/projects/hrx/card-v3.webp", imageAlt: "Redesigned HRX HR dashboard" },
  { title: "DigiGO — HRMS", desc: "Sheba Platform's HR system: employee app, HR panel and management dashboard. Took it over from MVP to owner", year: "2025", tags: ["Sheba Platform", "HRMS", "Web + Mobile"], tint: "#E9EBF2", categories: ["HR SaaS", "Enterprise", "Mobile"], href: "/work/digigo", image: "/projects/digigo/banner-app.webp", imageAlt: "DigiGO app splash, home and attendance screens" },
  { title: "Dealer Management System — BSRM", desc: "Dealer onboarding, payment tracking and operations workflows", year: "2025", tags: ["BSRM", "B2B", "UX/UI"], tint: "#EFE3D9", categories: ["B2B", "Enterprise"] },
  { title: "Somriddhi LMS", desc: "Course marketplace + LMS with learner app, instructor, corporate and admin workspaces", year: "2026", tags: ["UpscaleBD", "EdTech", "Web + Mobile"], tint: "#1E2532", categories: ["B2B", "Mobile"], href: "/work/somriddhi", image: "/projects/somriddhi/cover.webp", imageAlt: "Somriddhi logo in Bangla script" },
  { title: "Sheba Pulse — Ticket Management", desc: "Ticket management system for Sheba Platform", year: "2025", tags: ["Sheba Platform", "Ticketing", "UX/UI"], tint: "#E8EDFF", categories: ["Enterprise"] },
  { title: "s-Home — Sheba Platform", desc: "s-Home product for Sheba Platform", year: "2025", tags: ["Sheba Platform", "UX/UI"], tint: "#EDE8F7", categories: ["B2B"] },
  { title: "Disbursement System — Sheba Platform", desc: "Disbursement system for Sheba Platform", year: "2025", tags: ["Sheba Platform", "Fintech", "UX/UI"], tint: "#E4EFEA", categories: ["Enterprise"] },
  { title: "Sheba Platform HR & Ops tools", desc: "Bondhu income platform, workforce scheduling and vendor management", year: "2025", tags: ["Sheba Platform", "Internal tools", "UX/UI"], tint: "#EAF0FF", categories: ["HR SaaS", "Enterprise"] },
  { title: "Retail Scape — Sales Management", desc: "Sales management system", year: "2025", tags: ["Sales", "B2B", "UX/UI"], tint: "#F2EEE3", categories: ["B2B", "Enterprise"] },
  { title: "HealthcareX — Personal Healthcare App", desc: "Personal healthcare app", year: "2025", tags: ["Healthcare", "Mobile", "UX/UI"], tint: "#E3EFF2", categories: ["Mobile"] },
  { title: "UpscaleBD — Agency Website", desc: "Website for UpscaleBD, the agency I design for", year: "2025", tags: ["UpscaleBD", "Website", "UI"], tint: "#EEF0F4", categories: ["Web"] },
  { title: "ERP & workflow screens", desc: "ERP and workflow-management screens, responsive dashboards and mobile views", year: "2024", tags: ["MAAC", "ERP", "UX audit"], tint: "#EEF3E2", categories: ["Enterprise"] },
  { title: "CMS & admin platforms", desc: "Content, media, forms, events, donors and e-commerce admin for a US company", year: "2023—24", tags: ["KLwebco", "CMS", "Dashboards"], tint: "#F3EDE4", categories: ["CMS"] },
  { title: "Zahraan — Prayer app", desc: "Location-based prayer times, Quran with audio, mosque finder and expense tracking", year: "2025", tags: ["Personal project", "Mobile", "UI"], tint: "#E6F0F0", categories: ["Mobile", "Personal"] },
];

/** Case studies (projects with a page) always come first, client work before concepts; the rest keep their order below. */
const isConcept = (p: Project) => p.tags.includes("Concept");
export const allProjects: Project[] = [
  ...projectList.filter((p) => p.href && !isConcept(p)),
  ...projectList.filter((p) => p.href && isConcept(p)),
  ...projectList.filter((p) => !p.href),
];

export const projects: Project[] = allProjects.filter((p) => p.featured);

export const categories: ("All" | Category)[] = ["All", "Enterprise", "HR SaaS", "Mobile", "B2B", "CMS", "Web", "Personal"];

export const workplaces = [
  { name: "UpscaleBD Ltd.", meta: "UX DESIGNER · 2025—NOW", body: "Sole product designer for SaaS & enterprise products across NGO, telecom, manufacturing and HR." },
  { name: "ActionAid Bangladesh", meta: "CLIENT · ERP SUITE", body: "ERP, case management, payroll and procurement with multi-role approval workflows." },
  { name: "Edotco", meta: "CLIENT · POWER GENIE", body: "Field-operations platform for 18,000+ telecom towers." },
  { name: "BSRM", meta: "CLIENT · DEALER MANAGEMENT", body: "Dealer onboarding, payment tracking and operations workflows." },
  { name: "Sheba Platform", meta: "CLIENT · HR & OPS TOOLS", body: "Pulse ticketing, Bondhu income platform, scheduling and vendor management." },
  { name: "MAAC", meta: "UX DESIGNER · 2024", body: "ERP and workflow screens, usability reviews and IA rework." },
  { name: "KLwebco", meta: "JUNIOR UX DESIGNER · 2023—24", body: "CMS platforms, dashboards and admin tools for a US-based company." },
  { name: "UI Crafts", meta: "UX DESIGNER INTERN · 2022", body: "Web and mobile interfaces, wireframes and user flows for client projects." },
];

export const experience = [
  { dates: "Jan 2025 — Present", current: true, role: "UX Designer", company: "UpscaleBD Ltd. · Dhaka · Hybrid", body: "Sole UX/Product Designer for SaaS and enterprise products across NGO, telecom, manufacturing and HR — owning design from research to dev handoff. Key work: ActionAid ERP suite, HRx / DigiGO / attendX, Power Genie for Edotco, BSRM DMS and Sheba Platform HR tools. Uses AI tools daily to speed up research, iteration and handoff." },
  { dates: "Oct 2024 — Dec 2024", current: false, role: "UX Designer", company: "Market Access Analytics & Consulting (MAAC) · Remote", body: "Designed ERP and workflow-management screens, responsive dashboards and mobile views. Ran usability reviews and reworked IA and navigation to cut complexity." },
  { dates: "Mar 2023 — Aug 2024", current: false, role: "Junior UX Designer", company: "KLwebco · Dhaka (US company branch)", body: "Designed CMS platforms, dashboards and admin interfaces for content, media, forms, events, donors and e-commerce. Optimised user flows, wireframes and prototypes." },
  { dates: "Jan 2022 — Nov 2022", current: false, role: "UX Designer (Intern)", company: "UI Crafts · Remote", body: "Designed web and mobile interfaces in Figma — wireframes, user flows and responsive layouts — alongside senior designers and developers." },
];

export type SkillPhase = { title: string; blurb: string; icon: "search" | "network" | "pen" | "check"; items: string[] };

// Skills grouped by where they sit in my process. Items starting with "AI" get the dark ✦ chip.
export const skillPhases: SkillPhase[] = [
  { title: "Understand", blurb: "Find out how the work really happens.", icon: "search", items: ["Workflow analysis", "User journey mapping", "UX audit", "AI-assisted research"] },
  { title: "Structure", blurb: "Give complex, multi-role work a clear shape.", icon: "network", items: ["Information architecture", "User flows", "Wireframing", "UI patterns"] },
  { title: "Design", blurb: "Turn the structure into build-ready screens.", icon: "pen", items: ["UX design", "UI design", "Prototyping", "Mobile app design", "Responsive web", "AI prototyping"] },
  { title: "Validate", blurb: "Check it works, then hand it over cleanly.", icon: "check", items: ["Usability reviews", "Design QA", "Developer handoff"] },
];

// Each area maps to real work: EdTech = Somriddhi, Healthcare = HealthcareX, AI & LLM = Ghuri,
// FinTech = payroll + Sheba disbursement, E-commerce + Logistics = stated by Nadim, Field ops = Power Genie, Travel = Ghuri, Sales = Retail Scape, Ticketing = Sheba Pulse.
export const productAreas = [
  "HRMS", "EdTech", "ERP", "Healthcare", "Payroll", "AI & LLM apps", "Procurement", "FinTech", "Case management",
  "Field operations", "Dealer management", "Travel", "CMS", "Sales management", "SaaS dashboards", "Ticketing",
  "Attendance & leave", "E-commerce", "B2B & B2C", "Logistics",
];

// Tool logos live in /public/logos (exported from the Figma "Logos" frame).
export const tools: { name: string; logo: string }[] = [
  { name: "Claude", logo: "/logos/claude.svg" },
  { name: "ChatGPT", logo: "/logos/chatgpt.svg" },
  { name: "Figma", logo: "/logos/figma.svg" },
  { name: "Framer", logo: "/logos/framer.svg" },
  { name: "GitHub", logo: "/logos/github.svg" },
  { name: "Vercel", logo: "/logos/vercel.png" },
  { name: "Photoshop", logo: "/logos/photoshop.svg" },
  { name: "Illustrator", logo: "/logos/illustrator.svg" },
];

export const process = [
  { title: "Research", body: "Requirement analysis, stakeholder talks and user research." },
  { title: "Structure", body: "User flows, information architecture and multi-role approval logic." },
  { title: "Design", body: "Wireframes → high-fidelity UI → interactive prototypes." },
  { title: "Ship", body: "Developer handoff, design QA and usability reviews." },
];

export const education = {
  degree: "Bachelor of Social Science (Political Science)",
  school: "National University, Bangladesh",
  status: "Currently pursuing",
  training: [
    { title: "User Psychology", by: "Uxcel" },
    { title: "Advanced UX Design", by: "Learn UI/UX with Tahmid Hasan" },
    { title: "UX/UI Design for Mobile & Web (incl. HTML/CSS)", by: "Udemy" },
  ],
};
