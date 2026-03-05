// ─── Types ───────────────────────────────────────────────────────────────────

export type Project = {
  id: string;
  name: string;
  status: "live" | "building" | "paused" | "planning";
  revenue: number;
  mrr: number;
  users: number;
  url?: string;
  tech: string[];
  createdAt: string;
  change: number;
};

export type RevenuePoint = {
  date: string;
  revenue: number;
  mrr: number;
  users: number;
};

export type Activity = {
  id: string;
  type: "deploy" | "revenue" | "user" | "build" | "alert";
  title: string;
  description: string;
  time: string;
  project?: string;
  amount?: number;
};

export type KPI = {
  label: string;
  value: number;
  change: number;
  prefix?: string;
  suffix?: string;
  format: "currency" | "number" | "percent";
};

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "1",
    name: "AI Docs Generator",
    status: "live",
    revenue: 12400,
    mrr: 3200,
    users: 847,
    url: "https://ai-docs.vercel.app",
    tech: ["Next.js", "OpenAI", "Stripe"],
    createdAt: "2025-11-12",
    change: 18.4,
  },
  {
    id: "2",
    name: "ThinkTank Analytics",
    status: "building",
    revenue: 0,
    mrr: 0,
    users: 0,
    tech: ["Next.js", "Recharts", "Supabase"],
    createdAt: "2026-02-28",
    change: 0,
  },
  {
    id: "3",
    name: "Resume AI",
    status: "live",
    revenue: 8750,
    mrr: 1850,
    users: 412,
    url: "https://resume-ai.vercel.app",
    tech: ["Next.js", "Claude", "Stripe"],
    createdAt: "2025-12-01",
    change: 9.2,
  },
  {
    id: "4",
    name: "SaaS Boilerplate",
    status: "live",
    revenue: 4200,
    mrr: 900,
    users: 203,
    url: "https://saas-boilerplate.vercel.app",
    tech: ["Next.js", "Prisma", "Stripe"],
    createdAt: "2026-01-15",
    change: -2.1,
  },
  {
    id: "5",
    name: "Cold Outreach Bot",
    status: "paused",
    revenue: 1100,
    mrr: 0,
    users: 67,
    tech: ["Node.js", "OpenAI"],
    createdAt: "2026-01-01",
    change: -100,
  },
  {
    id: "6",
    name: "Micro SaaS Tracker",
    status: "planning",
    revenue: 0,
    mrr: 0,
    users: 0,
    tech: ["Next.js", "SQLite"],
    createdAt: "2026-03-01",
    change: 0,
  },
];

export const revenueData: RevenuePoint[] = [
  { date: "Sep '25", revenue: 800, mrr: 800, users: 34 },
  { date: "Oct '25", revenue: 2100, mrr: 2100, users: 89 },
  { date: "Nov '25", revenue: 4300, mrr: 3800, users: 198 },
  { date: "Dec '25", revenue: 8900, mrr: 5500, users: 412 },
  { date: "Jan '26", revenue: 14200, mrr: 6800, users: 634 },
  { date: "Feb '26", revenue: 19800, mrr: 7200, users: 892 },
  { date: "Mar '26", revenue: 26450, mrr: 5950, users: 1529 },
];

export const activities: Activity[] = [
  {
    id: "1",
    type: "deploy",
    title: "Deployed to production",
    description: "AI Docs Generator v2.4.1 — 0 errors",
    time: "2 min ago",
    project: "AI Docs Generator",
  },
  {
    id: "2",
    type: "revenue",
    title: "New subscription",
    description: "Pro Plan — monthly",
    time: "14 min ago",
    project: "Resume AI",
    amount: 29,
  },
  {
    id: "3",
    type: "user",
    title: "847 active users",
    description: "All-time high on AI Docs Generator",
    time: "1 hr ago",
    project: "AI Docs Generator",
  },
  {
    id: "4",
    type: "revenue",
    title: "New subscription",
    description: "Starter Plan — annual",
    time: "2 hr ago",
    project: "SaaS Boilerplate",
    amount: 120,
  },
  {
    id: "5",
    type: "build",
    title: "Build started",
    description: "ThinkTank Analytics — initial scaffold",
    time: "3 hr ago",
    project: "ThinkTank Analytics",
  },
  {
    id: "6",
    type: "alert",
    title: "Cold Outreach Bot paused",
    description: "No revenue in 30 days — auto-paused",
    time: "Yesterday",
    project: "Cold Outreach Bot",
  },
  {
    id: "7",
    type: "revenue",
    title: "Stripe payout",
    description: "Weekly payout processed",
    time: "Yesterday",
    amount: 4820,
  },
  {
    id: "8",
    type: "deploy",
    title: "Resume AI v1.8.0",
    description: "New AI model upgrade deployed",
    time: "2 days ago",
    project: "Resume AI",
  },
];

export const kpis: KPI[] = [
  {
    label: "Total Revenue",
    value: 26450,
    change: 33.6,
    format: "currency",
  },
  {
    label: "Monthly Recurring Revenue",
    value: 5950,
    change: -17.4,
    format: "currency",
  },
  {
    label: "Total Users",
    value: 1529,
    change: 71.4,
    format: "number",
  },
  {
    label: "Active Projects",
    value: 3,
    change: 0,
    format: "number",
  },
];
