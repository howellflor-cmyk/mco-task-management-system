// App.jsx
// The main component. It now uses the Sidebar and Header components.

import "./styles/App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

function App() {
  return (
    <div className="dashboard">
      {/* Left side: the sidebar component */}
      <Sidebar />

      {/* Right side: the header and the main content */}
      <main className="main-content">
        <Header />
        <p>Task content will go here.</p>
      </main>
    </div>
  );
}

export default App;
