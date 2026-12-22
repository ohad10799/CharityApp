import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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

      // שמירת פרטי המנהל בדפדפן כדי שנדע מי הוא בדף הבא
      localStorage.setItem("manager", JSON.stringify(result.data.manager));
      localStorage.setItem("token", result.data.token);

      // מעבר לדף הניהול החדש
      setTimeout(() => navigate("/manager-search"), 1000);
    } else {
      // הוספתי חזרה את הטיפול בשגיאה (שיהיה שלם)
      setIsError(true);
      setMessage(result.error || "Login failed");
    }
  }; // <--- זה היה חסר! סגירת הפונקציה handleSubmit

  return (
    <div className="welcome-container">
      <div className="welcome-card">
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