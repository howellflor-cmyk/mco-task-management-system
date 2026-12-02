// App.jsx
// The tasks are now stored in "state", so React can remember them.

import { useState } from "react";
import "./styles/App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { sampleTasks } from "./data/sampleTasks";

function App() {
  // tasks = the current list. It starts with our sample tasks.
  const [tasks] = useState(sampleTasks);

  return (
    <div className="dashboard">
      <Sidebar />

      <main className="main-content">
        <Header />
        <SummaryCards />
        <TaskForm />
        <TaskList tasks={tasks} />
      </main>
    </div>
  );
}

export default App;
