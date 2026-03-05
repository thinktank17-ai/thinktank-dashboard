"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { revenueData } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

type Metric = "revenue" | "mrr" | "users";

const metrics: { key: Metric; label: string; color: string }[] = [
  { key: "revenue", label: "Total Revenue", color: "#6366f1" },
  { key: "mrr", label: "MRR", color: "#22c55e" },
  { key: "users", label: "Users", color: "#f59e0b" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg p-3 text-sm shadow-xl"
      style={{ background: "#1e2235", border: "1px solid #252a3a" }}>
      <p className="font-semibold text-white mb-2">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="flex items-center gap-2" style={{ color: p.color }}>
          <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.color }} />
          {p.name}: {p.dataKey === "users" ? p.value.toLocaleString() : formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function RevenueChart() {
  const [active, setActive] = useState<Metric[]>(["revenue", "mrr"]);

  const toggle = (key: Metric) => {
    setActive((prev) =>
      prev.includes(key)
        ? prev.length > 1 ? prev.filter((k) => k !== key) : prev
        : [...prev, key]
    );
  };

  return (
    <div className="rounded-xl p-5 col-span-2"
      style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-semibold text-white">Revenue Over Time</h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>Sep 2025 – Mar 2026</p>
        </div>
        <div className="flex items-center gap-2">
          {metrics.map(({ key, label, color }) => (
            <button
              key={key}
              onClick={() => toggle(key)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: active.includes(key) ? `${color}20` : "transparent",
                border: `1px solid ${active.includes(key) ? color : "var(--card-border)"}`,
                color: active.includes(key) ? color : "var(--muted)",
              }}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: active.includes(key) ? color : "var(--muted)" }} />
              {label}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
          <defs>
            {metrics.map(({ key, color }) => (
              <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.25} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#252a3a" vertical={false} />
          <XAxis dataKey="date" tick={{ fill: "#9aa3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis
            tickFormatter={(v) => (v >= 1000 ? `$${v / 1000}k` : v)}
            tick={{ fill: "#9aa3b8", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={48}
          />
          <Tooltip content={<CustomTooltip />} />
          {metrics.map(({ key, label, color }) =>
            active.includes(key) ? (
              <Area
                key={key}
                type="monotone"
                dataKey={key}
                name={label}
                stroke={color}
                strokeWidth={2}
                fill={`url(#grad-${key})`}
                dot={false}
                activeDot={{ r: 5, fill: color }}
              />
            ) : null
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
