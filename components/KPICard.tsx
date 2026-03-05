import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn, formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import type { KPI } from "@/lib/data";

export default function KPICard({ kpi }: { kpi: KPI }) {
  const isUp = kpi.change > 0;
  const isDown = kpi.change < 0;
  const isFlat = kpi.change === 0;

  const display =
    kpi.format === "currency"
      ? formatCurrency(kpi.value)
      : kpi.format === "percent"
      ? `${kpi.value}%`
      : formatNumber(kpi.value);

  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-3"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium" style={{ color: "var(--muted)" }}>
          {kpi.label}
        </span>
        <span
          className={cn(
            "flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full",
            isUp && "text-green-400 bg-green-400/10",
            isDown && "text-red-400 bg-red-400/10",
            isFlat && "bg-white/5"
          )}
          style={isFlat ? { color: "var(--muted)" } : {}}
        >
          {isUp && <TrendingUp size={11} />}
          {isDown && <TrendingDown size={11} />}
          {isFlat && <Minus size={11} />}
          {isFlat ? "—" : formatPercent(kpi.change)}
        </span>
      </div>

      <div className="text-3xl font-bold text-white tracking-tight">{display}</div>

      <div className="text-xs" style={{ color: "var(--muted)" }}>
        {isFlat
          ? "No change from last month"
          : `${isUp ? "Up" : "Down"} ${Math.abs(kpi.change).toFixed(1)}% from last month`}
      </div>
    </div>
  );
}
