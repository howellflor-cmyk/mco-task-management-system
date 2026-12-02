// TaskForm.jsx
// The form now remembers what the user types.

import { useState } from "react";

function TaskForm() {
  // title = the text currently in the box. It starts empty.
  const [title, setTitle] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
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
