// Tasks.jsx: add, edit and complete your tasks. Completing one pays points once.
// Pattern from: Lecture 09 (controlled input, preventDefault, [...old, new]),
// Lecture 05 (map + spread to update one item) and Lecture 15 (error shown with role="alert")
import { useContext, useState } from "react";
import { GameContext } from "../GameContext.jsx";
import { TASK_REWARD } from "../data/rules.js";
import SampleTasks from "../components/SampleTasks.jsx";

export default function Tasks() {
  const { tasks, setTasks, completeTask } = useContext(GameContext);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (title.trim() === "") {
      setError("Enter a task name.");
      return;
    }
    if (editingId === null) {
      setTasks([...tasks, { id: Date.now(), title: title.trim(), rewarded: false }]);
      setMessage("Task added.");
    } else {
      setTasks(tasks.map((t) => (t.id === editingId ? { ...t, title: title.trim() } : t)));
      setMessage("Task updated.");
      setEditingId(null);
    }
    setTitle("");
    setError("");
  }

  function startEdit(task) {
    setEditingId(task.id);
    setTitle(task.title);
    setError("");
  }

  function cancelEdit() {
    setEditingId(null);
    setTitle("");
    setError("");
  }

  function complete(task) {
    completeTask(task.id);
    setMessage(`Quest complete! +${TASK_REWARD} points`);
  }

  return (
    <>
      <h1>Tasks</h1>

      <div className="two-col">
        <section className="card" aria-labelledby="my-tasks-title">
          <h2 id="my-tasks-title">My quests</h2>

          <form onSubmit={handleSubmit} noValidate className="inline-form">
            <div className="field">
              <label htmlFor="task-title">{editingId === null ? "New task" : "Edit task"}</label>
              <input
                id="task-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-invalid={error !== ""}
                aria-describedby="task-error"
                placeholder="Read chapter 4"
              />
              <p id="task-error" className="error" role="alert">{error}</p>
            </div>
            <div className="btn-row">
              <button type="submit" className="btn btn--primary">
                {editingId === null ? "Add task" : "Save changes"}
              </button>
              {editingId !== null && (
                <button type="button" className="btn btn--ghost" onClick={cancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </form>

          <p role="status" className="success">{message}</p>

          {tasks.length === 0 ? (
            <p className="muted">No tasks yet. Add one above or grab one from the quest board.</p>
          ) : (
            <ul className="list">
              {tasks.map((task) => (
                <li key={task.id} className={task.rewarded ? "list-row is-done" : "list-row"}>
                  <span>{task.rewarded ? "✅ " : ""}{task.title}</span>
                  <span className="btn-row">
                    <button
                      type="button"
                      className="btn"
                      onClick={() => startEdit(task)}
                      disabled={task.rewarded}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() => complete(task)}
                      disabled={task.rewarded}
                    >
                      {task.rewarded ? "Done" : `Complete +${TASK_REWARD}`}
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <SampleTasks />
      </div>
    </>
  );
}
