import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerManager } from "../api/api";
import "./WelcomePage.css";

export default function ManagerRegister() {
  const navigate = useNavigate();

  // State לפרטי המנהל והעמותה
  const [form, setForm] = useState({
    name: "", phone: "", email: "", password: "", charityId: ""
  });

  // State לפרטי עמותה חדשה (אם צריך)
  const [newCharity, setNewCharity] = useState({
    title: "", summary: "", phone: "", email: ""
  });

  const [showNewCharityForm, setShowNewCharityForm] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNewCharityChange = (e) => {
    setNewCharity({ ...newCharity, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); // ניקוי הודעות קודמות

    // הכנת המידע לשליחה
    const dataToSend = { ...form };

    // אם אנחנו במצב של יצירת עמותה חדשה, נוסיף את האובייקט
    if (showNewCharityForm) {
      dataToSend.newCharity = newCharity;
    }

    const result = await registerManager(dataToSend);

    if (result.success) {
      setIsError(false);
      setMessage("Registration successful! Redirecting...");
      setTimeout(() => navigate("/manager-login"), 1500);
    } else {
      setIsError(true);

      // בדיקה האם השגיאה היא שהעמותה לא נמצאה
      if (result.isCharityError) {
        setMessage("גמ\"ח לא ברשימה - נא להוסיף פרטים מטה");
        setShowNewCharityForm(true); // פתיחת הטופס הנוסף
      } else {
        setMessage(result.message || "Registration failed");
      }
    }
  };

  return (
    <div className="welcome-container" style={{overflowY: "auto"}}>
      <div className="welcome-card" style={{marginTop: "20px", marginBottom: "20px"}}>
        <h2 className="title">Manager Registration</h2>
        <p className="subtitle">Join or Create a Charity</p>

        <form onSubmit={handleSubmit}>
          {/* שדות רגילים */}
          <input className="input-field" name="name" placeholder="Full Name" onChange={handleChange} required />
          <input className="input-field" name="phone" placeholder="Phone Number" onChange={handleChange} required />
          <input className="input-field" name="email" type="email" placeholder="Email Address" onChange={handleChange} required />
          <input className="input-field" name="password" type="password" placeholder="Password" onChange={handleChange} required />

          {/* 👇👇👇 זה החלק שהיה חסר לך בתמונה 👇👇👇 */}
          <input
            className="input-field"
            name="charityId"
            type="number"
            placeholder="Charity ID (מספר גמ''ח)"
            onChange={handleChange}
            required
            disabled={showNewCharityForm}
          />
          {/* 👆👆👆👆👆👆 */}

          {/* טופס עמותה חדשה - מופיע רק אם ה-ID לא נמצא */}
          {showNewCharityForm && (
            <div style={{textAlign: "right", marginTop: "15px", borderTop: "1px solid #eee", paddingTop: "10px"}}>
              <h3 style={{fontSize: "16px", marginBottom: "10px", color: "#2193b0"}}>פרטי עמותה חדשה</h3>
              <input className="input-field" name="title" placeholder="שם הגמ''ח (חובה)" onChange={handleNewCharityChange} required />
              <input className="input-field" name="summary" placeholder="תיאור קצר" onChange={handleNewCharityChange} />
              <input className="input-field" name="phone" placeholder="טלפון הגמ''ח" onChange={handleNewCharityChange} />
              <input className="input-field" name="email" placeholder="אימייל הגמ''ח" onChange={handleNewCharityChange} />
            </div>
          )}

          <button type="submit" className="btn">
            {showNewCharityForm ? "Create & Register" : "Register"}
          </button>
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