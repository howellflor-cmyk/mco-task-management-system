// TaskList.jsx
// This component shows the list of tasks.
// For now it only shows a title and an empty message.

function TaskList() {
  return (
    <section className="task-list">
      <h2 className="task-list-title">My Tasks</h2>
      <p className="task-list-empty">No tasks yet.</p>
    </section>
  );
}

export default TaskList;
