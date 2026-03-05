import Header from "@/components/Header";
import { Zap, CheckCircle2, Clock, XCircle } from "lucide-react";

const deploys = [
  { id: "d1", project: "AI Docs Generator", version: "v2.4.1", status: "success", branch: "main", duration: "42s", time: "2 min ago", commit: "fix: improve PDF parsing edge cases" },
  { id: "d2", project: "Resume AI", version: "v1.8.0", status: "success", branch: "main", duration: "38s", time: "2 days ago", commit: "feat: upgrade to Claude 3.5 Sonnet" },
  { id: "d3", project: "SaaS Boilerplate", version: "v1.2.3", status: "success", branch: "main", duration: "51s", time: "3 days ago", commit: "fix: Stripe webhook signature validation" },
  { id: "d4", project: "Cold Outreach Bot", version: "v0.9.1", status: "failed", branch: "feature/retry-logic", duration: "12s", time: "5 days ago", commit: "feat: exponential backoff" },
  { id: "d5", project: "AI Docs Generator", version: "v2.4.0", status: "success", branch: "main", duration: "44s", time: "1 week ago", commit: "feat: add DOCX export support" },
  { id: "d6", project: "Resume AI", version: "v1.7.5", status: "success", branch: "main", duration: "36s", time: "1 week ago", commit: "fix: layout shift on mobile" },
  { id: "d7", project: "SaaS Boilerplate", version: "v1.2.2", status: "building", branch: "feature/dark-mode", duration: "—", time: "Just now", commit: "feat: full dark mode support" },
];

const statusIcon = {
  success: <CheckCircle2 size={15} className="text-green-400" />,
  failed: <XCircle size={15} className="text-red-400" />,
  building: <Clock size={15} className="text-yellow-400" />,
};

const statusStyle = {
  success: { color: "#22c55e", bg: "rgba(34,197,94,0.12)", label: "Success" },
  failed: { color: "#ef4444", bg: "rgba(239,68,68,0.12)", label: "Failed" },
  building: { color: "#f59e0b", bg: "rgba(245,158,11,0.12)", label: "Building" },
};

export default function DeploysPage() {
  const counts = deploys.reduce((a, d) => ({ ...a, [d.status]: (a[d.status as keyof typeof a] || 0) + 1 }), {} as any);

  return (
    <>
      <Header title="Deploys" />
      <div className="flex-1 p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Successful Deploys", value: counts.success || 0, color: "#22c55e" },
            { label: "Failed Deploys", value: counts.failed || 0, color: "#ef4444" },
            { label: "In Progress", value: counts.building || 0, color: "#f59e0b" },
          ].map(({ label, value, color }) => (
            <div key={label} className="rounded-xl p-5"
              style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-sm mb-2" style={{ color: "var(--muted)" }}>{label}</div>
              <div className="text-3xl font-bold" style={{ color }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Deploy log */}
        <div className="rounded-xl" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="flex items-center gap-2 px-5 py-4 border-b" style={{ borderColor: "var(--card-border)" }}>
            <Zap size={16} style={{ color: "var(--accent-light)" }} />
            <h2 className="font-semibold text-white">Deploy Log</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--card-border)" }}>
                {["Project", "Version", "Status", "Branch", "Commit", "Duration", "Time"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-medium" style={{ color: "var(--muted)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {deploys.map((d, i) => {
                const s = statusStyle[d.status as keyof typeof statusStyle];
                return (
                  <tr key={d.id} className="border-b hover:bg-white/[0.02] transition-colors"
                    style={{ borderColor: i === deploys.length - 1 ? "transparent" : "var(--card-border)" }}>
                    <td className="px-5 py-3.5 font-medium text-white">{d.project}</td>
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-xs px-2 py-1 rounded" style={{ background: "rgba(255,255,255,0.05)", color: "var(--muted)" }}>
                        {d.version}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{ background: s.bg, color: s.color }}>
                        {statusIcon[d.status as keyof typeof statusIcon]}
                        {s.label}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>{d.branch}</span>
                    </td>
                    <td className="px-5 py-3.5 max-w-xs">
                      <span className="text-xs truncate block" style={{ color: "var(--foreground)" }}>{d.commit}</span>
                    </td>
                    <td className="px-5 py-3.5 text-xs" style={{ color: "var(--muted)" }}>{d.duration}</td>
                    <td className="px-5 py-3.5 text-xs" style={{ color: "var(--muted)" }}>{d.time}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
