import Header from "@/components/Header";
import KPICard from "@/components/KPICard";
import RevenueChart from "@/components/RevenueChart";
import ActivityFeed from "@/components/ActivityFeed";
import ProjectsTable from "@/components/ProjectsTable";
import MRRDonut from "@/components/MRRDonut";
import QuickActions from "@/components/QuickActions";
import { kpis } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Header title="Overview" />
      <div className="flex-1 p-6 space-y-6">
        {/* KPI Row */}
        <div className="grid grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <KPICard key={kpi.label} kpi={kpi} />
          ))}
        </div>

        {/* Charts + Quick Actions */}
        <div className="grid grid-cols-3 gap-4">
          <RevenueChart />
          <QuickActions />
        </div>

        {/* MRR Donut + Activity */}
        <div className="grid grid-cols-3 gap-4">
          <MRRDonut />
          <div className="col-span-2">
            <ActivityFeed />
          </div>
        </div>

        {/* Projects Table */}
        <div className="grid grid-cols-2 gap-4">
          <ProjectsTable />
        </div>
      </div>
    </>
  );
}
