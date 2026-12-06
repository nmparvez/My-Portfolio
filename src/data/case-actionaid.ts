// Content for the ActionAid ERP case study page (/work/actionaid-erp).

export const meta = {
  slug: "actionaid-erp",
  tag: "CASE STUDY · ENTERPRISE · MOBILE + WEB",
  title: "Making attendance *trustworthy* for ActionAid.",
  intro:
    "ActionAid Bangladesh had no record of who was working, where, or on leave. I designed an Android app for every employee and a web dashboard for HR that turned phone calls and guesswork into one tracked system.",
  facts: [
    { label: "CLIENT", value: "ActionAid Bangladesh" },
    { label: "ROLE", value: "UX/UI Designer — end to end" },
    { label: "TIMELINE", value: "2025" },
    { label: "PLATFORMS", value: "Android app · Web dashboard" },
  ],
  heroImage: "/projects/actionaid/app-mockup.webp",
};

export const scope = [
  { value: 40, suffix: "+", label: "App screens" },
  { value: 20, suffix: "+", label: "Dashboard screens" },
  { value: 9, suffix: "", label: "Leave types modelled" },
  { value: 3, suffix: "", label: "User groups" },
];

export const beforeAfter = [
  { area: "Attendance", iconBefore: "ClipboardX", iconAfter: "ClipboardCheck", before: "No digital record of check-in or check-out.", after: "Every check-in stored with time, location and a photo." },
  { area: "Duty location", iconBefore: "MapPinOff", iconAfter: "MapPinned", before: "Nobody knew which employee was at which office.", after: "Employees assigned to offices by date; check-in only works inside the area." },
  { area: "Leave", iconBefore: "PhoneCall", iconAfter: "CalendarCheck", before: "Employees phoned or messaged their line manager.", after: "Applied in the app, approved by the manager in one tap, with history." },
  { area: "Leave balance", iconBefore: "Calculator", iconAfter: "ChartPie", before: "HR calculated balances by hand.", after: "Every employee sees their own balance per leave type." },
  { area: "Late arrivals", iconBefore: "Hourglass", iconAfter: "AlarmClockCheck", before: "Found out days later, if at all.", after: "Flagged on the spot, with the reason captured at check-in." },
  { area: "Announcements", iconBefore: "MailQuestionMark", iconAfter: "BellRing", before: "Shared by email or word of mouth.", after: "Typed announcements pushed to every employee's phone." },
];

export const users = [
  {
    who: "Employee",
    where: "Android app · every working day",
    goal: "Check in fast, apply for leave, see my own record.",
    pain: "Had to call a manager for leave; no idea of remaining balance.",
    tint: "#FFF1EA",
  },
  {
    who: "Line manager",
    where: "Same app · Leave Approval module",
    goal: "Approve or reject leave quickly, with context.",
    pain: "Requests scattered across calls and chats.",
    tint: "#EEF3E2",
  },
  {
    who: "HR / Admin",
    where: "Web dashboard",
    goal: "See attendance across offices; manage locations, roles and announcements.",
    pain: "No live picture of the workforce; everything compiled by hand.",
    tint: "#E8EDFF",
  },
];

export const principles = [
  { title: "One action per morning", body: "Home is built around a single big check-in button." },
  { title: "Trust without friction", body: "Location, time and selfie are captured in the same tap." },
  { title: "Context at the decision", body: "Managers see type, days, dates and the attachment on the card." },
  { title: "Same data, different depth", body: "The app shows my record; the dashboard shows everyone's." },
];

export const process = [
  { step: "Requirements", icon: "FileSearch", body: "Mapped how attendance, leave and office assignment really worked with HR and operations." },
  { step: "Rules & flows", icon: "Workflow", body: "Defined check-in rules (area, on time vs late) and the leave approval chain." },
  { step: "Information architecture", icon: "Network", body: "App: Home · Calendar · Modules · Profile. Dashboard: 7 sections." },
  { step: "Every state", icon: "Layers", body: "Designed the blocked, late, pending, approved and rejected paths — not just the happy one." },
  { step: "Design system", icon: "Blocks", body: "One Figma library shared by the app and the dashboard." },
  { step: "Prototype & handoff", icon: "MousePointerClick", body: "Clickable flows for client review, then specs and design QA." },
];

export const appDecisions = [
  { screen: "Home", decision: "One round Check In / Check Out button with live time, date and location; this month's stats as coloured cards.", why: "The daily job is one action; the stats answer \"how am I doing?\" without another screen." },
  { screen: "Outside the assigned area", decision: "Button disabled with the reason, plus a list of eligible areas with map links.", why: "Tells people why it failed and where to go — instead of a dead button." },
  { screen: "Late check-in", decision: "\"Looks like you're late! Could you tell us why?\" before submitting.", why: "Captures the reason while it's known, so HR never has to chase it." },
  { screen: "Calendar", decision: "Month coloured by status: green on time, yellow late, red absent, grey holiday.", why: "A whole month scanned at a glance." },
  { screen: "My Leave", decision: "Balance per type as used / total; male and female leave sets.", why: "Removes the \"how many days do I have?\" call to HR." },
  { screen: "Leave approval", decision: "One card per request with role, office, dates and the attachment preview; approve or reject with confirmation.", why: "Managers decide from the list without opening each request." },
];

export const dashboard = [
  { key: "overview", label: "Overview", image: "/projects/actionaid/dashboard-overview.webp", title: "Who is in today — above the fold", body: "Five KPI cards, an attendance trend, leave requests by type and the latest check-ins with On Time / Late status." },
  { key: "employee", label: "Employees", image: "/projects/actionaid/dashboard-employee.webp", title: "One person among thousands, in seconds", body: "Search, filter by status and office, export, and per-row actions like View Profile or Reset Password." },
  { key: "details", label: "Employee details", image: "/projects/actionaid/dashboard-employee-details.webp", title: "Every answer about one employee", body: "Profile, office, monthly attendance summary and a Leaves tab on one page." },
  { key: "attendance", label: "Attendance", image: "/projects/actionaid/dashboard-attendance.webp", title: "Registers replaced by a filterable table", body: "Filter by designation, department, status, office and date; export straight to payroll." },
  { key: "office", label: "Offices", image: "/projects/actionaid/dashboard-office.webp", title: "Coordinates that power the check-in", body: "Offices by division and district with Google Maps links and latitude / longitude." },
  { key: "office-add", label: "Add office", image: "/projects/actionaid/dashboard-office-add.webp", title: "New locations without a developer", body: "HR adds an office and its coordinates from a side panel; it becomes a valid check-in area." },
];

export const learnings = [
  { title: "Design the blocked path first", body: "\"You can't check in here\" is seen far more often than any chart — it decides whether people trust the system." },
  { title: "Verification should cost nothing", body: "Bundling location, time and selfie into one tap made records trustworthy without adding steps." },
  { title: "Model the real rules", body: "Supporting every ActionAid leave type from day one avoided workarounds and side spreadsheets." },
];
