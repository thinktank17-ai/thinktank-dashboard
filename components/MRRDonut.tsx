"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { projects } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#818cf8", "#ec4899"];

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg p-2.5 text-sm shadow-xl"
      style={{ background: "#1e2235", border: "1px solid #252a3a" }}>
      <p className="font-semibold text-white">{payload[0].name}</p>
      <p style={{ color: payload[0].payload.fill }}>{formatCurrency(payload[0].value)} MRR</p>
    </div>
  );
};

export default function MRRDonut() {
  const data = projects
    .filter((p) => p.mrr > 0)
    .map((p, i) => ({ name: p.name, value: p.mrr, fill: COLORS[i % COLORS.length] }));

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="rounded-xl p-5"
      style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
      <h2 className="font-semibold text-white mb-1">MRR Breakdown</h2>
      <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By project</p>

      <div className="relative">
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-lg font-bold text-white">{formatCurrency(total)}</div>
          <div className="text-xs" style={{ color: "var(--muted)" }}>Total MRR</div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 space-y-1.5">
        {data.map((d) => (
          <div key={d.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: d.fill }} />
              <span style={{ color: "var(--muted)" }}>{d.name}</span>
            </div>
            <span className="font-medium text-white">{formatCurrency(d.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
