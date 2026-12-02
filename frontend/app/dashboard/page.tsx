'use client';

import { KpiCard } from '@/components/KpiCard';
import { ChartCard } from '@/components/ChartCard';
import { Sidebar } from '@/components/Sidebar';
// import { apiGet } from '@/lib/api';
// import type { Kpis, DepartmentHeadcount, AttendancePoint } from '@/lib/types';

export default function DashboardPage() {
  // ─────────────────────────────────────────────────────────────
  // TODO 1: Fetch GET /dashboard/kpis and keep it in state, with
  //         loading and error handling.
  // TODO 2: Fetch GET /dashboard/headcount-by-department.
  // TODO 3 (bonus): Fetch GET /dashboard/attendance-trend.
  //
  // Then pass the values into the cards below and render a Recharts
  // chart inside each ChartCard. Types are in lib/types.ts and the
  // fetch helper is in lib/api.ts.
  // ─────────────────────────────────────────────────────────────

  return (
    <div className="shell">
      <Sidebar />

      <main className="main">
        <header className="page-head">
          <div>
            <h1 className="page-head__title">Workforce overview</h1>
            <p className="page-head__sub">Headcount, leave and attendance across all departments.</p>
          </div>
        </header>

        <div className="kpi-grid">
          <KpiCard label="Total employees" tone="teal" hint="All records" />
          <KpiCard label="Active staff" tone="green" hint="Currently working" />
          <KpiCard label="Pending leave requests" tone="amber" hint="Waiting for approval" />
          <KpiCard label="Attendance rate" tone="slate" hint="Last 30 days" />
        </div>

        <div className="chart-grid">
          <ChartCard
            title="Headcount by department"
            description="Employees who have not left, per department."
          />
          <ChartCard
            title="Attendance trend"
            description="Share of staff present each day, last 30 days."
          />
        </div>
      </main>
    </div>
  );
}
