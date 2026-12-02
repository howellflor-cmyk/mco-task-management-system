// App.jsx
// The main component. It now also shows the summary cards.

import "./styles/App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";

function App() {
  return (
    <div className="dashboard">
      {/* Left side: the sidebar component */}
      <Sidebar />

      {/* Right side: the header, summary cards, and tasks */}
      <main className="main-content">
        <Header />
        <SummaryCards />
        <p>Task content will go here.</p>
      </main>
    </div>
  );
}

export default App;
