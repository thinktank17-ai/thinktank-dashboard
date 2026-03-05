"use client";

import { projects } from "@/lib/data";
import { formatCurrency, formatNumber, formatPercent, cn } from "@/lib/utils";
import { ExternalLink, TrendingUp, TrendingDown, Minus } from "lucide-react";

const statusStyles: Record<string, { label: string; color: string; bg: string }> = {
  live: { label: "Live", color: "#22c55e", bg: "rgba(34,197,94,0.12)" },
  building: { label: "Building", color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
  paused: { label: "Paused", color: "#9aa3b8", bg: "rgba(154,163,184,0.12)" },
  planning: { label: "Planning", color: "#818cf8", bg: "rgba(129,140,248,0.12)" },
};

export default function ProjectsTable() {
  return (
    <div className="rounded-xl col-span-2"
      style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
      <div className="flex items-center justify-between px-5 py-4 border-b"
        style={{ borderColor: "var(--card-border)" }}>
        <h2 className="font-semibold text-white">All Projects</h2>
        <span className="text-xs px-2.5 py-1 rounded-full font-medium"
          style={{ background: "rgba(99,102,241,0.15)", color: "#818cf8" }}>
          {projects.length} total
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b" style={{ borderColor: "var(--card-border)" }}>
              {["Project", "Status", "Revenue", "MRR", "Users", "30d Change", ""].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-medium"
                  style={{ color: "var(--muted)" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map((p, i) => {
              const s = statusStyles[p.status];
              const isUp = p.change > 0;
              const isDown = p.change < 0;
              return (
                <tr key={p.id}
                  className="border-b transition-colors hover:bg-white/[0.02]"
                  style={{ borderColor: i === projects.length - 1 ? "transparent" : "var(--card-border)" }}>
                  {/* Name */}
                  <td className="px-5 py-3.5">
                    <div className="font-medium text-white">{p.name}</div>
                    <div className="text-xs mt-0.5 flex gap-1 flex-wrap" style={{ color: "var(--muted)" }}>
                      {p.tech.map((t) => (
                        <span key={t} className="bg-white/5 px-1.5 py-0.5 rounded text-xs">{t}</span>
                      ))}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                      style={{ background: s.bg, color: s.color }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: s.color }} />
                      {s.label}
                    </span>
                  </td>

                  {/* Revenue */}
                  <td className="px-5 py-3.5 font-semibold text-white">
                    {p.revenue > 0 ? formatCurrency(p.revenue) : "—"}
                  </td>

                  {/* MRR */}
                  <td className="px-5 py-3.5" style={{ color: p.mrr > 0 ? "#22c55e" : "var(--muted)" }}>
                    {p.mrr > 0 ? formatCurrency(p.mrr) : "—"}
                  </td>

                  {/* Users */}
                  <td className="px-5 py-3.5" style={{ color: "var(--foreground)" }}>
                    {p.users > 0 ? formatNumber(p.users) : "—"}
                  </td>

                  {/* Change */}
                  <td className="px-5 py-3.5">
                    <span className={cn(
                      "flex items-center gap-1 text-xs font-medium",
                      isUp && "text-green-400",
                      isDown && "text-red-400",
                      !isUp && !isDown && "text-gray-500"
                    )}>
                      {isUp && <TrendingUp size={12} />}
                      {isDown && <TrendingDown size={12} />}
                      {!isUp && !isDown && <Minus size={12} />}
                      {p.change === 0 ? "—" : formatPercent(p.change)}
                    </span>
                  </td>

                  {/* Link */}
                  <td className="px-5 py-3.5">
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer"
                        className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
                        style={{ color: "var(--muted)" }}>
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
