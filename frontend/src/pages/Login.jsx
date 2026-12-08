
import { useState } from "react";
import { Link } from "react-router-dom";
import { LogIn } from "lucide-react";
import "../styles/forms.css";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("Form validated. Backend connection pending.");
  }

  return (
    <section className="form-page">

      <div className="form-card">

        <div className="form-icon">
          <LogIn size={28} />
        </div>

        <h1>Welcome Back</h1>

        <p className="form-subtitle">
          Login to your LostLink account.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}

          <button type="submit" className="btn btn-primary form-btn">
            Login
          </button>

        </form>

        <p className="form-bottom">
          Don't have an account?{" "}
          <Link to="/register">Register here</Link>
        </p>

      </div>

    </section>
  );
}
