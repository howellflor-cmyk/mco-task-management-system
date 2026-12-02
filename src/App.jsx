// App.jsx
// The main component. It now also shows the add-task form.

import "./styles/App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { sampleTasks } from "./data/sampleTasks";

function App() {
  return (
    <div className="dashboard">
      <Sidebar />

      <main className="main-content">
        <Header />
        <SummaryCards />
        <TaskForm />
        <TaskList tasks={sampleTasks} />
      </main>
    </div>
  );
}

export default App;
