// AppLayout.jsx: the frame around every /app page: header, nav, points, and the Outlet.
// Pattern from: Lecture 18, step 6 (NavLink, Outlet) and Lecture 02 (header, nav, main, footer)
import { useContext } from "react";
import { Link, NavLink, Outlet } from "react-router";
import { GameContext } from "../GameContext.jsx";

export default function AppLayout() {
  const { user, setUser, points, running } = useContext(GameContext);

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="logo">
          ⏳ Time <span>Dungeon</span>
        </Link>

        <nav className="app-nav" aria-label="Game">
          <NavLink to="/app" end>Dashboard</NavLink>
          <NavLink to="/app/tasks">Tasks</NavLink>
          <NavLink to="/app/upgrades">Upgrades</NavLink>
          <NavLink to="/app/history">History</NavLink>
          <NavLink to="/app/settings">Settings</NavLink>
        </nav>

        <div className="player-bar">
          <p className="points-badge" aria-live="polite">
            <span aria-hidden="true">💎</span> {points} points
          </p>
          {running && <p className="timer-badge">Timer running</p>}
          {user ? (
            <button type="button" className="btn btn--ghost" onClick={() => setUser("")}>
              Log out
            </button>
          ) : (
            <Link to="/login" className="btn btn--ghost">Log in</Link>
          )}
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>Demo: progress resets when the page reloads. Move around with the menu.</p>
      </footer>
    </div>
  );
}
