// Landing.jsx: the first screen. Says what the app is and gives one clear next step.
// Pattern from: Lecture 18, step 4 (landing page with Link) and your Milestone 1 start screen
import { Link } from "react-router";
import { POINTS_PER_MINUTE, TASK_REWARD } from "../data/rules.js";

export default function Landing() {
  return (
    <main className="landing">
      <section className="start-screen" aria-labelledby="game-title">
        <div className="brand-mark" aria-hidden="true">
          <span className="brand-mark__hourglass">
            <span className="brand-mark__sand" />
          </span>
        </div>

        <p className="eyebrow">A study adventure</p>
        <h1 id="game-title">
          Time <span>Dungeon</span>
        </h1>

        <p className="description">
          Turn focused study time into adventure. Earn points, gear up your hero, and watch your
          character grow with every session.
        </p>

        <div className="btn-row btn-row--center">
          <Link to="/app" className="btn btn--primary btn--big">
            Start adventure →
          </Link>
          <Link to="/register" className="btn btn--big">Create account</Link>
        </div>
        <p className="muted">
          Already playing? <Link to="/login">Log in</Link>
        </p>
      </section>

      <section className="how-it-works" aria-labelledby="how-title">
        <h2 id="how-title">How it works</h2>
        <ol className="steps">
          <li>
            <span className="step-icon" aria-hidden="true">⏳</span>
            <h3>Focus</h3>
            <p>Start the timer while you study. Every full minute earns {POINTS_PER_MINUTE} point.</p>
          </li>
          <li>
            <span className="step-icon" aria-hidden="true">✅</span>
            <h3>Finish quests</h3>
            <p>Add your tasks. Completing one pays {TASK_REWARD} points, once.</p>
          </li>
          <li>
            <span className="step-icon" aria-hidden="true">🗡️</span>
            <h3>Gear up</h3>
            <p>Spend points on a sword, a shield and a cape for your hero.</p>
          </li>
        </ol>
      </section>
    </main>
  );
}
