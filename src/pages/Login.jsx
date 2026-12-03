// Login.jsx: simulated log in. Only checks that both fields are filled, with one message.
// Pattern from: Forms and Validation in React ("Sign up compared with log in")
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { GameContext } from "../GameContext.jsx";

export default function Login() {
  const { setUser } = useContext(GameContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (email === "" || password === "") {
      setError("Enter your email and password.");
      return;
    }
    setUser(email);
    navigate("/app");
  }

  return (
    <main className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit} noValidate>
        <h1>Welcome back</h1>
        <p className="muted">Demo log in. Any email and password will work.</p>

        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-describedby="login-error"
          />
        </div>

        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby="login-error"
          />
        </div>

        <p id="login-error" className="error" role="alert">{error}</p>

        <button type="submit" className="btn btn--primary">Log in</button>
        <p className="muted">
          New here? <Link to="/register">Create an account</Link> · <Link to="/">Back home</Link>
        </p>
      </form>
    </main>
  );
}
