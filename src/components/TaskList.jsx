// TaskList.jsx
// This component shows the list of tasks.
// It receives the tasks as props and shows one TaskItem for each.

import TaskItem from "./TaskItem";

function TaskList({ tasks }) {
  return (
    <section className="task-list">
      <h2 className="task-list-title">My Tasks</h2>

      {tasks.length === 0 ? (
        <p className="task-list-empty">No tasks yet.</p>
      ) : (
        <ul className="task-items">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default TaskList;
