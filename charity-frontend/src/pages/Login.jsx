import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/api"; 
import "./WelcomePage.css"; // חיבור לקובץ העיצוב

export default function Login() {
  const navigate = useNavigate(); 
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await loginUser(form);

    if (result.success) {
      setIsError(false);
      setMessage("Login successful!");
      // מעבר לדף החיפוש אחרי שניה
      setTimeout(() => navigate("/Search"), 1000);
    } else {
      setIsError(true);
      setMessage(result.error || "Login failed");
    }
  };

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <h2 className="title">Welcome Back</h2>
        <p className="subtitle">Please login to your account</p>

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
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}