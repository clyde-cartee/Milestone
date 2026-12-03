// Register.jsx: sign-up form with our own validation messages.
// Pattern from: Forms and Validation in React (SignUpForm: rules, state, check on blur and submit,
// noValidate, aria-invalid, aria-describedby) and Lecture 15 (useNavigate after a form).
// This is a simulated account: nothing is sent anywhere and the password is never stored.
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { GameContext } from "../GameContext.jsx";

function validateEmail(email) {
  if (email === "") {
    return "Enter your email address.";
  }
  if (!email.includes("@")) {
    return "Enter an email address like name@example.com.";
  }
  return "";
}

function validatePassword(password) {
  if (password.length < 8) {
    return "Use at least 8 characters.";
  }
  return "";
}

export default function Register() {
  const { setUser } = useContext(GameContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });

  function handleSubmit(event) {
    event.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    setErrors({ email: emailError, password: passwordError });
    if (emailError === "" && passwordError === "") {
      setUser(email);
      navigate("/app");
    }
  }

  return (
    <main className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit} noValidate>
        <h1>Create your hero</h1>
        <p className="muted">Demo sign-up. Nothing leaves your browser.</p>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setErrors({ ...errors, email: validateEmail(email) })}
            aria-invalid={errors.email !== ""}
            aria-describedby="email-error"
          />
          <p id="email-error" className="error">{errors.email}</p>
        </div>

        <div className="field">
          <label htmlFor="password">Password (at least 8 characters)</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setErrors({ ...errors, password: validatePassword(password) })}
            aria-invalid={errors.password !== ""}
            aria-describedby="password-error"
          />
          <p id="password-error" className="error">{errors.password}</p>
        </div>

        <button type="submit" className="btn btn--primary">Sign up</button>
        <p className="muted">
          Have an account? <Link to="/login">Log in</Link> · <Link to="/">Back home</Link>
        </p>
      </form>
    </main>
  );
}
