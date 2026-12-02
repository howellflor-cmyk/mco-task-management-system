// App.jsx
// The main component. It now uses the Sidebar component.

import "./styles/App.css";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="dashboard">
      {/* Left side: the sidebar component */}
      <Sidebar />

      {/* Right side: the main content. We will add the header and tasks later. */}
      <main className="main-content">
        <p>Main content area</p>
      </main>
    </div>
  );
}

export default App;
