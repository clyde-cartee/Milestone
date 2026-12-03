// Upgrades.jsx: spend points on gear, with a confirmation step before buying.
// Pattern from: Lecture 08 (map data into cards), Lecture 09 (state holds the chosen item)
// and Lecture 04 (ternary for button text)
import { useContext, useState } from "react";
import { GameContext } from "../GameContext.jsx";
import { upgrades } from "../data/upgrades.js";

export default function Upgrades() {
  const { points, owned, buy } = useContext(GameContext);
  const [pending, setPending] = useState(null); // the item waiting for confirmation
  const [message, setMessage] = useState("");

  function confirm() {
    buy(pending);
    setMessage(`You equipped the ${pending.name}!`);
    setPending(null);
  }

  return (
    <>
      <h1>Upgrades</h1>
      <p className="muted">You have {points} points to spend.</p>

      {pending && (
        <section className="card confirm-card" aria-labelledby="confirm-title">
          <h2 id="confirm-title">Confirm purchase</h2>
          <p>
            Buy the {pending.name} for {pending.cost} points? You will have{" "}
            {points - pending.cost} left.
          </p>
          <div className="btn-row">
            <button type="button" className="btn btn--primary" onClick={confirm}>
              Confirm
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => setPending(null)}>
              Cancel
            </button>
          </div>
        </section>
      )}

      <p role="status" className="success">{message}</p>

      <div className="upgrade-grid">
        {upgrades.map((item) => {
          const isOwned = owned.includes(item.id);
          const short = item.cost - points;
          return (
            <article key={item.id} className={isOwned ? "card upgrade is-owned" : "card upgrade"}>
              <p className="upgrade-icon" aria-hidden="true">{item.icon}</p>
              <h2>{item.name}</h2>
              <p className="muted">{item.about}</p>
              <p className="price">💎 {item.cost} points</p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setPending(item)}
                disabled={isOwned || short > 0}
              >
                {isOwned ? "Owned" : "Buy"}
              </button>
              {!isOwned && short > 0 && <p className="muted">Need {short} more points.</p>}
            </article>
          );
        })}
      </div>
    </>
  );
}
