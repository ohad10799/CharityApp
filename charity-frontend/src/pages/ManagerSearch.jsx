import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getManagerItems } from "../api/api";
import "./WelcomePage.css"; // משתמש באותו עיצוב, או שתיצור CSS חדש

export default function ManagerSearch() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [managerInfo, setManagerInfo] = useState(null);

  useEffect(() => {
    // שליפת המידע מה-LocalStorage שנשמור שם בעת ההתחברות
    const storedManager = localStorage.getItem("manager");

    if (!storedManager) {
      navigate("/manager-login"); // אם לא מחובר, זרוק ללוגין
      return;
    }

    const parsedManager = JSON.parse(storedManager);
    setManagerInfo(parsedManager);

    // שליפת הפריטים של העמותה הזו
    fetchItems(parsedManager.charity_id);
  }, []);

  const fetchItems = async (charityId) => {
    const data = await getManagerItems(charityId);
    setItems(data);
  };

  const handleLogout = () => {
    localStorage.removeItem("manager");
    navigate("/manager-login");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1>ניהול מלאי - {managerInfo?.name}</h1>
        <button onClick={handleLogout} className="btn" style={{ width: "auto", background: "#d9534f" }}>התנתק</button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <Link to="/search" style={{ color: "#2193b0", fontWeight: "bold" }}>➔ מעבר לחיפוש מוצר (תצוגת לקוח)</Link>
      </div>

      <h3>הפריטים שלי (מספר גמ"ח: {managerInfo?.charity_id})</h3>

      {items.length === 0 ? (
        <p>אין פריטים רשומים תחת הגמ"ח שלך עדיין.</p>
      ) : (
        <div style={{ display: "grid", gap: "10px" }}>
          {items.map((item) => (
            <div key={item.id} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px", background: "#f9f9f9" }}>
              <strong>{item.title}</strong>
              <p style={{ margin: "5px 0", color: "#666" }}>{item.summary}</p>
              <span style={{ fontSize: "12px", background: "#eee", padding: "2px 6px", borderRadius: "4px" }}>
                {item.category}
              </span>
              {/* כאן תוכל להוסיף כפתורי עריכה בעתיד */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}