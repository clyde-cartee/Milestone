// Dashboard.jsx: the main game screen: your hero, the timer, and your next quests.
// Pattern from: Lecture 08 (a screen built from components), Lecture 09 (filter) and
// Lecture 16 (empty state)
import { useContext } from "react";
import { Link } from "react-router";
import { GameContext } from "../GameContext.jsx";
import Character from "../components/Character.jsx";
import FocusTimer from "../components/FocusTimer.jsx";

export default function Dashboard() {
  const { user, tasks } = useContext(GameContext);
  const open = tasks.filter((task) => !task.rewarded);

  return (
    <>
      <h1>{user ? `Welcome back, ${user.split("@")[0]}` : "Welcome, Guest"}</h1>

      <div className="dashboard-grid">
        <Character />
        <FocusTimer />

        <section className="card" aria-labelledby="next-title">
          <h2 id="next-title">Next quests</h2>
          {open.length === 0 ? (
            <p className="muted">No open tasks. Add some to earn bonus points.</p>
          ) : (
            <ul className="list">
              {open.slice(0, 4).map((task) => (
                <li key={task.id} className="list-row">{task.title}</li>
              ))}
            </ul>
          )}
          <Link to="/app/tasks" className="btn">Go to tasks →</Link>
        </section>
      </div>
    </>
  );
}
