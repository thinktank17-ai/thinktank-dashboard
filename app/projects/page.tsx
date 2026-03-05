import Header from "@/components/Header";
import ProjectsTable from "@/components/ProjectsTable";
import { projects } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

const statusCounts = projects.reduce((acc, p) => {
  acc[p.status] = (acc[p.status] || 0) + 1;
  return acc;
}, {} as Record<string, number>);

export default function ProjectsPage() {
  return (
    <>
      <Header title="Projects" />
      <div className="flex-1 p-6 space-y-6">
        {/* Status summary */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Live", key: "live", color: "#22c55e" },
            { label: "Building", key: "building", color: "#f59e0b" },
            { label: "Paused", key: "paused", color: "#9aa3b8" },
            { label: "Planning", key: "planning", color: "#818cf8" },
          ].map(({ label, key, color }) => (
            <div key={key} className="rounded-xl p-4"
              style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                <span className="text-sm font-medium" style={{ color: "var(--muted)" }}>{label}</span>
              </div>
              <div className="text-3xl font-bold text-white">{statusCounts[key] || 0}</div>
            </div>
          ))}
        </div>

        {/* Revenue summary */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Total Revenue Generated", value: formatCurrency(projects.reduce((s, p) => s + p.revenue, 0)) },
            { label: "Combined MRR", value: formatCurrency(projects.reduce((s, p) => s + p.mrr, 0)) },
            { label: "Total Users Across Projects", value: projects.reduce((s, p) => s + p.users, 0).toLocaleString() },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-xl p-4"
              style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-xs mb-2" style={{ color: "var(--muted)" }}>{label}</div>
              <div className="text-2xl font-bold text-white">{value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2">
          <ProjectsTable />
        </div>
      </div>
    </>
  );
}
