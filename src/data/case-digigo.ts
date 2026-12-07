// DigiGO HRMS (Sheba Platform) — case study content. Edit text here; the page reads from this file.

const IMG = "/projects/digigo";

export const orange = "#F15A29";
export const navy = "#1D2A5B";

export const meta = {
  tag: "CASE STUDY · HRMS · SHEBA PLATFORM",
  title: "Taking over a live HR product, *one module* at a time.",
  intro:
    "DigiGO is Sheba Platform's HR management system: a mobile app for employees, a web panel for HR and a dashboard for management. Rakib vai, the senior designer, had already shipped a solid MVP when I joined as the second designer in 2025. Over the year I took the product over from him, module by module.",
  cover: `${IMG}/banner-app.webp`,
  facts: [
    { label: "CLIENT", value: "Sheba Platform" },
    { label: "YEAR", value: "2025" },
    { label: "MY ROLE", value: "Second designer → owner" },
    { label: "PLATFORMS", value: "Android · iOS · Web" },
  ],
};

export const scale = [
  { value: 170, suffix: "+", label: "App screens", body: "Employee app on Android and iOS." },
  { value: 330, suffix: "+", label: "HR panel screens", body: "Web panel for HR and admins." },
  { value: 96, suffix: "", label: "Management screens", body: "A separate view for leadership." },
  { value: 3, suffix: "", label: "KPI levels", body: "Company, cultural and individual." },
];

/** Who built what. "mvp" = Rakib vai's MVP, "mine" = what I designed after taking over. */
export const modules = [
  { name: "Login & onboarding", by: "mvp", where: "App" },
  { name: "Home", by: "mvp", where: "App" },
  { name: "Check-in / out", by: "mvp", where: "App" },
  { name: "Leave", by: "mvp", where: "App + Web" },
  { name: "Visit", by: "mvp", where: "App + Web" },
  { name: "Expense v1", by: "mvp", where: "App + Web" },
  { name: "Approvals", by: "mvp", where: "App" },
  { name: "Phonebook & notices", by: "mvp", where: "App" },
  { name: "Support tickets", by: "mvp", where: "App + Web" },
  { name: "HR dashboard v0.1", by: "mvp", where: "Web" },
  { name: "Employee tracking", by: "mvp", where: "Web" },
  { name: "Design QA", by: "mine", where: "App" },
  { name: "App Store assets", by: "mine", where: "Stores" },
  { name: "Management dashboard", by: "mine", where: "Web" },
  { name: "KPI & appraisal", by: "mine", where: "Web" },
  { name: "Recruitment", by: "mine", where: "Web" },
  { name: "Payroll & bKash pay-out", by: "mine", where: "Web" },
  { name: "Approval matrix", by: "mine", where: "Web" },
  { name: "Expense 2.0", by: "mine", where: "App + Web" },
  { name: "Shifts & flexi hours", by: "mine", where: "Web" },
  { name: "Dashboard & app refresh", by: "mine", where: "App + Web" },
];

export const handover = [
  { step: "01", title: "Learn the MVP", body: "Rakib vai walked me through the app, the HR panel and his components. I redrew small screens in his style until my work was hard to tell from his." },
  { step: "02", title: "Own the gaps", body: "I took the work around the edges first: design QA against the real app, App Store screenshots and icons, edge-case states." },
  { step: "03", title: "Own whole modules", body: "Then full modules from scratch: KPI, recruitment, payroll, expense 2.0, the approval matrix and the management dashboard." },
  { step: "04", title: "Own the product", body: "By the end of 2025 new requests came to me first, with Rakib vai still there for advice and review." },
];

export const mentor = {
  quote: "Working next to Rakib vai taught me things I would never have learned designing alone.",
  body: "Rakib vai was my senior designer on DigiGO. From the day I joined I worked with his advice and direction, and on harder problems I often took ideas and solutions from him and built on them. Much of how I approach enterprise products today comes from those reviews and conversations.",
  ways: [
    { label: "ADVICE", body: "Reviews of my screens before they went to developers." },
    { label: "DIRECTION", body: "Which module to take next, and where the product was heading." },
    { label: "IDEAS & SOLUTIONS", body: "On the hardest flows, his starting idea that I then designed out in full." },
  ],
};

export const challenges = [
  {
    icon: "Layers",
    problem: "Joining a product that was already live",
    detail: "500+ screens, real users, and a design language I didn't create. Every new screen had to look like it had always been there.",
    solution: "I reused Rakib vai's sidebar, top bar, tables and cards instead of inventing my own. New patterns only came in when a module truly needed one, and I showed him before using it.",
  },
  {
    icon: "Bug",
    problem: "The built app didn't match the design",
    detail: "Gaps, paddings, popups and the notification badge drifted in the production app.",
    solution: "I set up a design QA page: design on the left, the real APK on the right, every mismatch boxed in red with a note in Bangla, so developers could fix it without a meeting.",
  },
  {
    icon: "GitBranch",
    problem: "KPI had three owners and six hand-offs",
    detail: "Admin, line manager and employee each own a different KPI type, and the approval passes between them six times.",
    solution: "I mapped the chain before drawing any screen, then gave every state its own screen: draft, pending approval, open for individual KPI, approved. Each hand-off ends with a clear confirmation.",
  },
  {
    icon: "Receipt",
    problem: "Expense rules kept multiplying",
    detail: "Late claims, advances by time period or by event, monthly limits, TA/DA and settlements that came in equal or less.",
    solution: "Expense 2.0 asks one question first: what kind of expense is this? Each mode then shows only its own fields, and settlement shows the gap between advance and spend.",
  },
  {
    icon: "Building2",
    problem: "One HRMS, many Sheba businesses",
    detail: "sManager, Sheba Pulse, sHome, Bondhu and DigiGO itself share one system, but each has its own approvers.",
    solution: "An approval matrix by business unit and department. Admins set who approves what once, instead of per request.",
  },
  {
    icon: "Wallet",
    problem: "Paying salaries straight to bKash",
    detail: "Money leaves the company in one click, so mistakes are expensive.",
    solution: "Salary components must add up to 100% before saving, and every pay-out goes through account number, OTP and PIN steps, with a reject-with-feedback path for HR.",
  },
];

/** KPI approval chain, as noted in the Figma file: Admin → Line Manager → Admin → Employee → Line Manager → Admin = Achievement. */
export const kpiChain = [
  { who: "Admin", tint: "#FDE7DF", does: "Opens the KPI cycle and sets the Company KPI for each department." },
  { who: "Line Manager", tint: "#E3E8F7", does: "Adds the Cultural KPI for the team and sends it back." },
  { who: "Admin", tint: "#FDE7DF", does: "Approves the setup and opens it for individual KPIs." },
  { who: "Employee", tint: "#E5F4EA", does: "Writes their own Individual KPI and self-appraisal." },
  { who: "Line Manager", tint: "#E3E8F7", does: "Reviews, comments and rates each KPI." },
  { who: "Admin", tint: "#FDE7DF", does: "Consolidates the rating. The cycle ends as an achievement." },
];

export const qaPins = [
  { n: 1, x: 6, y: 62.5, w: 92, h: 10, en: "Too much space between the paragraphs.", bn: "প্যারাগ্রাপের মাঝে গ্যাপ বেশী" },
  { n: 2, x: 4.5, y: 77, w: 92, h: 10, en: "The two buttons sit too close together.", bn: "বাটনের মাঝে গ্যাপ বেশী নাই" },
  { n: 3, x: 0, y: 86.5, w: 100, h: 13.5, en: "The popup sits in the wrong place over the nav bar.", bn: "পপাপ এর পজিসনে সমস্যা" },
];

export const attendanceModes = [
  { key: "wifi", icon: "Wifi", name: "Office Wi-Fi", how: "Check-in works only on the office network." },
  { key: "location", icon: "MapPin", name: "Location", how: "Check-in works only inside the office area, with a selfie." },
  { key: "remote", icon: "House", name: "Remote", how: "For approved work-from-home days." },
  { key: "device", icon: "Smartphone", name: "Device", how: "Attendance comes from the office device." },
  { key: "manual", icon: "PenLine", name: "Manual", how: "HR adds it by hand, with a reason, as a last resort." },
];

export const expenseModes = [
  { key: "late", label: "Late expense", steps: ["Pick the past date", "Add receipt and reason", "Line manager approves"], note: "For costs claimed after the deadline." },
  { key: "time", label: "Advance · time based", steps: ["Choose the time period", "Request the advance", "Spend and add receipts", "Settle: equal or less"], note: "Money up front for a period, settled at the end." },
  { key: "event", label: "Advance · event", steps: ["Name the event", "Check the monthly limit", "Request the advance", "Settle after the event"], note: "Money up front for one event, inside a monthly limit." },
  { key: "tada", label: "TA / DA", steps: ["Create a travel request", "Add trip days and allowance", "Approval matrix routes it"], note: "Travel and daily allowance by grade." },
];

export const screens = [
  { key: "dashboard", label: "Dashboard refresh", image: `${IMG}/banner-dashboard.webp`, title: "A calmer HR dashboard", body: "Four numbers that matter, attendance over time and who's in, instead of a wall of equal cards." },
  { key: "mvp", label: "MVP dashboard", image: `${IMG}/dashboard-mvp.webp`, title: "Where it started", body: "Rakib vai's MVP dashboard: every number in its own card. Solid, and the base for everything after." },
  { key: "kpi", label: "KPI setup", image: `${IMG}/kpi-setup.webp`, title: "Opening a KPI cycle", body: "Departments, due dates, KPI types, weightage and five target levels in one form." },
  { key: "recruitment", label: "Recruitment", image: `${IMG}/recruitment.webp`, title: "Hiring inside the HRMS", body: "Job posts, CV vault, assessments, interviews and offer letters." },
  { key: "expense", label: "Expense 2.0", image: `${IMG}/expense.webp`, title: "Expenses by type", body: "Groups, advances, allowances and settlement in one place." },
  { key: "approval", label: "Approval matrix", image: `${IMG}/approval-matrix.webp`, title: "Who approves what", body: "Approvers set once per business unit and department." },
  { key: "shift", label: "Shift calendar", image: `${IMG}/shift-calendar.webp`, title: "Fixed shifts and flexi hours", body: "Who works when, at a glance." },
];

export const learned = [
  "Inheriting a product is a design skill: match first, improve second.",
  "A design isn't done until the built app matches it. QA is part of the job.",
  "Map the hand-offs before the screens. Complex modules are mostly about who acts next.",
];
