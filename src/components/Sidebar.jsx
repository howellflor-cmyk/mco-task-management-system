// Sidebar.jsx
// This component shows the left navigation menu.

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">MCO Tasks</h2>

      <nav>
        <ul className="sidebar-menu">
          <li className="sidebar-item active">Dashboard</li>
          <li className="sidebar-item">All Tasks</li>
          <li className="sidebar-item">Completed</li>
          <li className="sidebar-item">Pending</li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
