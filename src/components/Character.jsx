// Character.jsx: draws your hero with CSS shapes. Each owned upgrade adds a piece of gear.
// Pass small to get a compact preview with no caption (used on Settings).
import { useContext } from "react";
import { GameContext } from "../GameContext.jsx";
import { upgrades } from "../data/upgrades.js";

export default function Character({ small = false }) {
  const { owned, user, colors } = useContext(GameContext);
  const gear = upgrades.filter((item) => owned.includes(item.id));
  const level = owned.length + 1;

  return (
    <figure className={small ? "hero-card hero-card--small" : "hero-card"}>
      {/* The drawing is decoration. The caption below says the same thing in words. */}
      <div className="hero-stage" aria-hidden="true">
        {/* Each color becomes a CSS variable that the body parts read, like --skin */}
        <div
          className="hero"
          style={{
            "--skin": colors.skin,
            "--shirt": colors.shirt,
            "--sleeves": colors.sleeves,
            "--pants": colors.pants,
            "--cape": colors.cape,
          }}
        >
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

      {!small && (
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
      )}
    </figure>
  );
}
