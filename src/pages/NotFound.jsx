// NotFound.jsx: shown for any address that matches no route.
// Pattern from: Lecture 18, step 5 (the "*" route)
import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="auth-page">
      <section className="card auth-card">
        <p className="upgrade-icon" aria-hidden="true">🕳️</p>
        <h1>Lost in the dungeon</h1>
        <p className="muted">There is no page at this address.</p>
        <Link to="/" className="btn btn--primary">Back to the entrance</Link>
      </section>
    </main>
  );
}
