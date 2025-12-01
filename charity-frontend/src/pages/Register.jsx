import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/api";
import "./WelcomePage.css"; // חיבור לקובץ העיצוב

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await registerUser(form);

    if (result.success) {
      setIsError(false);
      setMessage("Registration successful! Redirecting...");
      setTimeout(() => navigate("/login"), 1500);
    } else {
      setIsError(true);
      setMessage(result.message || "Registration failed");
    }
  };

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <h2 className="title">Create Account</h2>
        <p className="subtitle">Join our charity community</p>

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
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}