// Somriddhi LMS — case study content. Edit text here; the page reads from this file.

const IMG = "/projects/somriddhi";

export const meta = {
  tag: "CASE STUDY · LMS + MARKETPLACE · WEB + MOBILE",
  title: "One learning platform, *five* very different users.",
  intro:
    "Somriddhi (সমৃদ্ধি, \"prosperity\") is a learning platform built for UpscaleBD. People buy courses for themselves, instructors sell them, and companies use it to train their staff. I redesigned the whole thing: the public website, the learner app and three dashboards.",
  cover: `${IMG}/cover.webp`,
  facts: [
    { label: "CLIENT", value: "UpscaleBD" },
    { label: "TIMELINE", value: "Jan 2026" },
    { label: "MY ROLE", value: "Product / UX designer" },
    { label: "PLATFORMS", value: "Web · Android · iOS" },
  ],
};

export const overview = [
  { icon: "Layers", label: "THE PRODUCT", body: "A course marketplace and an LMS in one product." },
  { icon: "Users", label: "THE PEOPLE", body: "Learners, instructors, company admins, employees and the platform team." },
  { icon: "Blocks", label: "THE WORK", body: "300+ screens on one shared design system." },
];

/** The five old panels, drawn messy on purpose. */
export const oldPanels = [
  { name: "Admin", note: "Marketplace, sales, HR matrix…", tint: "#F4E1D8", x: 4, y: 10, r: -7 },
  { name: "Organization / B2B", note: "Organization learners", tint: "#E1E8F4", x: 30, y: 2, r: 4 },
  { name: "B2B Student", note: "Its own nav", tint: "#EFE6D2", x: 56, y: 14, r: -3 },
  { name: "Teacher / B2C", note: "Quizzes hidden away", tint: "#E3EEE5", x: 14, y: 50, r: 5 },
  { name: "B2C Student", note: "Unclear checkout", tint: "#EDE3F1", x: 46, y: 52, r: -6 },
];

export const workspaces = [
  { name: "Learner", sub: "Web + mobile app", icon: "GraduationCap" },
  { name: "Instructor", sub: "Build, publish, earn", icon: "Presentation" },
  { name: "Corporate B2B", sub: "Train employees", icon: "Building2" },
  { name: "Product admin", sub: "Run the marketplace", icon: "ShieldCheck" },
];

export const painPoints = [
  { icon: "ShoppingCart", title: "Buying a course was unclear", body: "Learners couldn't tell what they were paying for, or where the purchase went.", tint: "#FDEDD7", tilt: -2 },
  { icon: "Video", title: "Live or recorded? Nobody knew", body: "Courses showed no student details and never said whether a class was pre-recorded or live, or where it happened.", tint: "#E9EFF6", tilt: 1.5 },
  { icon: "ClipboardX", title: "Quizzes were hard to set up", body: "Quiz information and meeting creation were buried deep in the teacher panel.", tint: "#F9D6AF", tilt: -1 },
  { icon: "Shuffle", title: "Two business models, tangled", body: "Company learning and personal learning ran through the same flows, so neither fitted well.", tint: "#F0F3F9", tilt: 2 },
  { icon: "Copy", title: "Five panels, five styles", body: "Every panel was built from scratch. A fix in one place never reached the others.", tint: "#FEF7EE", tilt: -1.5 },
];

export const goals = {
  business: [
    "Grow B2C course sales",
    "Sell Somriddhi to companies",
    "Bring in more good instructors",
    "One view of the whole platform",
  ],
  user: [
    "Know what a course includes before paying",
    "Pick up where I left off, on any device",
    "Publish a course without technical help",
    "See who's behind on training and act",
  ],
};

export const roles = [
  {
    key: "learner",
    name: "Learner",
    initials: "LR",
    tint: "#FDEDD7",
    where: "Website + mobile app",
    image: `${IMG}/landing-after-top.webp`,
    menu: ["Home", "Discover", "My learning", "Wishlist & cart", "Certificates"],
    needs: "Find a course, know exactly what's inside, pay without doubt, learn on any device and get a certificate.",
  },
  {
    key: "instructor",
    name: "Instructor",
    initials: "IN",
    tint: "#E3EEE5",
    where: "Instructor dashboard",
    image: `${IMG}/instructor-dashboard.webp`,
    menu: ["Dashboard", "My courses", "Course builder", "Quiz management", "Earnings"],
    needs: "Build and publish a course without technical help, track learners and earnings, withdraw money.",
  },
  {
    key: "corporate",
    name: "Corporate admin",
    initials: "CA",
    tint: "#E1E8F4",
    where: "B2B dashboard",
    image: `${IMG}/b2b-dashboard.webp`,
    menu: ["Employees", "Groups", "Courses", "Evaluation", "Billing"],
    needs: "Add employees, assign courses to groups, set quizzes and assignments, see team performance.",
  },
  {
    key: "admin",
    name: "Product admin",
    initials: "PA",
    tint: "#EDE3F1",
    where: "Platform dashboard",
    image: `${IMG}/admin-dashboard.webp`,
    menu: ["Learners", "Instructors", "Courses", "Categories", "Revenue"],
    needs: "Approve courses, manage people and categories, and watch B2C and B2B revenue side by side.",
  },
];

/** "Before you pay" questions → where the course page answers them (fractions of the page image). */
export const payQuestions = [
  { q: "Is this course any good?", a: "Rating, review count, learners and last update sit right under the title.", box: { x: 4, y: 31.5, w: 58, h: 6 } },
  { q: "What will I actually learn?", a: "\"What you'll learn\" lists the outcomes before anything else.", box: { x: 4, y: 48, w: 61, h: 11 } },
  { q: "Video or live? What's included?", a: "\"This course includes\" names the format: video lessons, resources, assignments, certificate.", box: { x: 34, y: 60, w: 31, h: 10 } },
  { q: "Who's teaching it?", a: "The instructor card shows their role, courses and learners, with a link to their profile.", box: { x: 4, y: 71, w: 31, h: 9 } },
  { q: "How long is it?", a: "The curriculum stays visible on the right, section by section, with every lesson's length.", box: { x: 66, y: 9, w: 31, h: 64 } },
];

export const aiReview = {
  score: 89,
  tabs: [
    {
      key: "strengths", label: "Strengths", icon: "TrendingUp", bg: "#ECFDF3", border: "#ABEFC6",
      items: [
        { t: "Clear learning objectives", b: "Your module has measurable, well-defined objectives that match industry standards." },
        { t: "Engaging content delivery", b: "The mix of video and reading keeps learners attentive." },
      ],
    },
    {
      key: "weaknesses", label: "Weaknesses", icon: "TriangleAlert", bg: "#FEF7EE", border: "#F9D6AF",
      items: [
        { t: "Limited practical examples", b: "The lessons lean on theory and lack real-world use cases." },
        { t: "Assessment gaps", b: "Quiz questions are too simple to test higher-order thinking." },
      ],
    },
    {
      key: "suggestions", label: "Suggestions", icon: "Lightbulb", bg: "#EEF4FF", border: "#C7D7FE",
      items: [
        { t: "Add mini projects", b: "A small project, like a calculator or a guessing game, helps learners apply concepts." },
        { t: "Add supplemental resources", b: "Link articles, datasets or tutorials for deeper exploration." },
      ],
    },
    {
      key: "market", label: "Market fit", icon: "ChartColumn", bg: "#F4F0FF", border: "#D9CCFB",
      items: [
        { t: "High demand for Python skills", b: "Job postings list Python as a top requirement across industries." },
        { t: "Focus on data handling", b: "Employers value hands-on work with data structures in entry-level roles." },
      ],
    },
  ],
};

export const decisions = [
  { icon: "Blocks", title: "One workspace per role", body: "Five old panels became four workspaces. Each sidebar holds only that role's jobs, built from one shared component library." },
  { icon: "ScanSearch", title: "Answer \"what am I paying for?\"", body: "The course page leads with outcomes, format, instructor and curriculum. Wishlist, cart and checkout are separate, clear steps." },
  { icon: "House", title: "A homepage that knows you", body: "Logged out, it sells. Logged in, \"Continue your learning\" appears right under the hero." },
  { icon: "Smartphone", title: "Email or phone OTP", body: "Many users in Bangladesh rely on mobile numbers more than email. Sign-up from a course returns you to that course." },
  { icon: "Sparkles", title: "AI review before review", body: "Instructors see a quality score and fixes before they submit, so the platform team approves better courses." },
  { icon: "BellRing", title: "Dashboards that say what's next", body: "Alerts carry an action: \"3 courses pending your approval\" sits next to Review now." },
];

export const appTabs = [
  { key: "home", label: "Home", icon: "House", image: `${IMG}/app-home.webp`, h: 3334 },
  { key: "discover", label: "Discover", icon: "Compass", image: `${IMG}/app-discover.webp`, h: 1877 },
  { key: "learning", label: "My learning", icon: "BookOpen", image: `${IMG}/app-learning.webp`, h: 1848 },
  { key: "notifications", label: "Alerts", icon: "Bell", image: `${IMG}/app-notifications.webp`, h: 778, w: 404 },
  { key: "account", label: "Account", icon: "CircleUser", image: `${IMG}/app-account.webp`, h: 1107 },
];

export const designSystem = {
  primary: [
    { k: "50", v: "#FEF7EE" }, { k: "100", v: "#FDEDD7" }, { k: "200", v: "#F9D6AF" }, { k: "300", v: "#F5B97C" },
    { k: "400", v: "#F09147" }, { k: "500", v: "#EC7323" }, { k: "600", v: "#DD5A19" }, { k: "700", v: "#B84316" },
    { k: "800", v: "#92371A" }, { k: "950", v: "#40150A" },
  ],
  base: [
    { k: "25", v: "#F9FAFB" }, { k: "100", v: "#E9EFF6" }, { k: "200", v: "#D7DFE9" }, { k: "300", v: "#AFBACA" },
    { k: "400", v: "#8897AE" }, { k: "500", v: "#5E718D" }, { k: "600", v: "#455468" }, { k: "700", v: "#3D4A5C" },
    { k: "800", v: "#2D3643" }, { k: "900", v: "#1C222B" },
  ],
  action: "#05152B",
  type: [
    { name: "Display", spec: "Lato · 64", size: 64, weight: 700, family: "heading" },
    { name: "Heading 1", spec: "Lato · 48", size: 48, weight: 700, family: "heading" },
    { name: "Heading 3", spec: "Lato · 32", size: 32, weight: 700, family: "heading" },
    { name: "Heading 6", spec: "Lato · 20", size: 20, weight: 700, family: "heading" },
    { name: "Body large", spec: "Roboto · 18", size: 18, weight: 400, family: "body" },
    { name: "Body", spec: "Roboto · 16", size: 16, weight: 400, family: "body" },
    { name: "Small", spec: "Roboto · 14", size: 14, weight: 500, family: "body" },
  ],
  components: ["Nav bar", "Course card", "Blog card", "Inputs", "Dropdowns", "File upload", "Curriculum accordion", "Role sidebars", "Notifications", "Modals", "FAQ", "AI suggestion card", "Certificates"],
};

export const screens = [
  { key: "landing", label: "Landing page", image: `${IMG}/landing-before-top.webp`, title: "A homepage that sells", body: "Search first, then proof: learners, instructors, partner logos and popular courses." },
  { key: "course", label: "Course details", image: `${IMG}/course-details.webp`, title: "No guessing before checkout", body: "Outcomes, format, instructor and the full curriculum on one page." },
  { key: "instructor", label: "Instructor", image: `${IMG}/instructor-dashboard.webp`, title: "An instructor's home base", body: "Courses, learners, ratings and earnings at a glance." },
  { key: "ai", label: "AI checklist", image: `${IMG}/ai-checklist.webp`, title: "Fix it before review", body: "A quality score and section-by-section feedback before a course is submitted." },
  { key: "b2b", label: "Corporate admin", image: `${IMG}/b2b-dashboard.webp`, title: "Training at company scale", body: "Learners, completion rate, team performance and alerts that link to the fix." },
  { key: "admin", label: "Product admin", image: `${IMG}/admin-dashboard.webp`, title: "The whole marketplace", body: "Learners, instructors, courses, B2B clients and revenue split into B2C and B2B." },
];

export const outcome = {
  stats: [
    { value: 300, suffix: "+", label: "Screens designed", body: "Public site, learner web + app, and three dashboards." },
    { value: 5, suffix: "", label: "Roles served", body: "Learner, instructor, company admin, employee, platform team." },
    { value: 2, suffix: "", label: "Business models", body: "B2C course sales and B2B corporate training on one platform." },
    { value: 1, suffix: "", label: "Design system", body: "Shared tokens and components behind every screen." },
  ],
  next: [
    "Test checkout and the AI checklist with real learners and instructors",
    "Track completion rate and course approval time to prove the impact",
    "Give brand orange and the navy action colour clearer, separate jobs",
  ],
};
