// Settings.jsx: change the focus goal, and read the rules of the game.
// Pattern from: Forms and Validation in React (validate on submit, message under the field)
import { useContext, useState } from "react";
import { GameContext } from "../GameContext.jsx";
import { POINTS_PER_MINUTE, TASK_REWARD } from "../data/rules.js";

function validateGoal(text) {
  const n = Number(text);
  if (text === "" || !Number.isInteger(n)) {
    return "Enter a whole number of minutes.";
  }
  if (n < 1 || n > 120) {
    return "Pick a goal between 1 and 120 minutes.";
  }
  return "";
}

export default function Settings() {
  const { goal, setGoal } = useContext(GameContext);
  const [text, setText] = useState(String(goal));
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const problem = validateGoal(text);
    setError(problem);
    setSaved(problem === "");
    if (problem === "") {
      setGoal(Number(text));
    }
  }

  return (
    <>
      <h1>Settings</h1>

      <div className="two-col">
        <form className="card" onSubmit={handleSubmit} noValidate>
          <h2>Timer</h2>
          <div className="field">
            <label htmlFor="goal">Focus goal (minutes)</label>
            <input
              id="goal"
              type="number"
              min="1"
              max="120"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setSaved(false);
              }}
              aria-invalid={error !== ""}
              aria-describedby="goal-error"
            />
            <p id="goal-error" className="error">{error}</p>
          </div>
          <button type="submit" className="btn btn--primary">Save</button>
          <p role="status" className="success">{saved ? "Saved." : ""}</p>
        </form>

        <section className="card" aria-labelledby="rules-title">
          <h2 id="rules-title">Rules of the dungeon</h2>
          <ul className="rules">
            <li>Every full minute of focus earns {POINTS_PER_MINUTE} point, paid when you press Finish.</li>
            <li>Pause stops the clock. Resume picks up where you left off.</li>
            <li>Cancel ends the session with no points.</li>
            <li>Completing a task earns {TASK_REWARD} points, and each task pays only once.</li>
            <li>Each upgrade can be bought once.</li>
            <li>This is a demo: reloading the page resets your progress.</li>
          </ul>
        </section>
      </div>
    </>
  );
}
