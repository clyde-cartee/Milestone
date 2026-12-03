// Character.jsx: draws your hero with CSS shapes. Each owned upgrade adds a piece of gear.
// Pattern from: Lecture 08 (component, map, key), Lecture 04 (ternary) and Lecture 14
import { useContext } from "react";
import { GameContext } from "../GameContext.jsx";
import { upgrades } from "../data/upgrades.js";

export default function Character() {
  const { owned, user } = useContext(GameContext);
  const gear = upgrades.filter((item) => owned.includes(item.id));
  const level = owned.length + 1;

  return (
    <figure className="hero-card">
      {/* The drawing is decoration. The caption below says the same thing in words. */}
      <div className="hero-stage" aria-hidden="true">
        <div className="hero">
          {owned.includes("cape") && <span className="hero__cape gear" />}
          <span className="hero__head" />
          <span className="hero__arm hero__arm--left" />
          <span className="hero__arm hero__arm--right" />
          <span className="hero__body" />
          <span className="hero__legs" />
          {owned.includes("sword") && <span className="hero__sword gear" />}
          {owned.includes("shield") && <span className="hero__shield gear" />}
        </div>
        <span className="hero-floor" />
      </div>

      <figcaption>
        <h2 className="hero-name">{user ? user.split("@")[0] : "Guest"} · Level {level}</h2>
        {gear.length === 0 ? (
          <p className="muted">No gear yet. Earn points and visit Upgrades.</p>
        ) : (
          <ul className="gear-list">
            {gear.map((item) => (
              <li key={item.id}>
                <span aria-hidden="true">{item.icon}</span> {item.name}
              </li>
            ))}
          </ul>
        )}
      </figcaption>
    </figure>
  );
}
