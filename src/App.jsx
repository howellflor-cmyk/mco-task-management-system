// App.jsx
// The main component. It now also shows the task list.

import "./styles/App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div className="dashboard">
      {/* Left side: the sidebar component */}
      <Sidebar />

      {/* Right side: the header, summary cards, and task list */}
      <main className="main-content">
        <Header />
        <SummaryCards />
        <TaskList />
      </main>
    </div>
  );
}

export default App;
