import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// שים לב: תצטרך להוסיף את הפונקציה loginManager לקובץ ה-api שלך
import { loginManager } from "../api/api";
import "./WelcomePage.css";

export default function ManagerLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // קריאה לפונקציה שאחראית על התחברות מנהל
    const result = await loginManager(form);

    if (result.success) {
      setIsError(false);
      setMessage("Manager Login successful!");
      // מעבר לדף הבית של המנהל (נניח שהוא נקרא /manager-dashboard)
      setTimeout(() => navigate("/manager-dashboard"), 1000);
    } else {
      setIsError(true);
      setMessage(result.error || "Login failed");
    }
  };

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        {/* שיניתי מעט את הכותרת כדי שיהיה ברור שזה אזור מנהלים */}
        <h2 className="title">Manager Login</h2>
        <p className="subtitle">Please login to manage the system</p>

        <form onSubmit={handleSubmit}>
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

          <button type="submit" className="btn">Login</button>
        </form>

        {message && (
          <div className={`message ${isError ? "error" : "success"}`}>
            {message}
          </div>
        )}

        <p className="link-text">
          Want to join as a manager? <Link to="/manager-register">Register here</Link>
        </p>
      </div>
    </div>
  );
}