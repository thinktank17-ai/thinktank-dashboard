import Header from "@/components/Header";
import RevenueChart from "@/components/RevenueChart";
import MRRDonut from "@/components/MRRDonut";
import { revenueData, projects } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function RevenuePage() {
  const latest = revenueData[revenueData.length - 1];
  const prev = revenueData[revenueData.length - 2];
  const growth = (((latest.revenue - prev.revenue) / prev.revenue) * 100).toFixed(1);

  return (
    <>
      <Header title="Revenue" />
      <div className="flex-1 p-6 space-y-6">
        {/* Top stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "This Month Revenue", value: formatCurrency(latest.revenue), sub: `+${growth}% vs last month`, positive: true },
            { label: "Current MRR", value: formatCurrency(latest.mrr), sub: "Monthly Recurring Revenue" },
            { label: "Avg Revenue/User", value: formatCurrency(Math.round(latest.revenue / latest.users)), sub: `${latest.users.toLocaleString()} total users` },
          ].map(({ label, value, sub, positive }) => (
            <div key={label} className="rounded-xl p-5"
              style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-sm mb-2" style={{ color: "var(--muted)" }}>{label}</div>
              <div className="text-3xl font-bold text-white mb-1">{value}</div>
              <div className="text-xs" style={{ color: positive ? "#22c55e" : "var(--muted)" }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-3 gap-4">
          <RevenueChart />
          <MRRDonut />
        </div>

        {/* Revenue table */}
        <div className="rounded-xl" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="px-5 py-4 border-b" style={{ borderColor: "var(--card-border)" }}>
            <h2 className="font-semibold text-white">Monthly Breakdown</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--card-border)" }}>
                {["Month", "Revenue", "MRR", "Users", "MoM Growth"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-medium" style={{ color: "var(--muted)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...revenueData].reverse().map((row, i, arr) => {
                const prev = arr[i + 1];
                const growth = prev ? (((row.revenue - prev.revenue) / prev.revenue) * 100).toFixed(1) : null;
                return (
                  <tr key={row.date} className="border-b hover:bg-white/[0.02] transition-colors"
                    style={{ borderColor: i === arr.length - 1 ? "transparent" : "var(--card-border)" }}>
                    <td className="px-5 py-3.5 font-medium text-white">{row.date}</td>
                    <td className="px-5 py-3.5 text-white font-semibold">{formatCurrency(row.revenue)}</td>
                    <td className="px-5 py-3.5" style={{ color: "#22c55e" }}>{formatCurrency(row.mrr)}</td>
                    <td className="px-5 py-3.5" style={{ color: "var(--foreground)" }}>{row.users.toLocaleString()}</td>
                    <td className="px-5 py-3.5">
                      {growth !== null ? (
                        <span style={{ color: parseFloat(growth) >= 0 ? "#22c55e" : "#ef4444" }}>
                          {parseFloat(growth) >= 0 ? "+" : ""}{growth}%
                        </span>
                      ) : <span style={{ color: "var(--muted)" }}>—</span>}
                    </td>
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
