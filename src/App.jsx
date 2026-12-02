// App.jsx
// App now has an addTask function and gives it to the form.

import { useState } from "react";
import "./styles/App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { sampleTasks } from "./data/sampleTasks";

function App() {
  const [tasks, setTasks] = useState(sampleTasks);

  // Makes a new task and adds it to the end of the list
  function addTask(title) {
    const newTask = {
      id: Date.now(), // the current time in milliseconds makes a unique id
      title: title,
      status: "pending",
    };
    setTasks([newTask, ...tasks]);
  }

  return (
    <div className="dashboard">
      <Sidebar />

      <main className="main-content">
        <Header />
        <SummaryCards />
        <TaskForm onAddTask={addTask} />
        <TaskList tasks={tasks} />
      </main>
    </div>
  );
}

export default App;
