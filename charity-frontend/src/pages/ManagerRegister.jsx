import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// שים לב: תצטרך להוסיף את הפונקציה registerManager לקובץ ה-api שלך
import { registerManager } from "../api/api";
import "./WelcomePage.css";

export default function ManagerRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // קריאה לפונקציה שאחראית על הרשמת מנהל
    const result = await registerManager(form);

    if (result.success) {
      setIsError(false);
      setMessage("Manager Registration successful! Redirecting...");
      setTimeout(() => navigate("/manager-login"), 1500);
    } else {
      setIsError(true);
      setMessage(result.message || "Registration failed");
    }
  };

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <h2 className="title">Manager Registration</h2>
        <p className="subtitle">Join the management team</p>

        <form onSubmit={handleSubmit}>
          <input
            className="input-field"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />
          <input
            className="input-field"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            required
          />
          <input
            className="input-field"
            name="email"
            type="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
          />
          <input
            className="input-field"
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn">Register</button>
        </form>

        {message && (
          <div className={`message ${isError ? "error" : "success"}`}>
            {message}
          </div>
        )}

        <p className="link-text">
          Already a manager? <Link to="/manager-login">Login here</Link>
        </p>
      </div>
    </div>
  );
}