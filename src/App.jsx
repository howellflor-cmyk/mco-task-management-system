// App.jsx
// The main component. It now sends the sample tasks to the task list.

import "./styles/App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import TaskList from "./components/TaskList";
import { sampleTasks } from "./data/sampleTasks";

function App() {
  return (
    <div className="dashboard">
      <Sidebar />

      <main className="main-content">
        <Header />
        <SummaryCards />
        <TaskList tasks={sampleTasks} />
      </main>
    </div>
  );
}

export default App;
