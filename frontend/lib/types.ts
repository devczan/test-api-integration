// Shapes the dashboard expects from the API.
// The backend should return JSON matching these exactly.

export type Kpis = {
  totalEmployees: number;
  activeStaff: number;
  pendingLeaves: number;
  attendanceRate: number; // percent, e.g. 92.4
};

export type DepartmentHeadcount = {
  department: string;
  count: number;
};

export type AttendancePoint = {
  date: string; // YYYY-MM-DD
  rate: number; // percent present that day
};
