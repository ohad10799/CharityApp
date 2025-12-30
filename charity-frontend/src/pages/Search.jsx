import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { searchAPI, getCharitiesList } from "../api/api";
import "./WelcomePage.css"; // שימוש בעיצוב הקיים

export default function Search() {
  // State לתוצאות ולמסננים
  const [items, setItems] = useState([]);
  const [charities, setCharities] = useState([]);

  const [filters, setFilters] = useState({
    query: "",
    category: "all",
    charityId: "all",
    status: "all" // all, available, loaned
  });

  // State למודאל (פרטים מלאים)
  const [selectedItem, setSelectedItem] = useState(null);

  // טעינה ראשונית: רשימת עמותות + חיפוש ברירת מחדל
  useEffect(() => {
    loadCharities();
    performSearch();
  }, []);

  const loadCharities = async () => {
    const list = await getCharitiesList();
    setCharities(list);
  };

  const performSearch = async () => {
    const results = await searchAPI(filters);
    setItems(results);
  };

  // הפעלת חיפוש בכל שינוי בפילטרים (חוץ מטקסט חופשי שנחכה ללחיצה או Enter)
  useEffect(() => {
    performSearch();
  }, [filters.category, filters.charityId, filters.status]);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    performSearch();
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to left, #2193b0, #6dd5ed)",
      padding: "20px",
      direction: "rtl",
      textAlign: "right",
      fontFamily: "sans-serif"
    }}>

      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>

        {/* כותרת וכפתור חזרה */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
          <h1 style={{ color: "#fff", margin: 0 }}>חיפוש מוצרים</h1>
          <Link to="/" className="btn" style={{ width: "auto", background: "rgba(255,255,255,0.2)", border: "1px solid white" }}>
            חזרה לבית
          </Link>
        </div>

        {/* --- אזור הסינון והחיפוש --- */}
        <div className="welcome-card" style={{ padding: "20px", marginBottom: "30px" }}>
          <form onSubmit={handleSearchSubmit} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px" }}>

            {/* חיפוש טקסט */}
            <input
              className="input-field"
              name="query"
              placeholder="🔍 מה אתה מחפש?"
              value={filters.query}
              onChange={handleChange}
              style={{ margin: 0 }}
            />

            {/* קטגוריה */}
            <select className="input-field" name="category" value={filters.category} onChange={handleChange} style={{ margin: 0 }}>
              <option value="all">כל הקטגוריות</option>
              <option value="ריהוט">ריהוט</option>
              <option value="מוצרי חשמל">מוצרי חשמל</option>
              <option value="בגדים">בגדים</option>
              <option value="תינוקות">תינוקות</option>
              <option value="אחר">אחר</option>
            </select>

            {/* גמ"ח ספציפי */}
            <select className="input-field" name="charityId" value={filters.charityId} onChange={handleChange} style={{ margin: 0 }}>
              <option value="all">כל הגמ"חים</option>
              {charities.map(c => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>

            {/* סטטוס (פנוי/הושאל) */}
            <select className="input-field" name="status" value={filters.status} onChange={handleChange} style={{ margin: 0 }}>
              <option value="all">כל הסטטוסים</option>
              <option value="available">✅ זמין להשאלה</option>
              <option value="loaned">❌ הושאל כבר</option>
            </select>

            <button type="submit" className="btn" style={{ margin: 0, background: "#2ecc71" }}>חפש</button>
          </form>
        </div>

        {/* --- תוצאות החיפוש --- */}
        {items.length === 0 ? (
          <div style={{ textAlign: "center", color: "rgba(255,255,255,0.8)", marginTop: "50px" }}>
            <h3>לא נמצאו פריטים תואמים לחיפוש</h3>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
            {items.map((item) => (
              <div
                key={item.id}
                className="welcome-card"
                style={{ width: "100%", padding: "20px", position: "relative", margin: 0, cursor: "pointer", transition: "transform 0.2s" }}
                onClick={() => setSelectedItem(item)}
              >
                {/* תגית סטטוס */}
                <div style={{
                  position: "absolute", top: "10px", left: "10px",
                  background: item.isloaned ? "#e74c3c" : "#2ecc71",
                  color: "white", padding: "4px 8px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold"
                }}>
                  {item.isloaned ? "הושאל" : "פנוי"}
                </div>

                <h3 style={{ margin: "0 0 10px 0", color: "#2193b0" }}>{item.title}</h3>
                <p style={{ fontSize: "14px", color: "#555", marginBottom: "5px" }}>
                  <strong>קטגוריה:</strong> {item.category}
                </p>
                <p style={{ fontSize: "14px", color: "#555", marginBottom: "5px" }}>
                  <strong>שייך ל:</strong> {item.charity_name}
                </p>

                <button className="btn" style={{ marginTop: "15px", padding: "5px", fontSize: "14px", background: "#3498db" }}>
                  פרטים נוספים
                </button>
              </div>
            ))}
          </div>
        )}

        {/* --- מודאל לפרטים מלאים --- */}
        {selectedItem && (
          <div style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000,
            backdropFilter: "blur(5px)"
          }} onClick={() => setSelectedItem(null)}>

            <div
              className="welcome-card"
              style={{ width: "500px", maxWidth: "90%", maxHeight: "90vh", overflowY: "auto", position: "relative" }}
              onClick={(e) => e.stopPropagation()} // מניעת סגירה בלחיצה על המודאל עצמו
            >
              <button
                onClick={() => setSelectedItem(null)}
                style={{ position: "absolute", top: "10px", left: "10px", background: "none", border: "none", fontSize: "20px", cursor: "pointer" }}
              >
                ✖
              </button>

              <h2 className="title" style={{ color: "#2193b0", marginTop: "10px" }}>{selectedItem.title}</h2>

              <div style={{ background: "#f9f9f9", padding: "15px", borderRadius: "8px", marginBottom: "15px" }}>
                <p><strong>תיאור מלא:</strong></p>
                <p>{selectedItem.summary || "אין תיאור זמין לפריט זה."}</p>
              </div>

              <div style={{ display: "grid", gap: "10px", fontSize: "16px" }}>
                <div>📦 <strong>קטגוריה:</strong> {selectedItem.category}</div>
                <div>🏢 <strong>שייך לגמ"ח:</strong> {selectedItem.charity_name}</div>
                <div>
                    🚦 <strong>סטטוס:</strong>
                    <span style={{ color: selectedItem.isloaned ? "red" : "green", fontWeight: "bold", marginRight: "5px" }}>
                        {selectedItem.isloaned ? "לא זמין כרגע" : "זמין להשאלה"}
                    </span>
                </div>
              </div>

              <hr style={{ margin: "20px 0", border: "0", borderTop: "1px solid #eee" }} />

              <h3 style={{ fontSize: "18px", color: "#333" }}>צור קשר להשאלה:</h3>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {selectedItem.charity_phone && (
                   <a href={`tel:${selectedItem.charity_phone}`} className="btn" style={{ flex: 1, background: "#2ecc71", textDecoration: "none", textAlign: "center" }}>
                     📞 חייג לגמ"ח
                   </a>
                )}
                {selectedItem.charity_email && (
                   <a href={`mailto:${selectedItem.charity_email}`} className="btn" style={{ flex: 1, background: "#3498db", textDecoration: "none", textAlign: "center" }}>
                     📧 שלח אימייל
                   </a>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}