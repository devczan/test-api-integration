# StaffDesk dashboard (interview exercise)

Next.js 15 + TypeScript + Recharts. The page layout is finished. Your job is to connect it to the NestJS API.

## Run it
```bash
pnpm install        # or npm install
pnpm dev            # http://localhost:3000
```
The API is expected at `http://localhost:3001/api` (see `.env.local`).

## Your tasks (about 20-30 minutes)
1. **Backend:** add `GET /api/dashboard/kpis` returning `{ totalEmployees, activeStaff, pendingLeaves, attendanceRate }`.
2. **Backend:** add `GET /api/dashboard/headcount-by-department` returning `[{ department, count }]`.
3. **Frontend:** in `app/dashboard/page.tsx`, fetch both endpoints and fill the four KPI cards. Handle loading and error states.
4. **Frontend:** render a Recharts bar chart for headcount inside its `ChartCard`.
5. **Bonus:** `GET /api/dashboard/attendance-trend` returning `[{ date, rate }]` and a line chart for it.

## Already provided
- `lib/api.ts`: `apiGet<T>(path)` helper
- `lib/types.ts`: the response shapes the UI expects
- `components/KpiCard.tsx` and `components/ChartCard.tsx`: both support `loading` and `error` props
