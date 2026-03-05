import { activities } from "@/lib/data";
import { Zap, DollarSign, Users, Hammer, AlertTriangle } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const iconMap = {
  deploy: { Icon: Zap, color: "#6366f1", bg: "rgba(99,102,241,0.15)" },
  revenue: { Icon: DollarSign, color: "#22c55e", bg: "rgba(34,197,94,0.15)" },
  user: { Icon: Users, color: "#f59e0b", bg: "rgba(245,158,11,0.15)" },
  build: { Icon: Hammer, color: "#818cf8", bg: "rgba(129,140,248,0.15)" },
  alert: { Icon: AlertTriangle, color: "#ef4444", bg: "rgba(239,68,68,0.15)" },
};

export default function ActivityFeed() {
  return (
    <div className="rounded-xl p-5"
      style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-white">Recent Activity</h2>
        <span className="text-xs font-medium" style={{ color: "var(--accent-light)" }}>
          Live feed
        </span>
      </div>

      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {activities.map((a) => {
          const { Icon, color, bg } = iconMap[a.type];
          return (
            <div key={a.id} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: bg }}>
                <Icon size={14} style={{ color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-medium text-white truncate">{a.title}</span>
                  {a.amount != null && (
                    <span className="text-xs font-bold text-green-400 flex-shrink-0">
                      +{formatCurrency(a.amount)}
                    </span>
                  )}
                </div>
                <p className="text-xs mt-0.5 truncate" style={{ color: "var(--muted)" }}>
                  {a.description}
                  {a.project && ` · ${a.project}`}
                </p>
              </div>
              <span className="text-xs flex-shrink-0 mt-0.5" style={{ color: "var(--muted)" }}>
                {a.time}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
