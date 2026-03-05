"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  TrendingUp,
  Zap,
  Settings,
  Rocket,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/revenue", label: "Revenue", icon: TrendingUp },
  { href: "/deploys", label: "Deploys", icon: Zap },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const path = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-60 flex flex-col z-20"
      style={{ background: "var(--card)", borderRight: "1px solid var(--card-border)" }}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b" style={{ borderColor: "var(--card-border)" }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: "var(--accent)" }}>
          <Rocket size={16} className="text-white" />
        </div>
        <div>
          <div className="font-bold text-sm tracking-tight text-white">ThinkTank</div>
          <div className="text-xs" style={{ color: "var(--muted)" }}>Revenue OS</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                active
                  ? "text-white"
                  : "hover:text-white"
              )}
              style={{
                background: active ? "rgba(99,102,241,0.15)" : "transparent",
                color: active ? "white" : "var(--muted)",
              }}
            >
              <Icon size={17} className={active ? "text-indigo-400" : ""} />
              {label}
              {active && <ChevronRight size={14} className="ml-auto text-indigo-400" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom card */}
      <div className="p-4 m-3 rounded-xl" style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)" }}>
        <div className="text-xs font-semibold text-white mb-1">Builder Active</div>
        <div className="text-xs" style={{ color: "var(--muted)" }}>Claude Sonnet · Mac Mini M4</div>
        <div className="mt-2 flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-400">Online</span>
        </div>
      </div>
    </aside>
  );
}
