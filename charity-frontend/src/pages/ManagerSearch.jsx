import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getManagerItems, addItem, updateItem, deleteItem } from "../api/api";
import "./WelcomePage.css";

export default function ManagerSearch() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [managerInfo, setManagerInfo] = useState(null);

  // State לחיפוש וניהול המודאל
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // הטופס של הפריט (ריק כברירת מחדל)
  const [currentItem, setCurrentItem] = useState({ id: null, title: "", summary: "", category: "" });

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

  // פתיחת מודאל להוספה
  const openAddModal = () => {
    setIsEditing(false);
    setCurrentItem({ id: null, title: "", summary: "", category: "" });
    setShowModal(true);
  };

  // פתיחת מודאל לעריכה
  const openEditModal = (item) => {
    setIsEditing(true);
    setCurrentItem(item);
    setShowModal(true);
  };

  // מחיקת פריט
  const handleDelete = async (id) => {
    if (window.confirm("האם אתה בטוח שברצונך למחוק פריט זה?")) {
      await deleteItem(id);
      fetchItems(managerInfo.charity_id); // רענון הרשימה
    }
  };

  // שליחת הטופס (גם הוספה וגם עריכה)
  const handleSave = async (e) => {
    e.preventDefault();

    if (isEditing) {
      await updateItem(currentItem.id, currentItem);
    } else {
      await addItem({ ...currentItem, charityId: managerInfo.charity_id });
    }

    setShowModal(false);
    fetchItems(managerInfo.charity_id); // רענון הרשימה
  };

  const filteredItems = items.filter(item => {
    const term = searchTerm.toLowerCase();
    const title = (item.title || "").toLowerCase();     // הגנה: אם אין כותרת, נשתמש בטקסט ריק
    const summary = (item.summary || "").toLowerCase(); // הגנה: אם אין תיאור, נשתמש בטקסט ריק

    return title.includes(term) || summary.includes(term);
  });

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto", fontFamily: "sans-serif" }}>
      {/* כותרת עליונה */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", borderBottom: "1px solid #ddd", paddingBottom: "10px" }}>
        <div>
          <h1 style={{ color: "#333", margin: 0 }}>ניהול מלאי</h1>
          <p style={{ margin: "5px 0", color: "#666" }}>מנהל: {managerInfo?.name} | גמ"ח: {managerInfo?.charity_id}</p>
        </div>
        <button onClick={handleLogout} className="btn" style={{ width: "auto", background: "#d9534f", padding: "8px 20px" }}>התנתק</button>
      </div>

      {/* סרגל כלים: חיפוש וכפתור הוספה */}
      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <input
          className="input-field"
          placeholder="🔍 חפש פריט..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ margin: 0, flex: 1 }}
        />
        <button className="btn" onClick={openAddModal} style={{ width: "auto", margin: 0, background: "#2ecc71" }}>
          + הוסף פריט חדש
        </button>
      </div>

      {/* רשימת הפריטים */}
      {filteredItems.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "50px", color: "#999" }}>
          <h3>אין פריטים להצגה</h3>
          <p>הוסף פריטים חדשים או שנה את סינון החיפוש</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
          {filteredItems.map((item) => (
            <div key={item.id} className="welcome-card" style={{ width: "100%", padding: "20px", textAlign: "right", position: "relative" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <h3 style={{ margin: "0 0 10px 0", color: "#2193b0" }}>{item.title}</h3>
                <span style={{ fontSize: "12px", background: "#f0f0f0", padding: "4px 8px", borderRadius: "10px", color: "#555" }}>
                  {item.category}
                </span>
              </div>

              <p style={{ color: "#666", fontSize: "14px", height: "40px", overflow: "hidden" }}>{item.summary}</p>

              <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                <button
                  className="btn"
                  onClick={() => openEditModal(item)}
                  style={{ margin: 0, background: "#f39c12", fontSize: "14px", padding: "8px" }}
                >
                  ערוך
                </button>
                <button
                  className="btn"
                  onClick={() => handleDelete(item.id)}
                  style={{ margin: 0, background: "#e74c3c", fontSize: "14px", padding: "8px" }}
                >
                  מחק
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- Modal (חלון קופץ) להוספה/עריכה --- */}
      {showModal && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000
        }}>
          <div className="welcome-card" style={{ width: "400px", maxWidth: "90%" }}>
            <h2 className="title">{isEditing ? "עריכת פריט" : "הוספת פריט חדש"}</h2>

            <form onSubmit={handleSave}>
              <label style={{display: "block", textAlign: "right", marginBottom: "5px"}}>שם הפריט</label>
              <input
                className="input-field"
                value={currentItem.title}
                onChange={(e) => setCurrentItem({...currentItem, title: e.target.value})}
                required
              />

              <label style={{display: "block", textAlign: "right", marginBottom: "5px"}}>קטגוריה</label>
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

              <label style={{display: "block", textAlign: "right", marginBottom: "5px"}}>תיאור</label>
              <textarea
                className="input-field"
                rows="3"
                value={currentItem.summary}
                onChange={(e) => setCurrentItem({...currentItem, summary: e.target.value})}
              />

              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button type="submit" className="btn" style={{ margin: 0 }}>שמור</button>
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
  );
}