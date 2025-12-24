import { useNavigate } from "react-router-dom";
import "./WelcomePage.css";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <h1 className="title">ברוכים הבאים למערכת התרומות</h1>
        <h2 className="subtitle">בחר את סוג המשתמש</h2>

        <button
          className="btn"
          onClick={() => navigate("/login")}
        >
          אני לקוח
        </button>

        <button
          className="btn"
          onClick={() => navigate("/items")}
        >
          ניהול פריטים
        </button>

        <button
          className="btn disabled"
          onClick={() => {}}
        >
          אני מנהל (בפיתוח)
        </button>
      </div>
    </div>
  );
}
