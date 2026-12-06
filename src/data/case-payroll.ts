// Content for the ActionAid Payroll Management System case study (/work/actionaid-payroll).
// Source: Nadim's Figma case study frame "Enterprise Payroll Management System — ActionAid Bangladesh".

export const meta = {
  tag: "CASE STUDY · ENTERPRISE WEB APP · ACTIONAID BANGLADESH",
  title: "Turning payroll chaos into a *calm* monthly ritual.",
  intro:
    "ActionAid Bangladesh ran payroll for a large, distributed workforce on spreadsheets and email approvals. I redesigned it as one dependable platform — employee data, compensation, approvals, disbursement and reconciliation in a single, structured flow.",
  facts: [
    { label: "CLIENT", value: "ActionAid Bangladesh" },
    { label: "ROLE", value: "Product Designer — end to end" },
    { label: "PLATFORM", value: "Enterprise web app, desktop-first" },
    { label: "TYPE", value: "Client product · NGO ERP" },
  ],
  cover: "/projects/actionaid-payroll/cover.webp",
};

export const overview = [
  { label: "PROBLEM", body: "Fragmented payroll operations across departments.", icon: "Shuffle" },
  { label: "GOAL", body: "Unify every step into a single, accurate system.", icon: "Target" },
  { label: "USERS", body: "HR, Finance, Payroll officers, Managers and Employees.", icon: "Users" },
];

export const painPoints = [
  { title: "Manual payroll processing", body: "Every cycle relied on manual entry, cross-checks and email approvals — days of coordination.", icon: "Keyboard", tint: "#FFF4D6", tilt: -3 },
  { title: "Spreadsheet dependency", body: "Critical calculations lived in fragile spreadsheets, prone to formula errors and version drift.", icon: "Sheet", tint: "#E3F4EF", tilt: 2.5 },
  { title: "Complex approval workflow", body: "Approvals crossed HR, Finance and department heads with no view of blockers or delays.", icon: "GitFork", tint: "#FDE7E4", tilt: -1.5 },
  { title: "Salary calculation errors", body: "Taxes, benefits and deductions computed by hand led to recurring correction cycles.", icon: "Calculator", tint: "#E8EDFF", tilt: 3 },
  { title: "Poor transparency", body: "Employees and managers had no clear window into payroll status, history or breakdowns.", icon: "EyeOff", tint: "#F1E9FB", tilt: -2.5 },
  { title: "Limited reporting", body: "Reports were compiled by hand — audits were stressful and forecasting nearly impossible.", icon: "FileChartColumn", tint: "#FFEAD9", tilt: 1.5 },
];

export const goals = {
  business: ["Reduce payroll processing time", "Improve payroll accuracy", "Reduce manual effort", "Improve audit readiness"],
  user: ["Faster approvals", "Better transparency", "Simpler HR operations", "A scalable enterprise architecture"],
};

export const personas = [
  { name: "HR Executive", initials: "HR", tint: "#E3F4EF", does: "Owns the employee lifecycle, compensation setup and policy compliance.", wants: "Run cycles without errors and cut reconciliation effort.", pain: "Repetitive manual work and last-minute corrections." },
  { name: "Payroll Officer", initials: "PO", tint: "#FFF4D6", does: "Processes monthly payroll, deductions and disbursement files.", wants: "Accurate, on-time payroll with full traceability.", pain: "Spreadsheet errors and unclear approval status." },
  { name: "Finance Manager", initials: "FM", tint: "#E8EDFF", does: "Approves disbursement and reconciles ledgers.", wants: "Clean audit trails and predictable cash outflows.", pain: "Missing documentation and fragmented reports." },
  { name: "Department Manager", initials: "DM", tint: "#F1E9FB", does: "Approves timesheets, bonuses and adjustments for the team.", wants: "Quick, contextual approvals from anywhere.", pain: "Long approval chains with no visibility." },
  { name: "Employee", initials: "EM", tint: "#FDE7E4", does: "Reviews payslips, benefits and personal information.", wants: "See where the salary went and access history easily.", pain: "Delayed payslips and opaque deductions." },
];

export const research = [
  { title: "Pain points", tint: "#FFF1A8", notes: ["Manual data entry", "Version-drift in spreadsheets", "Opaque approval status"] },
  { title: "Opportunities", tint: "#C9F0E2", notes: ["Unified data model", "Automation of recurring tasks", "Real-time approval visibility"] },
  { title: "User needs", tint: "#D6E2FF", notes: ["Clarity on payroll status", "Quick approvals in context", "Trusted, accurate payslips"] },
  { title: "Business needs", tint: "#FFD9D2", notes: ["Audit-ready reporting", "Scalable workflows", "Compliance & governance"] },
];

export const pipeline = [
  { step: "Generate", body: "Pick the month; the system builds payroll for every active employee from compensation rules.", icon: "Sparkles" },
  { step: "Validate", body: "Automatic checks flag missing data, allocation errors and unusual changes before anyone reviews.", icon: "ShieldCheck" },
  { step: "Review", body: "Payroll officers review totals, exceptions and month-on-month changes in one place.", icon: "ScanSearch" },
  { step: "Approval", body: "HR, Finance and department heads approve in sequence — everyone sees who is holding it.", icon: "Stamp" },
  { step: "Lock", body: "Approved payroll is locked so nothing changes after sign-off; every edit is traceable.", icon: "Lock" },
  { step: "Disbursement", body: "Bank files are generated and transfers matched back in Salary Reconciliation.", icon: "Banknote" },
  { step: "Reports", body: "Payroll, tax, PF, gratuity, budget and audit reports — generated, not compiled.", icon: "FileChartColumn" },
];

export const principles = [
  { title: "Reduce clicks", body: "Common tasks in three interactions or fewer.", icon: "MousePointerClick" },
  { title: "Consistency", body: "One set of patterns across every workspace.", icon: "Copy" },
  { title: "Accessibility", body: "WCAG-informed colour, motion and focus states.", icon: "Accessibility" },
  { title: "Enterprise scalability", body: "Patterns that hold from 100 to 10,000 employees.", icon: "Building2" },
  { title: "Data-first design", body: "Tables, filters and inputs treated as first-class UI.", icon: "Table" },
  { title: "Audit-friendly UX", body: "Every action traceable, timestamped and exportable.", icon: "History" },
];

export const designSystem = {
  primary: "#0A8475",
  spacing: [4, 8, 12, 16, 24, 32, 40, 48, 56, 68],
  type: [
    { name: "Heading 1", spec: "Inter · Bold · 48", size: 48, weight: 700 },
    { name: "Heading 2", spec: "Inter · Bold · 40", size: 40, weight: 700 },
    { name: "Heading 3", spec: "Inter · Bold · 32", size: 32, weight: 700 },
    { name: "Heading 4", spec: "Inter · Semi-bold · 24", size: 24, weight: 600 },
    { name: "Paragraph", spec: "Inter · Regular · 16", size: 16, weight: 400 },
    { name: "Label", spec: "Inter · 500 · 12", size: 12, weight: 500 },
  ],
  badges: [
    { label: "Primary", bg: "#E3F4EF", fg: "#0A8475" },
    { label: "Neutral", bg: "#F1F1EE", fg: "#555555" },
    { label: "Success", bg: "#E9F7EE", fg: "#15803D" },
    { label: "Warning", bg: "#FEF3C7", fg: "#92400E" },
    { label: "Error", bg: "#FDE8E8", fg: "#B42318" },
  ],
};

export const screens = [
  { key: "dashboard", label: "Dashboard", image: "/projects/actionaid-payroll/dashboard.webp", title: "The command centre", body: "Payroll status, upcoming cycles, pending approvals and quick actions at a glance — \"7 pending approvals, payroll closes in 2 days\"." },
  { key: "employees", label: "Employees", image: "/projects/actionaid-payroll/employees.webp", title: "One source of truth for people", body: "Profiles, roles, compensation history and lifecycle events, with bulk import and filters by department, type and status." },
  { key: "compensation", label: "Compensation", image: "/projects/actionaid-payroll/compensation.webp", title: "Grades, not guesswork", body: "Salary grades, allowances and deductions configured once and reused by every payroll run." },
  { key: "reconciliation", label: "Reconciliation", image: "/projects/actionaid-payroll/reconciliation.webp", title: "Every taka accounted for", body: "Payroll matched against bank transfers; mismatches surface for manual review with the exact difference." },
  { key: "project", label: "Project charge-out", image: "/projects/actionaid-payroll/create-project.webp", title: "Salaries split across donor projects", body: "Assign employees to projects with core / project percentages and a validation summary that catches allocation errors." },
];

export const impact = [
  { value: 98, label: "Payroll accuracy", body: "Automated calculations eliminate spreadsheet errors." },
  { value: 65, label: "Faster processing", body: "End-to-end cycle time reduced significantly." },
  { value: 80, label: "Less manual work", body: "Bulk actions replace hundreds of manual steps." },
  { value: 40, label: "Faster approvals", body: "Contextual approvals reduce back-and-forth." },
];
