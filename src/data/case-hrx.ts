// HRX — HR Dashboard redesign. Edit text here; the page reads from this file.
// Scope: the HR web dashboard only. Demo content in the old screens (names, numbers) is not discussed.

const IMG = "/projects/hrx";

export const blue = "#1B71AE";

export const meta = {
  tag: "CASE STUDY · HR SAAS · DASHBOARD REDESIGN",
  title: "Same HR product, *finally* easy to read.",
  intro:
    "HRX is UpscaleBD's HR platform for companies with many offices. I inherited its HR dashboard: three layers of navigation, four fonts, no design system and colour chosen screen by screen. I redesigned the dashboard on a proper foundation: one sidebar, one type scale, a spacing grid and a colour system with a light and a dark theme.",
  facts: [
    { label: "CLIENT", value: "UpscaleBD" },
    { label: "SCOPE", value: "HR web dashboard" },
    { label: "MY ROLE", value: "Redesign, sole designer" },
    { label: "STATUS", value: "Redesign in progress" },
  ],
  cover: `${IMG}/cover.webp`,
  heroBefore: `${IMG}/hero-before.webp`,
  heroAfter: `${IMG}/hero-after-v2.webp`,
  before: `${IMG}/old-dashboard.webp`,
  after: `${IMG}/v2-light.webp`,
};

/** What was wrong, at the level of the system, not the content. */
export const problems = [
  { icon: "Network", title: "Three layers of navigation", body: "An icon rail, a pill bar and tabs, all changing the page. Users couldn't tell which one they were in." },
  { icon: "Type", title: "Four fonts, twelve sizes", body: "Lato, Poppins, Inter and Verdana, with sizes like 14.83 and 21.19 left over from scaled frames." },
  { icon: "Layers", title: "No hierarchy", body: "Nine of ten text layers were pure white on navy. Titles, labels and values all shouted at the same volume." },
  { icon: "Ruler", title: "Spacing by eye", body: "46 different spacing values, many of them fractional: 3.6, 6.8, 11.7, 15.8, 25.4…" },
  { icon: "Palette", title: "Colour without rules", body: "Teal for buttons, active tabs and good news alike; brown, gold and pink in charts with no meaning." },
  { icon: "Blocks", title: "No design system", body: "None of the text used a style and under 2% of layers were components, so every screen drifted." },
];

/** Old navigation, as it was on screen. */
export const oldNav = {
  rail: ["Employee", "Applicants", "Control Panel"],
  pills: ["Dashboard", "Attendance", "Leave", "Payroll", "System & Analytics", "Onboard Management", "More"],
  tabs: ["Summary", "Organization Diagram", "Employee Directory", "Announcement", "Subscriptions"],
};

/** New sidebar. */
export const newNav = [
  { name: "Dashboard", icon: "LayoutGrid" },
  { name: "Employee", icon: "Users", children: ["Directory", "Onboarding", "Offboarding"] },
  { name: "Attendance", icon: "CalendarCheck", children: ["Overview", "Shift & Roster", "Geo Fencing", "Worktime Report"] },
  { name: "Leave", icon: "Plane", children: ["Requests", "Calendar", "Configuration"] },
  { name: "Payroll", icon: "Wallet", children: ["Salary sheet", "Structure & grade", "Tax"] },
  { name: "Finance", icon: "Receipt", children: ["Expense", "Fund", "Loan"] },
  { name: "Workspace", icon: "Building2", children: ["Visit", "Meeting rooms"] },
  { name: "Settings", icon: "Settings", children: ["Company profile", "Departments"] },
];

export const typeBefore = {
  fonts: ["Lato", "Poppins", "Inter", "Verdana"],
  sizes: [12, 13, 14, 14.83, 16, 16.95, 18, 20, 21.19, 24, 25, 30],
  weights: ["Regular", "Medium", "SemiBold", "Bold", "Black"],
};

export const typeAfter = {
  fonts: ["Inter", "Roboto"],
  scale: [
    { name: "Page title", size: 28, weight: 600 },
    { name: "Section title", size: 18, weight: 600 },
    { name: "KPI value", size: 26, weight: 600 },
    { name: "Body", size: 14, weight: 400 },
    { name: "Label", size: 12, weight: 500 },
  ],
  weights: ["Regular", "Medium", "Semi Bold"],
};

export const spacing = {
  before: [0, 3.6, 4, 5, 6, 6.6, 7, 7.1, 8, 8.3, 8.5, 9, 10, 12, 12.7, 13, 16, 17, 18, 20, 21, 24, 25, 25.4, 30, 32, 34, 37, 39, 40, 43, 51, 56, 58, 71, 78, 89],
  after: [2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32],
  radiiBefore: [4, 6.8, 8, 12, 12.7, 15, 15.1, 16, 25.1, 30, 35, 65],
  radiiAfter: [2, 4, 5, 6, 8, 10, 12],
};

export const colors = {
  before: [
    { hex: "#0F172A", role: "Page background" },
    { hex: "#1E293B", role: "Cards" },
    { hex: "#FFFFFF", role: "Almost all text" },
    { hex: "#00C6AE", role: "Buttons, active tabs, positive" },
    { hex: "#0BB449", role: "Status chips" },
    { hex: "#2CA2C1", role: "Chart line" },
    { hex: "#BF9513", role: "Chart area" },
    { hex: "#954A00", role: "Chart area" },
    { hex: "#FF255C", role: "Notification dot" },
    { hex: "#444444", role: "Muted text" },
  ],
  after: {
    neutral: [
      { hex: "#2D3643", role: "Headings" },
      { hex: "#3D4A5C", role: "Body text" },
      { hex: "#5E718D", role: "Secondary text" },
      { hex: "#8897AE", role: "Hints, axis" },
      { hex: "#F0F3F9", role: "Page background" },
      { hex: "#FFFFFF", role: "Cards" },
    ],
    brand: [{ hex: "#1B71AE", role: "Primary actions, active nav" }],
    semantic: [
      { hex: "#11A75C", role: "Success, on time" },
      { hex: "#FC8E28", role: "Warning, late" },
      { hex: "#FF574D", role: "Error, absent" },
      { hex: "#4A72FF", role: "Info, on leave" },
    ],
  },
  textShareBefore: 89, // % of text layers in pure white
};

export const system = [
  { label: "Text on a style", before: 0, after: 86, unit: "%" },
  { label: "Layers that are components", before: 2, after: 10, unit: "%" },
  { label: "Layout using auto layout", before: 83, after: 92, unit: "%" },
];

export const decisions = [
  { icon: "PanelLeft", title: "One sidebar", body: "Every module in one place, grouped by job. Tabs only inside a module, never as a second navigation." },
  { icon: "ListChecks", title: "Action first", body: "The dashboard opens on what needs HR today: pending payroll, approvals, settlements, who's on leave." },
  { icon: "SunMoon", title: "Light, with a dark twin", body: "Light by default for long working days, and a dark theme built from the same tokens." },
  { icon: "Type", title: "Three greys of text", body: "Headings, body and hints each get their own grey, so hierarchy comes from contrast, not size alone." },
  { icon: "Ruler", title: "A tight spacing scale", body: "Half as many spacing values, all whole numbers, most of them 4, 8, 12 and 20. Cards line up without measuring." },
  { icon: "Palette", title: "Colour with a job", body: "Blue means act. Green, orange, red and blue mean on time, late, absent and on leave, everywhere." },
];

export const screens = [
  { key: "dashboard", label: "Dashboard", image: `${IMG}/v2-light.webp`, title: "The HR home", body: "KPIs with context, payroll trend, an action center and who's on leave today." },
  { key: "attendance", label: "Attendance", image: `${IMG}/v2-attendance.webp`, title: "Attendance overview", body: "Rate, trend, pending corrections and a filterable list on one page." },
  { key: "shift", label: "Shift & roster", image: `${IMG}/v2-shift.webp`, title: "Shift & roster", body: "Who works when, across offices." },
  { key: "leave", label: "Leave", image: `${IMG}/v2-leave.webp`, title: "Leave requests", body: "Requests and balances with clear status colours." },
  { key: "expense", label: "Expense", image: `${IMG}/v2-expense.webp`, title: "Expense management", body: "Spend by type, pending approvals and trends." },
  { key: "fund", label: "Fund", image: `${IMG}/v2-fund.webp`, title: "Fund management", body: "Fund accounts, join requests and loans." },
  { key: "settings", label: "Settings", image: `${IMG}/v2-settings.webp`, title: "Company profile", body: "Settings in the same sidebar, not a separate panel." },
];

export const next = [
  "Bring the remaining modules onto the new system",
  "Move colour styles to variables so themes switch from one place",
  "Settle on one body font across the product",
];
