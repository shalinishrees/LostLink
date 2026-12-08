
import { useState } from "react";
import { Link } from "react-router-dom";
import { UserPlus } from "lucide-react";
import "../styles/forms.css";

export default function Register() {

  const [name, setName] = useState("");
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
          <UserPlus size={28} />
        </div>

        <h1>Create Account</h1>

        <p className="form-subtitle">
          Join the LostLink community.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
              placeholder="Minimum 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}

          <button type="submit" className="btn btn-primary form-btn">
            Create Account
          </button>

        </form>

        <p className="form-bottom">
          Already have an account?{" "}
          <Link to="/login">Login here</Link>
        </p>

      </div>

    </section>
  );
}
