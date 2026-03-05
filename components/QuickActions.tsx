"use client";

import { useState } from "react";
import { Plus, Rocket, GitBranch, BarChart2, Zap } from "lucide-react";

const actions = [
  {
    label: "New Project",
    description: "Scaffold a new Next.js app",
    icon: Plus,
    color: "#6366f1",
    bg: "rgba(99,102,241,0.15)",
  },
  {
    label: "Deploy Now",
    description: "Push to Vercel production",
    icon: Rocket,
    color: "#22c55e",
    bg: "rgba(34,197,94,0.15)",
  },
  {
    label: "New Branch",
    description: "Feature branch from main",
    icon: GitBranch,
    color: "#818cf8",
    bg: "rgba(129,140,248,0.15)",
  },
  {
    label: "Analytics",
    description: "View detailed metrics",
    icon: BarChart2,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.15)",
  },
];

export default function QuickActions() {
  const [loading, setLoading] = useState<string | null>(null);

  const handleClick = (label: string) => {
    setLoading(label);
    setTimeout(() => setLoading(null), 1500);
  };

  return (
    <div className="rounded-xl p-5"
      style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
      <div className="flex items-center gap-2 mb-4">
        <Zap size={15} style={{ color: "var(--accent-light)" }} />
        <h2 className="font-semibold text-white">Quick Actions</h2>
      </div>

      <div className="space-y-2">
        {actions.map(({ label, description, icon: Icon, color, bg }) => (
          <button
            key={label}
            onClick={() => handleClick(label)}
            className="w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all hover:bg-white/5 active:scale-[0.98]"
            style={{ border: "1px solid var(--card-border)" }}
          >
            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: bg }}>
              {loading === label ? (
                <div className="w-4 h-4 border-2 rounded-full animate-spin"
                  style={{ borderColor: `${color}40`, borderTopColor: color }} />
              ) : (
                <Icon size={16} style={{ color }} />
              )}
            </div>
            <div>
              <div className="text-sm font-medium text-white">{label}</div>
              <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
