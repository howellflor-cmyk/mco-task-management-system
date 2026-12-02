// TaskForm.jsx
// When the form is submitted, it now calls addTask (received as a prop).

import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    // If the box is empty (or only spaces), stop here
    if (title.trim() === "") {
      return;
    }

    onAddTask(title.trim());
    setTitle("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2 className="task-form-title">Add New Task</h2>

      <div className="task-form-row">
        <input
          type="text"
          className="task-input"
          placeholder="Type a task title..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <button type="submit" className="add-button">
          Add Task
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
