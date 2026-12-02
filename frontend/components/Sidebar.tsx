const NAV = [
  { label: 'Dashboard', active: true },
  { label: 'Employees', active: false },
  { label: 'Leave', active: false },
  { label: 'Attendance', active: false },
  { label: 'Compliance', active: false },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__mark" aria-hidden="true" />
        <span>StaffDesk</span>
      </div>
      <nav aria-label="Main">
        <ul className="sidebar__list">
          {NAV.map((item) => (
            <li key={item.label}>
              {item.active ? (
                <a className="sidebar__link sidebar__link--active" href="/dashboard" aria-current="page">
                  {item.label}
                </a>
              ) : (
                <span className="sidebar__link sidebar__link--off" aria-disabled="true">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
