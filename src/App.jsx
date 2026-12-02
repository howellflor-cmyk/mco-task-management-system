// App.jsx
// The main component. It now has a dashboard layout with two parts:
// a sidebar (left) and a main content area (right).

import "./styles/App.css";

function App() {
  return (
    <div className="dashboard">
      {/* Left side: the sidebar. We will add the menu in Commit 5. */}
      <aside className="sidebar">
        <p>Sidebar</p>
      </aside>

      {/* Right side: the main content. We will add the header and tasks later. */}
      <main className="main-content">
        <p>Main content area</p>
      </main>
    </div>
  );
}

export default App;
