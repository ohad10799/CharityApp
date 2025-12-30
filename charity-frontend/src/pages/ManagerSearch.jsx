import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getManagerItems, addItem, updateItem, deleteItem, seedDatabase } from "../api/api";
import "./WelcomePage.css";

export default function ManagerSearch() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [managerInfo, setManagerInfo] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // הוספנו את isLoaned ל-State של הטופס
  const [currentItem, setCurrentItem] = useState({ id: null, title: "", summary: "", category: "", isLoaned: false });

  const [isSeeding, setIsSeeding] = useState(false);

  useEffect(() => {
    const storedManager = localStorage.getItem("manager");
    if (!storedManager) {
      navigate("/manager-login");
      return;
    }
    const parsedManager = JSON.parse(storedManager);
    setManagerInfo(parsedManager);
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

  const handleSeed = async () => {
    if (window.confirm("האם להוסיף 20 מוצרים פיקטיביים למאגר?")) {
      setIsSeeding(true);
      const success = await seedDatabase();
      if (success) {
        alert("המוצרים נוספו בהצלחה!");
        fetchItems(managerInfo.charity_id);
      } else {
        alert("הייתה בעיה בהוספת המוצרים.");
      }
      setIsSeeding(false);
    }
  };

  // --- פונקציה חדשה: שינוי סטטוס מהיר בלחיצת כפתור ---
  const handleToggleStatus = async (item) => {
    // יצירת אובייקט מעודכן עם סטטוס הפוך
    const updatedItem = {
      ...item,
      isLoaned: !item.isloaned // הופך מ-true ל-false וההפך
    };

    // שליחה לשרת
    await updateItem(item.id, updatedItem);

    // רענון הרשימה כדי לראות את השינוי
    fetchItems(managerInfo.charity_id);
  };

  const openAddModal = () => {
    setIsEditing(false);
    // ברירת מחדל למוצר חדש: לא מושאל
    setCurrentItem({ id: null, title: "", summary: "", category: "", isLoaned: false });
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setIsEditing(true);
    // טעינת הנתונים כולל הסטטוס
    setCurrentItem({
      ...item,
      isLoaned: item.isloaned
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("האם אתה בטוח שברצונך למחוק פריט זה?")) {
      await deleteItem(id);
      fetchItems(managerInfo.charity_id);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (isEditing) {
      await updateItem(currentItem.id, currentItem);
    } else {
      await addItem({ ...currentItem, charityId: managerInfo.charity_id });
    }
    setShowModal(false);
    fetchItems(managerInfo.charity_id);
  };

  const filteredItems = items.filter(item => {
    const term = searchTerm.toLowerCase();
    const title = (item.title || "").toLowerCase();
    const summary = (item.summary || "").toLowerCase();
    return title.includes(term) || summary.includes(term);
  });

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to left, #2193b0, #6dd5ed)",
      padding: "20px",
      fontFamily: "sans-serif",
      direction: "rtl",
      textAlign: "right"
    }}>

      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", borderBottom: "1px solid rgba(255,255,255,0.3)", paddingBottom: "15px" }}>
          <div>
            <h1 style={{ color: "#fff", margin: 0, textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>ניהול מלאי</h1>
            <p style={{ margin: "5px 0", color: "rgba(255,255,255,0.9)" }}>
              מנהל: {managerInfo?.name} | גמ"ח: {managerInfo?.charity_id}
            </p>
          </div>
          <button onClick={handleLogout} className="btn" style={{ width: "auto", background: "#d9534f", padding: "8px 20px", border: "none", boxShadow: "0 4px 6px rgba(0,0,0,0.2)" }}>התנתק</button>
        </div>

        <div style={{ marginBottom: "20px" }}>
             <Link to="/search" style={{ color: "#fff", fontWeight: "bold", textDecoration: "underline" }}>
                ➔ מעבר לתצוגת חיפוש לקוח
             </Link>
        </div>

        <div style={{ display: "flex", gap: "15px", marginBottom: "25px" }}>
          <input
            className="input-field"
            placeholder="🔍 חפש פריט ברשימה..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ margin: 0, flex: 1, boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}
          />

          <button className="btn" onClick={openAddModal} style={{ width: "auto", margin: 0, background: "#2ecc71", border: "none", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
            + הוסף פריט
          </button>

          <button
            className="btn"
            onClick={handleSeed}
            disabled={isSeeding}
            style={{ width: "auto", margin: 0, background: "#9b59b6", border: "none", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}
          >
            {isSeeding ? "ממלא..." : "🪄 מלא בדמו"}
          </button>
        </div>

        {filteredItems.length === 0 ? (
          <div style={{ textAlign: "center", marginTop: "50px", color: "rgba(255,255,255,0.8)" }}>
            <h3>אין פריטים להצגה</h3>
            <p>הוסף פריטים חדשים או לחץ על "מלא בדמו" למילוי מהיר</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
            {filteredItems.map((item) => (
              <div key={item.id} className="welcome-card" style={{ width: "100%", padding: "20px", textAlign: "right", position: "relative", margin: 0 }}>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                  <h3 style={{ margin: "0 0 10px 0", color: "#2193b0" }}>{item.title}</h3>
                  {/* תגית סטטוס (כמו אצל הלקוח) */}
                  <span style={{
                    fontSize: "12px",
                    background: item.isloaned ? "#e74c3c" : "#2ecc71",
                    color: "white",
                    padding: "4px 8px",
                    borderRadius: "10px",
                    fontWeight: "bold"
                  }}>
                    {item.isloaned ? "הושאל" : "פנוי"}
                  </span>
                </div>

                <div style={{ marginBottom: "10px" }}>
                    <span style={{ fontSize: "12px", background: "#f0f0f0", padding: "4px 8px", borderRadius: "10px", color: "#555" }}>
                      {item.category}
                    </span>
                </div>

                <p style={{ color: "#666", fontSize: "14px", height: "40px", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {item.summary || "אין תיאור"}
                </p>

                {/* שורת הכפתורים */}
                <div style={{ display: "flex", gap: "10px", marginTop: "15px", flexWrap: "wrap" }}>

                  {/* כפתור שינוי סטטוס החדש */}
                  <button
                    className="btn"
                    onClick={() => handleToggleStatus(item)}
                    style={{
                      margin: 0,
                      background: item.isloaned ? "#2ecc71" : "#34495e", // ירוק אם רוצה להחזיר, כהה אם רוצה להשאיל
                      fontSize: "14px",
                      padding: "8px",
                      flex: "1 1 100%" // תופס שורה שלמה
                    }}
                  >
                    {item.isloaned ? "🔄 סמן כהוחזר (פנוי)" : "🤝 סמן כמושאל"}
                  </button>

                  <button
                    className="btn"
                    onClick={() => openEditModal(item)}
                    style={{ margin: 0, background: "#f39c12", fontSize: "14px", padding: "8px", flex: 1 }}
                  >
                    ערוך
                  </button>
                  <button
                    className="btn"
                    onClick={() => handleDelete(item.id)}
                    style={{ margin: 0, background: "#e74c3c", fontSize: "14px", padding: "8px", flex: 1 }}
                  >
                    מחק
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {showModal && (
          <div style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000,
            backdropFilter: "blur(3px)"
          }}>
            <div className="welcome-card" style={{ width: "400px", maxWidth: "90%", boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}>
              <h2 className="title" style={{ color: "#333", textAlign: "right" }}>{isEditing ? "עריכת פריט" : "הוספת פריט חדש"}</h2>

              <form onSubmit={handleSave}>
                <label style={{display: "block", textAlign: "right", marginBottom: "5px", fontWeight: "bold", color: "#555"}}>שם הפריט</label>
                <input
                  className="input-field"
                  value={currentItem.title}
                  onChange={(e) => setCurrentItem({...currentItem, title: e.target.value})}
                  required
                />

                <label style={{display: "block", textAlign: "right", marginBottom: "5px", fontWeight: "bold", color: "#555"}}>קטגוריה</label>
                <select
                  className="input-field"
                  value={currentItem.category}
                  onChange={(e) => setCurrentItem({...currentItem, category: e.target.value})}
                  required
                >
                  <option value="">בחר קטגוריה...</option>
                  <option value="ריהוט">ריהוט</option>
                  <option value="מוצרי חשמל">מוצרי חשמל</option>
                  <option value="בגדים">בגדים</option>
                  <option value="תינוקות">תינוקות</option>
                  <option value="אחר">אחר</option>
                </select>

                <label style={{display: "block", textAlign: "right", marginBottom: "5px", fontWeight: "bold", color: "#555"}}>תיאור</label>
                <textarea
                  className="input-field"
                  rows="3"
                  value={currentItem.summary}
                  onChange={(e) => setCurrentItem({...currentItem, summary: e.target.value})}
                />

                {/* אפשרות לערוך סטטוס גם בתוך המודל */}
                <div style={{ marginBottom: "15px", textAlign: "right" }}>
                  <label style={{ fontWeight: "bold", color: "#555", display: "flex", alignItems: "center", gap: "10px" }}>
                    <input
                      type="checkbox"
                      checked={currentItem.isLoaned}
                      onChange={(e) => setCurrentItem({...currentItem, isLoaned: e.target.checked})}
                      style={{ transform: "scale(1.5)" }}
                    />
                    הפריט מושאל כרגע
                  </label>
                </div>

                <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                  <button type="submit" className="btn" style={{ margin: 0, background: "#2193b0" }}>שמור</button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setShowModal(false)}
                    style={{ margin: 0, background: "#95a5a6" }}
                  >
                    ביטול
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}