// History.jsx: every finished focus session, newest first.
// Pattern from: Lecture 05 (spread to copy, reduce to total) and Lecture 08 (map with key)
import { useContext } from "react";
import { Link } from "react-router";
import { GameContext } from "../GameContext.jsx";

export default function History() {
  const { sessions } = useContext(GameContext);
  const totalMinutes = sessions.reduce((sum, s) => sum + s.minutes, 0);
  const newestFirst = [...sessions].reverse();

  return (
    <>
      <h1>Session history</h1>

      {sessions.length === 0 ? (
        <section className="card">
          <p className="muted">No sessions yet. Start the timer on the dashboard, then press Finish.</p>
          <Link to="/app" className="btn">Go to the timer →</Link>
        </section>
      ) : (
        <section className="card">
          <p>
            {sessions.length} {sessions.length === 1 ? "session" : "sessions"}, {totalMinutes}{" "}
            {totalMinutes === 1 ? "minute" : "minutes"} of focus in total.
          </p>
          <ul className="list">
            {newestFirst.map((session, i) => (
              <li key={session.id} className="list-row">
                <span>Session {sessions.length - i}</span>
                <span>
                  {session.minutes} min · +{session.points} points
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
