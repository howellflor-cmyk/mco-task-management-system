// TaskForm.jsx
// Now shows an error message when the user tries to add an empty task.

import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (title.trim() === "") {
      setError("Please type a task title.");
      return;
    }

    onAddTask(title.trim());
    setTitle("");
    setError("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2 className="task-form-title">Add New Task</h2>

      <div className="task-form-row">
        <input
          type="text"
          className="task-input"
          placeholder="Type a task title..."
          maxLength={60}
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setError("");
          }}
        />
        <button type="submit" className="add-button">
          Add Task
        </button>
      </div>

      {error && <p className="task-form-error">{error}</p>}
    </form>
  );
}

export default TaskForm;
