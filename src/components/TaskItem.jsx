// TaskItem.jsx
// This component shows ONE task in the list.
// It receives the task through "props" (information passed from a parent component).

function TaskItem({ task }) {
  return (
    <li className="task-item">
      <span className="task-title">{task.title}</span>
      <span className={"task-status " + task.status}>{task.status}</span>
    </li>
  );
}

export default TaskItem;
