import React from "react";
import { Link } from "react-router-dom";

function Login() {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <span className="login-icon" aria-hidden="true">♻</span>
          <span>Smart Waste Management</span>
        </div>

        <h2>Welcome back</h2>
        <p className="login-intro">Sign in to continue to your account.</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
           Username
           <input
           type="text"
           name="username"
           placeholder="Enter your username"
           required
         />
         </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              required
            />
          </label>

          <button type="submit">Sign in</button>
        </form>

        <Link className="login-back-link" to="/report">
          Back to the reports
        </Link>
      </section>
    </main>
  );
}

export default Login;