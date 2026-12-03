// FocusTimer.jsx: start, pause, finish or cancel a focus session.
// The timer itself lives in GameContext, so it keeps going when you change pages.
// Pattern from: Lecture 09 (onClick, ternary labels) and Sharing State (useContext)
import { useContext } from "react";
import { GameContext } from "../GameContext.jsx";
import { POINTS_PER_MINUTE } from "../data/rules.js";

export default function FocusTimer() {
  const { running, seconds, goal, start, pause, cancel, finish } = useContext(GameContext);

  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, "0");
  const goalReached = seconds >= goal * 60;
  const startLabel = running ? "Pause" : seconds > 0 ? "Resume" : "Start";

  return (
    <section className="card timer-card" aria-labelledby="timer-title">
      <h2 id="timer-title">Focus timer</h2>

      <p className={running ? "timer-clock is-running" : "timer-clock"}>
        {mins}:{secs}
      </p>

      <label htmlFor="goal-progress" className="muted">
        Goal: {goal} minutes
      </label>
      <progress id="goal-progress" value={Math.min(seconds, goal * 60)} max={goal * 60} />

      <p className="muted">
        {goalReached
          ? "Goal reached! Press Finish to collect your points."
          : `Earn ${POINTS_PER_MINUTE} point for every full minute.`}
      </p>

      <div className="btn-row">
        <button type="button" className="btn btn--primary" onClick={running ? pause : start}>
          {startLabel}
        </button>
        <button type="button" className="btn" onClick={finish} disabled={seconds === 0}>
          Finish
        </button>
        <button type="button" className="btn btn--ghost" onClick={cancel} disabled={seconds === 0}>
          Cancel
        </button>
      </div>
    </section>
  );
}
