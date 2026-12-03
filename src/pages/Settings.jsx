// Settings.jsx: change the focus goal, pick your hero's colors, and read the rules of the game.

import { useContext, useState } from "react";
import { GameContext } from "../GameContext.jsx";
import { POINTS_PER_MINUTE, TASK_REWARD } from "../data/rules.js";
import { PALETTE, PARTS, DEFAULT_COLORS } from "../data/colors.js";
import Character from "../components/Character.jsx";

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
  const { goal, setGoal, colors, setColors, owned } = useContext(GameContext);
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
            <li>Progress is saved in this browser. A reload resets only a timer that has not been finished.</li>
          </ul>
        </section>
      </div>

      <section className="card" aria-labelledby="colors-title" style={{ marginTop: "var(--space-3)" }}>
        <h2 id="colors-title">Character colors</h2>
        <div className="color-layout">
          <Character small />

          <div>
            {PARTS.map((part) => (
              <fieldset className="color-group" key={part.key}>
                <legend>
                  {part.label}
                  {part.key === "cape" && !owned.includes("cape") && (
                    <span className="muted"> (shows once you own the Cape)</span>
                  )}
                </legend>
                <div className="swatches">
                  {PALETTE.map((color) => (
                    <label className="swatch" key={color.hex} style={{ background: color.hex }} title={color.name}>
                      <input
                        type="radio"
                        name={`color-${part.key}`}
                        value={color.hex}
                        checked={colors[part.key] === color.hex}
                        onChange={() => setColors({ ...colors, [part.key]: color.hex })}
                        aria-label={`${part.label}: ${color.name}`}
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <button type="button" className="btn btn--ghost" onClick={() => setColors(DEFAULT_COLORS)}>
              Reset colors
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
