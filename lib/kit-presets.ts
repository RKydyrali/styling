export type KitTrack = "smart-city" | "free-topic";
export type KitChrome = "glow" | "minimal" | "elegant" | "playful" | "modern" | "industrial" | "soft";
export type KitPattern = "grid" | "rings" | "mesh" | "dots" | "waves";
export type Tone = "primary" | "accent" | "success" | "warning" | "danger";

export type KitTheme = {
  background: string;
  backgroundAlt: string;
  surface: string;
  surfaceAlt: string;
  surfaceStrong: string;
  foreground: string;
  muted: string;
  border: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  accent: string;
  success: string;
  warning: string;
  danger: string;
  focus: string;
  shadow: string;
  shadowStrong: string;
  radius: string;
  borderStyle: "solid" | "dashed";
  chrome: KitChrome;
  pattern: KitPattern;
  headingFont: string;
  bodyFont: string;
};

export type PaletteSwatch = { label: string; value: string };
export type Metric = { label: string; value: string; trend: string; tone: Tone };
export type TableRow = { name: string; state: string; metric: string; owner: string };
export type NotificationItem = { title: string; detail: string; tone: Tone };
export type SidebarSection = { title: string; items: string[] };
export type CompositionCard = { title: string; value: string; detail: string };

export type KitPreset = {
  slug: string;
  title: string;
  topic: string;
  track: KitTrack;
  styleLabel: string;
  summary: string;
  heroEyebrow: string;
  heroDescription: string;
  theme: KitTheme;
  nav: string[];
  sidebar: SidebarSection[];
  palette: PaletteSwatch[];
  tabs: string[];
  filters: string[];
  metrics: Metric[];
  chart: Metric[];
  table: TableRow[];
  notifications: NotificationItem[];
  commandItems: string[];
  composition: CompositionCard[];
  examples: {
    searchPlaceholder: string;
    inputLabel: string;
    inputPlaceholder: string;
    textareaLabel: string;
    textareaPlaceholder: string;
    selectLabel: string;
  };
  calendar: {
    month: string;
    selectedDays: number[];
  };
};

function p(theme: KitTheme): PaletteSwatch[] {
  return [
    { label: "Primary", value: theme.primary },
    { label: "Secondary", value: theme.secondary },
    { label: "Accent", value: theme.accent },
    { label: "Surface", value: theme.surfaceStrong },
    { label: "Canvas", value: theme.backgroundAlt },
  ];
}

function kit(input: Omit<KitPreset, "palette">): KitPreset {
  return { ...input, palette: p(input.theme) };
}

export const kitPresets = {
  "smart-city-neon-mesh": kit({
    slug: "smart-city-neon-mesh",
    title: "Neon Mesh",
    topic: "Smart City Citizen Platform",
    track: "smart-city",
    styleLabel: "Futuristic",
    summary: "Luminous civic kit with telemetry surfaces and sharp transit-focused accents.",
    heroEyebrow: "Smart city kit 01",
    heroDescription: "For public mobility, utilities, and safety flows that need confidence and speed.",
    theme: { background: "#07111d", backgroundAlt: "#0c1c31", surface: "rgba(12, 28, 49, 0.82)", surfaceAlt: "rgba(15, 37, 67, 0.76)", surfaceStrong: "#102844", foreground: "#ecf7ff", muted: "#89a7c7", border: "rgba(119, 214, 255, 0.25)", primary: "#4df7ff", primaryForeground: "#041219", secondary: "#18324d", accent: "#7c8cff", success: "#41dba6", warning: "#ffb454", danger: "#ff6f91", focus: "rgba(77, 247, 255, 0.35)", shadow: "0 24px 70px rgba(4, 12, 24, 0.45)", shadowStrong: "0 32px 120px rgba(3, 11, 25, 0.62)", radius: "1.5rem", borderStyle: "solid", chrome: "glow", pattern: "mesh", headingFont: "var(--font-space-grotesk)", bodyFont: "var(--font-ibm-plex-sans)" },
    nav: ["Overview", "Transit", "Utilities", "Safety", "Community"],
    sidebar: [{ title: "Core", items: ["Mobility hub", "Energy feed", "Neighborhood alerts"] }, { title: "Citizen", items: ["Digital ID", "Service requests", "Volunteer map"] }],
    tabs: ["Components", "Patterns", "Telemetry", "Accessibility"],
    filters: ["Peak hours", "Low emissions", "Open issues", "Maintenance"],
    metrics: [{ label: "Active riders", value: "118k", trend: "+12.4%", tone: "primary" }, { label: "Grid uptime", value: "99.98%", trend: "+0.2%", tone: "success" }, { label: "Response time", value: "6m 24s", trend: "-18%", tone: "accent" }, { label: "Air index", value: "42 AQI", trend: "Stable", tone: "warning" }],
    chart: [{ label: "Transit", value: "82", trend: "82%", tone: "primary" }, { label: "Grid", value: "74", trend: "74%", tone: "accent" }, { label: "Water", value: "66", trend: "66%", tone: "success" }, { label: "Safety", value: "54", trend: "54%", tone: "warning" }],
    table: [{ name: "Blue line kiosks", state: "Synced", metric: "94% adoption", owner: "Mobility" }, { name: "Lamp-post sensors", state: "Monitoring", metric: "1,240 nodes", owner: "Utilities" }, { name: "Flood lane", state: "Ready", metric: "4m ETA", owner: "Safety" }, { name: "Wi-fi mesh", state: "Scaling", metric: "31 zones", owner: "Digital" }],
    notifications: [{ title: "Transit surge handled", detail: "Passenger updates pushed in 14 seconds.", tone: "primary" }, { title: "Energy anomaly cleared", detail: "Microgrid load balanced before public impact.", tone: "success" }, { title: "Rain watch", detail: "Prepare drainage crews after 18:00.", tone: "warning" }],
    commandItems: ["Create service card", "Open mobility pattern", "Inspect status badge", "Compare chart shell"],
    composition: [{ title: "Network", value: "Mesh-ready", detail: "Cards favor stacked telemetry and small trend bars." }, { title: "Motion", value: "Fast", detail: "Hover states are crisp and visible." }, { title: "Density", value: "Compact", detail: "Works for civic dashboards with warmth." }],
    examples: { searchPlaceholder: "Search districts, services, or patterns", inputLabel: "Service request title", inputPlaceholder: "Streetlight sync issue", textareaLabel: "Citizen update", textareaPlaceholder: "Compose a short status message...", selectLabel: "Operating mode" },
    calendar: { month: "April 2026", selectedDays: [4, 8, 12, 18, 22, 29] },
  }),
  "smart-city-civic-calm": kit({
    slug: "smart-city-civic-calm",
    title: "Civic Calm",
    topic: "Smart City Citizen Platform",
    track: "smart-city",
    styleLabel: "Minimalistic",
    summary: "Quiet civic kit with clean hierarchy and low-friction service patterns.",
    heroEyebrow: "Smart city kit 02",
    heroDescription: "For public service portals that need clarity, accessibility, and plain language.",
    theme: { background: "#f4f3ec", backgroundAlt: "#ede9dd", surface: "rgba(255, 255, 255, 0.86)", surfaceAlt: "#f8f7f2", surfaceStrong: "#ffffff", foreground: "#14212b", muted: "#5f6d77", border: "rgba(20, 33, 43, 0.1)", primary: "#0f766e", primaryForeground: "#effdfa", secondary: "#d7ede7", accent: "#d97706", success: "#15803d", warning: "#c2410c", danger: "#dc2626", focus: "rgba(15, 118, 110, 0.18)", shadow: "0 18px 40px rgba(104, 111, 119, 0.12)", shadowStrong: "0 28px 60px rgba(104, 111, 119, 0.16)", radius: "1.25rem", borderStyle: "solid", chrome: "minimal", pattern: "grid", headingFont: "var(--font-plus-jakarta)", bodyFont: "var(--font-dm-sans)" },
    nav: ["Essentials", "Forms", "Navigation", "Data", "Guidelines"],
    sidebar: [{ title: "Citizen", items: ["Permits", "Recycling", "Transit cards"] }, { title: "Accessibility", items: ["Readable contrast", "Quiet defaults", "Guided forms"] }],
    tabs: ["Baseline", "Inputs", "Feedback", "Tokens"],
    filters: ["Urgent", "Accessible", "Favorites", "Offline-ready"],
    metrics: [{ label: "Completed forms", value: "86%", trend: "+7%", tone: "success" }, { label: "Average wait", value: "3m 12s", trend: "-22%", tone: "primary" }, { label: "Tasks in queue", value: "148", trend: "Stable", tone: "accent" }, { label: "Paperless share", value: "71%", trend: "+4%", tone: "warning" }],
    chart: [{ label: "Transit pass", value: "72", trend: "72%", tone: "primary" }, { label: "Payments", value: "64", trend: "64%", tone: "success" }, { label: "Reports", value: "48", trend: "48%", tone: "accent" }, { label: "Support", value: "36", trend: "36%", tone: "warning" }],
    table: [{ name: "Residential permits", state: "Published", metric: "4-step flow", owner: "Planning" }, { name: "Waste pickup", state: "Ready", metric: "18 neighborhoods", owner: "Sanitation" }, { name: "Bus card top-up", state: "Piloting", metric: "12 kiosks", owner: "Transit" }, { name: "Event booking", state: "Approved", metric: "97% success", owner: "Culture" }],
    notifications: [{ title: "Form draft saved", detail: "Residents can return without losing documents.", tone: "success" }, { title: "Payment retry", detail: "Fallback payment module activated.", tone: "warning" }, { title: "Contrast check passed", detail: "Core components meet the baseline target.", tone: "primary" }],
    commandItems: ["Jump to forms", "Inspect sidebar state", "Review empty states", "Open contrast notes"],
    composition: [{ title: "Hierarchy", value: "Quiet", detail: "Whitespace works before color does." }, { title: "Inputs", value: "Comfortable", detail: "Field sizing favors mobile public-service use." }, { title: "Messaging", value: "Plain", detail: "Status language is direct and civic." }],
    examples: { searchPlaceholder: "Find a service or form", inputLabel: "Resident request category", inputPlaceholder: "Parking permit renewal", textareaLabel: "Confirmation copy", textareaPlaceholder: "Explain next steps in plain language...", selectLabel: "Preferred tone" },
    calendar: { month: "May 2026", selectedDays: [2, 6, 11, 14, 20, 27] },
  }),
  "smart-city-atlas-one": kit({
    slug: "smart-city-atlas-one",
    title: "Atlas One",
    topic: "Smart City Citizen Platform",
    track: "smart-city",
    styleLabel: "Elegant",
    summary: "Premium civic language with measured typography and formal service surfaces.",
    heroEyebrow: "Smart city kit 03",
    heroDescription: "For flagship municipal experiences and high-trust city programs.",
    theme: { background: "#f9f3ea", backgroundAlt: "#efe5d6", surface: "rgba(255, 251, 245, 0.88)", surfaceAlt: "#f8efe4", surfaceStrong: "#fffaf4", foreground: "#221b16", muted: "#77665a", border: "rgba(34, 27, 22, 0.12)", primary: "#2f3a4a", primaryForeground: "#f8f1e7", secondary: "#e4d7c7", accent: "#b98646", success: "#3f6f5a", warning: "#a45d1a", danger: "#a63d40", focus: "rgba(185, 134, 70, 0.18)", shadow: "0 20px 44px rgba(82, 63, 43, 0.15)", shadowStrong: "0 36px 80px rgba(82, 63, 43, 0.18)", radius: "1.75rem", borderStyle: "solid", chrome: "elegant", pattern: "rings", headingFont: "var(--font-fraunces)", bodyFont: "var(--font-plus-jakarta)" },
    nav: ["Foundations", "Civic type", "Components", "Data", "Ceremony"],
    sidebar: [{ title: "Flagship", items: ["Mayor message", "City passport", "Investment guide"] }, { title: "Citizen layer", items: ["Public notices", "Appointments", "Archive"] }],
    tabs: ["Overview", "Typography", "Forms", "Stewardship"],
    filters: ["Featured", "Investor-ready", "Public trust", "Service design"],
    metrics: [{ label: "Appointments", value: "24k", trend: "+11%", tone: "primary" }, { label: "Trust score", value: "91/100", trend: "+5 pts", tone: "success" }, { label: "Programs", value: "38", trend: "+8", tone: "accent" }, { label: "Wait list", value: "2.4 days", trend: "-1.1 days", tone: "warning" }],
    chart: [{ label: "Visits", value: "76", trend: "76%", tone: "primary" }, { label: "Renewals", value: "68", trend: "68%", tone: "accent" }, { label: "Feedback", value: "58", trend: "58%", tone: "success" }, { label: "Referrals", value: "42", trend: "42%", tone: "warning" }],
    table: [{ name: "Trust portal", state: "Curated", metric: "6 narrative modules", owner: "Comms" }, { name: "Residency", state: "Piloting", metric: "8,400 users", owner: "Digital" }, { name: "Reservations", state: "Refined", metric: "14 venues", owner: "Culture" }, { name: "Visitor services", state: "Publishing", metric: "9 languages", owner: "Tourism" }],
    notifications: [{ title: "Invitation suite updated", detail: "Ceremonial cards share one rhythm.", tone: "primary" }, { title: "Archive export completed", detail: "Historic notices now use consistent metadata.", tone: "success" }, { title: "Document seal pending", detail: "Legal review is still needed.", tone: "warning" }],
    commandItems: ["Open typographic scale", "Inspect premium cards", "Compare badge etiquette", "Review document chrome"],
    composition: [{ title: "Tone", value: "Institutional", detail: "Serif-led headings support high-trust pages." }, { title: "Spacing", value: "Measured", detail: "Larger padding makes each panel formal." }, { title: "Components", value: "Refined", detail: "Surfaces rely on border and shadow, not noise." }],
    examples: { searchPlaceholder: "Search programs, notices, or standards", inputLabel: "Program title", inputPlaceholder: "Neighborhood heritage grant", textareaLabel: "Formal confirmation", textareaPlaceholder: "Summarize service outcomes in a composed tone...", selectLabel: "Presentation style" },
    calendar: { month: "June 2026", selectedDays: [1, 5, 9, 15, 19, 24] },
  }),
  "smart-city-city-bloom": kit({
    slug: "smart-city-city-bloom",
    title: "City Bloom",
    topic: "Smart City Citizen Platform",
    track: "smart-city",
    styleLabel: "Playful",
    summary: "Modular civic kit with brighter accents, friendly shapes, and community-first patterns.",
    heroEyebrow: "Smart city kit 04",
    heroDescription: "For neighborhood engagement tools and family-facing city programs.",
    theme: { background: "#fff8ef", backgroundAlt: "#ffe8d8", surface: "rgba(255, 255, 255, 0.92)", surfaceAlt: "#fff3e8", surfaceStrong: "#ffffff", foreground: "#2a2233", muted: "#6e6177", border: "rgba(255, 115, 115, 0.28)", primary: "#ff6b6b", primaryForeground: "#fff9f7", secondary: "#ffd6d1", accent: "#14b8a6", success: "#22c55e", warning: "#f59e0b", danger: "#e11d48", focus: "rgba(255, 107, 107, 0.2)", shadow: "0 24px 56px rgba(255, 107, 107, 0.16)", shadowStrong: "0 34px 82px rgba(20, 184, 166, 0.18)", radius: "2rem", borderStyle: "dashed", chrome: "playful", pattern: "dots", headingFont: "var(--font-outfit)", bodyFont: "var(--font-dm-sans)" },
    nav: ["Starter", "Families", "Events", "Services", "Rewards"],
    sidebar: [{ title: "Neighborhood", items: ["Events map", "Play spaces", "Volunteer rewards"] }, { title: "Family services", items: ["School bus", "Care bookings", "Park updates"] }],
    tabs: ["Overview", "Friendly forms", "Rewards", "Community"],
    filters: ["Nearby", "Family-safe", "After school", "Weekend"],
    metrics: [{ label: "Households", value: "52k", trend: "+16%", tone: "primary" }, { label: "Community points", value: "1.8M", trend: "+22%", tone: "accent" }, { label: "Open events", value: "214", trend: "+31", tone: "success" }, { label: "Fixed issues", value: "89%", trend: "+6%", tone: "warning" }],
    chart: [{ label: "Parks", value: "78", trend: "78%", tone: "accent" }, { label: "Transit", value: "66", trend: "66%", tone: "primary" }, { label: "Learning", value: "58", trend: "58%", tone: "success" }, { label: "Support", value: "44", trend: "44%", tone: "warning" }],
    table: [{ name: "Neighborhood challenges", state: "Live", metric: "12 active missions", owner: "Community" }, { name: "Library passport", state: "Loved", metric: "41 branches", owner: "Culture" }, { name: "Playground updates", state: "Publishing", metric: "98% uptime", owner: "Parks" }, { name: "Junior transit pass", state: "Rolling out", metric: "9 schools", owner: "Transit" }],
    notifications: [{ title: "Reward points unlocked", detail: "Residents earned local perks after two civic actions.", tone: "accent" }, { title: "Street fair added", detail: "The Saturday board was refreshed for four districts.", tone: "primary" }, { title: "Bus route reminder", detail: "One school line starts 15 minutes earlier tomorrow.", tone: "warning" }],
    commandItems: ["Open neighborhood card", "Find kid-safe components", "Preview reward chip", "Search weekend patterns"],
    composition: [{ title: "Voice", value: "Approachable", detail: "Rounded cards and direct language reduce friction." }, { title: "States", value: "Visible", detail: "Hover and active states are intentionally obvious." }, { title: "Mood", value: "Optimistic", detail: "Community-first without feeling childish." }],
    examples: { searchPlaceholder: "Search activities, rewards, or service tips", inputLabel: "Challenge name", inputPlaceholder: "Neighborhood cleanup sprint", textareaLabel: "Friendly reminder", textareaPlaceholder: "Write a warm, useful update...", selectLabel: "Community tone" },
    calendar: { month: "July 2026", selectedDays: [3, 7, 13, 17, 21, 30] },
  }),
  "smart-city-pulse-district": kit({
    slug: "smart-city-pulse-district",
    title: "Pulse District",
    topic: "Smart City Citizen Platform",
    track: "smart-city",
    styleLabel: "Modern",
    summary: "Contemporary civic system with product-grade clarity and strong default surfaces.",
    heroEyebrow: "Smart city kit 05",
    heroDescription: "For utilities, transit accounts, and mixed public-service products.",
    theme: { background: "#f4f7fb", backgroundAlt: "#eaf0f8", surface: "rgba(255, 255, 255, 0.94)", surfaceAlt: "#eef4fb", surfaceStrong: "#ffffff", foreground: "#111827", muted: "#637184", border: "rgba(17, 24, 39, 0.1)", primary: "#2563eb", primaryForeground: "#eff6ff", secondary: "#dbeafe", accent: "#0f172a", success: "#16a34a", warning: "#d97706", danger: "#dc2626", focus: "rgba(37, 99, 235, 0.18)", shadow: "0 20px 50px rgba(37, 99, 235, 0.1)", shadowStrong: "0 30px 80px rgba(15, 23, 42, 0.12)", radius: "1.4rem", borderStyle: "solid", chrome: "modern", pattern: "grid", headingFont: "var(--font-sora)", bodyFont: "var(--font-plus-jakarta)" },
    nav: ["Foundation", "Actions", "Forms", "Operations", "Release notes"],
    sidebar: [{ title: "Product", items: ["Account center", "District status", "Service wallet"] }, { title: "Operations", items: ["Incidents", "Subscribers", "Policy cards"] }],
    tabs: ["Core", "Navigation", "Feedback", "Data"],
    filters: ["Newest", "Mobile-first", "Operational", "Release-ready"],
    metrics: [{ label: "Accounts", value: "132k", trend: "+9.8%", tone: "primary" }, { label: "Resolution", value: "87%", trend: "+6%", tone: "success" }, { label: "Incidents", value: "12", trend: "-4", tone: "warning" }, { label: "Wallet usage", value: "64%", trend: "+14%", tone: "accent" }],
    chart: [{ label: "Accounts", value: "80", trend: "80%", tone: "primary" }, { label: "Billing", value: "62", trend: "62%", tone: "accent" }, { label: "Support", value: "57", trend: "57%", tone: "success" }, { label: "Alerts", value: "35", trend: "35%", tone: "warning" }],
    table: [{ name: "Unified wallet", state: "Stable", metric: "3 payment rails", owner: "Finance" }, { name: "Transit account", state: "Released", metric: "54 stations", owner: "Mobility" }, { name: "Service inbox", state: "Optimized", metric: "1.2s load", owner: "Support" }, { name: "Push updates", state: "Queued", metric: "240k recipients", owner: "Comms" }],
    notifications: [{ title: "Status digest shipped", detail: "Subscribers received a new weekly summary.", tone: "primary" }, { title: "Billing regression avoided", detail: "Fallback retry logic stopped a failed batch.", tone: "success" }, { title: "Policy sync pending", detail: "One operating-hours update still needs approval.", tone: "warning" }],
    commandItems: ["Search inventory", "Open ops table", "Inspect chart shell", "Jump to release notes"],
    composition: [{ title: "Use case", value: "Versatile", detail: "Strong default system for serious product work." }, { title: "Density", value: "Balanced", detail: "Fits both mobile and desktop operational surfaces." }, { title: "Interaction", value: "Clear", detail: "State changes read instantly." }],
    examples: { searchPlaceholder: "Search components, tokens, or service flows", inputLabel: "Release note title", inputPlaceholder: "District billing card refresh", textareaLabel: "Operational summary", textareaPlaceholder: "Describe rollout and follow-up...", selectLabel: "Shipping pace" },
    calendar: { month: "August 2026", selectedDays: [5, 9, 14, 18, 22, 28] },
  }),
  "free-climate-orbit": kit({
    slug: "free-climate-orbit",
    title: "Climate Orbit",
    topic: "Climate Intelligence Platform",
    track: "free-topic",
    styleLabel: "Orbital eco-tech",
    summary: "Cool-toned sustainability kit with calm science-forward surfaces.",
    heroEyebrow: "Free-topic kit 01",
    heroDescription: "For emissions, resilience, and adaptation software with analytical depth.",
    theme: { background: "#061814", backgroundAlt: "#0d2620", surface: "rgba(11, 34, 29, 0.82)", surfaceAlt: "rgba(17, 45, 39, 0.84)", surfaceStrong: "#12362f", foreground: "#e5fff7", muted: "#89b5ac", border: "rgba(94, 234, 212, 0.22)", primary: "#5eead4", primaryForeground: "#052018", secondary: "#173a34", accent: "#a3e635", success: "#4ade80", warning: "#facc15", danger: "#fb7185", focus: "rgba(94, 234, 212, 0.22)", shadow: "0 24px 72px rgba(2, 12, 10, 0.45)", shadowStrong: "0 34px 110px rgba(2, 12, 10, 0.58)", radius: "1.6rem", borderStyle: "solid", chrome: "soft", pattern: "rings", headingFont: "var(--font-space-grotesk)", bodyFont: "var(--font-ibm-plex-sans)" },
    nav: ["Foundations", "Signals", "Forecasts", "Data", "Actions"],
    sidebar: [{ title: "Climate", items: ["Forecast cards", "Resilience map", "Impact tracker"] }, { title: "Action", items: ["Campaigns", "Policies", "Supplier scorecards"] }],
    tabs: ["Signals", "Forecast", "Forms", "Reporting"],
    filters: ["Net zero", "Water risk", "Coastal", "Board-ready"],
    metrics: [{ label: "Carbon tracked", value: "18.2Mt", trend: "+14%", tone: "primary" }, { label: "Sites covered", value: "420", trend: "+33", tone: "accent" }, { label: "Projects funded", value: "58", trend: "+9", tone: "success" }, { label: "Risk alerts", value: "12", trend: "-5", tone: "warning" }],
    chart: [{ label: "Energy", value: "84", trend: "84%", tone: "primary" }, { label: "Water", value: "68", trend: "68%", tone: "accent" }, { label: "Waste", value: "61", trend: "61%", tone: "success" }, { label: "Travel", value: "46", trend: "46%", tone: "warning" }],
    table: [{ name: "Supplier scorecards", state: "Updated", metric: "94 vendors", owner: "Procurement" }, { name: "Flood adaptation", state: "Modeling", metric: "12 assets", owner: "Resilience" }, { name: "Carbon projects", state: "On track", metric: "58 projects", owner: "Sustainability" }, { name: "Water alerts", state: "Streaming", metric: "19 basins", owner: "Ops" }],
    notifications: [{ title: "Scenario model refreshed", detail: "Latest rainfall assumptions were applied.", tone: "primary" }, { title: "Supplier milestone hit", detail: "Two tier-one partners crossed the threshold.", tone: "success" }, { title: "Heat map watch", detail: "Prepare a district decision note.", tone: "warning" }],
    commandItems: ["Open orbital card", "Find data filters", "Compare badge states", "Search scenario templates"],
    composition: [{ title: "Readability", value: "Scientific", detail: "Structured numbers support data-heavy work." }, { title: "Chrome", value: "Cool", detail: "Soft glass panels keep the kit technical." }, { title: "Use case", value: "Analytical", detail: "Supports long-form reporting and dashboards." }],
    examples: { searchPlaceholder: "Search reports, assets, or climate signals", inputLabel: "Scenario title", inputPlaceholder: "Urban heat mitigation", textareaLabel: "Analyst note", textareaPlaceholder: "Summarize drivers and likely impacts...", selectLabel: "Reporting cadence" },
    calendar: { month: "September 2026", selectedDays: [2, 8, 12, 16, 23, 27] },
  }),
  "free-mobility-studio": kit({
    slug: "free-mobility-studio",
    title: "Mobility Studio",
    topic: "Urban Mobility Platform",
    track: "free-topic",
    styleLabel: "Editorial mobility",
    summary: "Motion-heavy mobility kit with hard contrast and directional emphasis.",
    heroEyebrow: "Free-topic kit 02",
    heroDescription: "For rider apps and operations products that need urgency and energy.",
    theme: { background: "#0d1117", backgroundAlt: "#171d27", surface: "rgba(24, 31, 42, 0.9)", surfaceAlt: "#1e2734", surfaceStrong: "#252f3d", foreground: "#f8fbff", muted: "#9aa8ba", border: "rgba(248, 113, 113, 0.22)", primary: "#fb7185", primaryForeground: "#25080e", secondary: "#253140", accent: "#38bdf8", success: "#22c55e", warning: "#f59e0b", danger: "#ef4444", focus: "rgba(56, 189, 248, 0.2)", shadow: "0 26px 70px rgba(0, 0, 0, 0.45)", shadowStrong: "0 36px 100px rgba(0, 0, 0, 0.56)", radius: "1.15rem", borderStyle: "solid", chrome: "industrial", pattern: "waves", headingFont: "var(--font-outfit)", bodyFont: "var(--font-plus-jakarta)" },
    nav: ["System", "Stations", "Inputs", "Fleet", "Dispatch"],
    sidebar: [{ title: "Mobility", items: ["Wayfinding", "Ticketing", "Operator console"] }, { title: "Live controls", items: ["Headways", "Load balancing", "Platform alerts"] }],
    tabs: ["Editorial", "Forms", "Fleet", "Service states"],
    filters: ["Peak", "Metro", "Bus", "Micromobility"],
    metrics: [{ label: "Trips", value: "1.2M", trend: "+8%", tone: "primary" }, { label: "On-time rate", value: "93%", trend: "+4%", tone: "success" }, { label: "Stations live", value: "142", trend: "+12", tone: "accent" }, { label: "Incidents", value: "7", trend: "-3", tone: "warning" }],
    chart: [{ label: "Metro", value: "86", trend: "86%", tone: "primary" }, { label: "Bus", value: "73", trend: "73%", tone: "accent" }, { label: "Bike", value: "57", trend: "57%", tone: "success" }, { label: "Support", value: "39", trend: "39%", tone: "warning" }],
    table: [{ name: "Wayfinding screens", state: "Live", metric: "142 stations", owner: "Passenger" }, { name: "Ticket wallet", state: "Rolling", metric: "4 modes", owner: "Payments" }, { name: "Headway panel", state: "Fast", metric: "900ms refresh", owner: "Ops" }, { name: "Platform alerts", state: "Queued", metric: "28 routes", owner: "Control" }],
    notifications: [{ title: "Express route added", detail: "New commuter service was published.", tone: "primary" }, { title: "Load balancing improved", detail: "Crowding dropped after dynamic guidance.", tone: "success" }, { title: "Delay review", detail: "Operator notes are needed for two incidents.", tone: "warning" }],
    commandItems: ["Search station modules", "Open dispatch card", "Find rider states", "Inspect hard-edge buttons"],
    composition: [{ title: "Motion", value: "Directional", detail: "Buttons favor forward movement cues." }, { title: "Edges", value: "Hard", detail: "Tighter radius suits transport products." }, { title: "Attention", value: "High", detail: "The system moves fast without confusion." }],
    examples: { searchPlaceholder: "Search lines, vehicles, or service surfaces", inputLabel: "Route module", inputPlaceholder: "Midtown express card", textareaLabel: "Dispatch note", textareaPlaceholder: "Explain rider impact and action...", selectLabel: "Primary mode" },
    calendar: { month: "October 2026", selectedDays: [1, 4, 10, 15, 19, 26] },
  }),
  "free-grid-forge": kit({
    slug: "free-grid-forge",
    title: "Grid Forge",
    topic: "Energy Orchestration Platform",
    track: "free-topic",
    styleLabel: "Industrial premium",
    summary: "Forged-energy language with warm metal accents and dense control surfaces.",
    heroEyebrow: "Free-topic kit 03",
    heroDescription: "For utilities and industrial products with serious control requirements.",
    theme: { background: "#120d08", backgroundAlt: "#1d1610", surface: "rgba(31, 24, 18, 0.88)", surfaceAlt: "#2a2119", surfaceStrong: "#31261d", foreground: "#fff7ed", muted: "#b3a293", border: "rgba(245, 158, 11, 0.22)", primary: "#f59e0b", primaryForeground: "#281805", secondary: "#3a2d1d", accent: "#fb7185", success: "#34d399", warning: "#facc15", danger: "#f87171", focus: "rgba(245, 158, 11, 0.18)", shadow: "0 28px 80px rgba(0, 0, 0, 0.45)", shadowStrong: "0 40px 120px rgba(0, 0, 0, 0.58)", radius: "1.25rem", borderStyle: "solid", chrome: "industrial", pattern: "grid", headingFont: "var(--font-space-grotesk)", bodyFont: "var(--font-ibm-plex-sans)" },
    nav: ["Console", "Assets", "Forms", "Events", "Emergency"],
    sidebar: [{ title: "Control room", items: ["Asset health", "Switching plan", "Load forecast"] }, { title: "Field ops", items: ["Crew routing", "Incidents", "Maintenance windows"] }],
    tabs: ["Control", "Data", "Field forms", "Alerts"],
    filters: ["High load", "Battery", "Substation", "Weather"],
    metrics: [{ label: "Assets", value: "8,420", trend: "+6%", tone: "primary" }, { label: "Dispatch accuracy", value: "96.4%", trend: "+1.1%", tone: "success" }, { label: "Peak variance", value: "2.1%", trend: "-0.7%", tone: "accent" }, { label: "Critical alarms", value: "3", trend: "-2", tone: "warning" }],
    chart: [{ label: "Load", value: "88", trend: "88%", tone: "primary" }, { label: "Battery", value: "63", trend: "63%", tone: "accent" }, { label: "Solar", value: "59", trend: "59%", tone: "success" }, { label: "Incidents", value: "22", trend: "22%", tone: "warning" }],
    table: [{ name: "Substation board", state: "Stable", metric: "14 live zones", owner: "Grid ops" }, { name: "Battery reserve", state: "Charging", metric: "72% capacity", owner: "Storage" }, { name: "Field dispatch", state: "Ready", metric: "19 crews", owner: "Operations" }, { name: "Storm automation", state: "Armed", metric: "12 triggers", owner: "Response" }],
    notifications: [{ title: "Peak event absorbed", detail: "Storage automation offset the demand surge.", tone: "success" }, { title: "Crew route published", detail: "Field teams received the updated order.", tone: "primary" }, { title: "Weather escalation", detail: "Wind gusts may require a shutdown.", tone: "warning" }],
    commandItems: ["Open asset console", "Inspect industrial cards", "Search emergency patterns", "Review alarm chips"],
    composition: [{ title: "Weight", value: "Serious", detail: "Surfaces feel operational rather than generic." }, { title: "Density", value: "High", detail: "Fits control interfaces with many signals." }, { title: "Color", value: "Restrained", detail: "Accent color is reserved for action and alarm." }],
    examples: { searchPlaceholder: "Search assets, controls, or runbooks", inputLabel: "Runbook title", inputPlaceholder: "Storm reserve switching", textareaLabel: "Operator note", textareaPlaceholder: "Capture the rationale and risk...", selectLabel: "Response mode" },
    calendar: { month: "November 2026", selectedDays: [3, 8, 12, 18, 24, 29] },
  }),
  "free-care-mesh": kit({
    slug: "free-care-mesh",
    title: "Care Mesh",
    topic: "Digital Health Coordination",
    track: "free-topic",
    styleLabel: "Humane clinical",
    summary: "Soft clinical kit with trustworthy contrast and calmer care-team flows.",
    heroEyebrow: "Free-topic kit 04",
    heroDescription: "For patient coordination, appointments, and remote monitoring.",
    theme: { background: "#f6fbff", backgroundAlt: "#e8f3fb", surface: "rgba(255, 255, 255, 0.94)", surfaceAlt: "#eef8ff", surfaceStrong: "#ffffff", foreground: "#173047", muted: "#688198", border: "rgba(14, 165, 233, 0.16)", primary: "#0ea5e9", primaryForeground: "#effbff", secondary: "#d7f0ff", accent: "#14b8a6", success: "#16a34a", warning: "#eab308", danger: "#ef4444", focus: "rgba(14, 165, 233, 0.16)", shadow: "0 22px 56px rgba(14, 165, 233, 0.1)", shadowStrong: "0 32px 84px rgba(20, 184, 166, 0.12)", radius: "1.8rem", borderStyle: "solid", chrome: "soft", pattern: "waves", headingFont: "var(--font-sora)", bodyFont: "var(--font-dm-sans)" },
    nav: ["Core", "Scheduling", "Forms", "Care teams", "Signals"],
    sidebar: [{ title: "Coordination", items: ["Appointments", "Medication", "Remote checks"] }, { title: "Teams", items: ["Escalations", "Messages", "Service plans"] }],
    tabs: ["Overview", "Forms", "Patient states", "Monitoring"],
    filters: ["Urgent", "Follow-up", "Remote", "In clinic"],
    metrics: [{ label: "Patients", value: "48k", trend: "+12%", tone: "primary" }, { label: "Appointments", value: "93%", trend: "+3%", tone: "success" }, { label: "Escalations", value: "284", trend: "+18", tone: "accent" }, { label: "Remote alerts", value: "16", trend: "-6", tone: "warning" }],
    chart: [{ label: "Visits", value: "79", trend: "79%", tone: "primary" }, { label: "Messages", value: "67", trend: "67%", tone: "accent" }, { label: "Adherence", value: "62", trend: "62%", tone: "success" }, { label: "Alerts", value: "28", trend: "28%", tone: "warning" }],
    table: [{ name: "Appointment board", state: "Stable", metric: "42 clinics", owner: "Scheduling" }, { name: "Medication inbox", state: "Synced", metric: "18 plans", owner: "Pharmacy" }, { name: "Remote check-ins", state: "Growing", metric: "9 devices", owner: "Monitoring" }, { name: "Escalation queue", state: "Priority", metric: "16 cases", owner: "Nursing" }],
    notifications: [{ title: "Follow-up draft sent", detail: "Care team members can edit before confirming.", tone: "primary" }, { title: "Monitoring alert closed", detail: "The patient baseline returned to normal.", tone: "success" }, { title: "Medication review due", detail: "One care plan needs approval by noon.", tone: "warning" }],
    commandItems: ["Search care patterns", "Open patient card", "Inspect calm forms", "Find escalation states"],
    composition: [{ title: "Trust", value: "High", detail: "Rounded panels keep clinical work humane." }, { title: "Forms", value: "Guided", detail: "Inputs are clear for patients and staff." }, { title: "Signals", value: "Measured", detail: "Urgency is visible without red dominating." }],
    examples: { searchPlaceholder: "Search patients, plans, or monitoring views", inputLabel: "Care plan title", inputPlaceholder: "Post-discharge follow-up", textareaLabel: "Clinician note", textareaPlaceholder: "Summarize context and next action...", selectLabel: "Care priority" },
    calendar: { month: "December 2026", selectedDays: [2, 7, 11, 16, 21, 28] },
  }),
  "free-campus-wave": kit({
    slug: "free-campus-wave",
    title: "Campus Wave",
    topic: "Smart Education Platform",
    track: "free-topic",
    styleLabel: "Contemporary campus",
    summary: "Bright learning kit with layered modules and collaborative energy.",
    heroEyebrow: "Free-topic kit 05",
    heroDescription: "For modern education products that need optimism and scalable student flows.",
    theme: { background: "#fffdf6", backgroundAlt: "#fff1cf", surface: "rgba(255, 255, 255, 0.95)", surfaceAlt: "#fff7e7", surfaceStrong: "#ffffff", foreground: "#1f2937", muted: "#6b7280", border: "rgba(249, 115, 22, 0.18)", primary: "#f97316", primaryForeground: "#fff7ed", secondary: "#ffedd5", accent: "#0f766e", success: "#16a34a", warning: "#ca8a04", danger: "#dc2626", focus: "rgba(249, 115, 22, 0.18)", shadow: "0 20px 56px rgba(249, 115, 22, 0.1)", shadowStrong: "0 34px 90px rgba(15, 118, 110, 0.12)", radius: "1.6rem", borderStyle: "solid", chrome: "modern", pattern: "dots", headingFont: "var(--font-outfit)", bodyFont: "var(--font-plus-jakarta)" },
    nav: ["Foundations", "Learning", "Forms", "Data", "Community"],
    sidebar: [{ title: "Student", items: ["Courses", "Projects", "Wellbeing"] }, { title: "Operations", items: ["Attendance", "Faculty tools", "Announcements"] }],
    tabs: ["Overview", "Learning states", "Forms", "Analytics"],
    filters: ["Undergrad", "Hybrid", "Assignments", "Faculty"],
    metrics: [{ label: "Students", value: "62k", trend: "+15%", tone: "primary" }, { label: "Assignments", value: "88%", trend: "+7%", tone: "success" }, { label: "Spaces booked", value: "1,240", trend: "+19%", tone: "accent" }, { label: "Support tickets", value: "34", trend: "-11", tone: "warning" }],
    chart: [{ label: "Courses", value: "81", trend: "81%", tone: "primary" }, { label: "Projects", value: "69", trend: "69%", tone: "accent" }, { label: "Events", value: "58", trend: "58%", tone: "success" }, { label: "Support", value: "31", trend: "31%", tone: "warning" }],
    table: [{ name: "Course dashboard", state: "Published", metric: "126 programs", owner: "Learning" }, { name: "Studio bookings", state: "Busy", metric: "21 spaces", owner: "Campus ops" }, { name: "Mentor inbox", state: "Healthy", metric: "87 threads", owner: "Student success" }, { name: "Faculty toolkit", state: "Expanding", metric: "14 templates", owner: "Academic ops" }],
    notifications: [{ title: "Studio slots released", detail: "Students can book rooms for next week.", tone: "primary" }, { title: "Assignment flow improved", detail: "The new upload pattern cut failed submissions.", tone: "success" }, { title: "Policy reminder", detail: "A faculty review is needed before changes go live.", tone: "warning" }],
    commandItems: ["Search course modules", "Inspect assignment form", "Open learning card", "Find analytics blocks"],
    composition: [{ title: "Energy", value: "Collaborative", detail: "Bright accents support motivational interfaces." }, { title: "Layout", value: "Layered", detail: "Useful for student dashboards and admin tools." }, { title: "States", value: "Practical", detail: "Forms and data views stay serious underneath color." }],
    examples: { searchPlaceholder: "Search modules, students, or campus tools", inputLabel: "Program module", inputPlaceholder: "Collaborative studio booking", textareaLabel: "Instructor update", textareaPlaceholder: "Write the key change and action...", selectLabel: "Audience focus" },
    calendar: { month: "January 2027", selectedDays: [5, 8, 13, 19, 22, 27] },
  }),
} as const satisfies Record<string, KitPreset>;

export const kitOrder = [
  "smart-city-neon-mesh",
  "smart-city-civic-calm",
  "smart-city-atlas-one",
  "smart-city-city-bloom",
  "smart-city-pulse-district",
  "free-climate-orbit",
  "free-mobility-studio",
  "free-grid-forge",
  "free-care-mesh",
  "free-campus-wave",
] as const;

export type KitSlug = (typeof kitOrder)[number];
