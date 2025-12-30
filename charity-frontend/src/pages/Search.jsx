import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { searchAPI, getCharitiesList } from "../api/api";
import "./WelcomePage.css";

export default function Search() {
  const [items, setItems] = useState([]);
  const [charities, setCharities] = useState([]);

  const [filters, setFilters] = useState({
    query: "",
    category: "all",
    charityId: "all",
    status: "all"
  });

  const [selectedItem, setSelectedItem] = useState(null);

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

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}> {/* הרחבתי קצת את הקונטיינר הראשי */}

        {/* כותרת וכפתור חזרה (אדום) */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
          <h1 style={{ color: "#fff", margin: 0, textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>חיפוש מוצרים</h1>

          {/* 👇 הכפתור האדום החדש 👇 */}
          <Link to="/" className="btn" style={{
            width: "auto",
            background: "#d9534f", // צבע אדום כמו אצל המנהל
            border: "none",
            boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
            padding: "10px 25px"
          }}>
            יציאה
          </Link>
        </div>

        {/* --- אזור הסינון והחיפוש (עיצוב חדש - פס רחב) --- */}
        <div style={{
          background: "rgba(255, 255, 255, 0.15)", // רקע שקוף-לבן עדין
          backdropFilter: "blur(10px)", // אפקט זכוכית
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "30px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
        }}>
          <form onSubmit={handleSearchSubmit} style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap", // מאפשר שבירת שורה במסכים קטנים
            alignItems: "center"
          }}>

            {/* חיפוש טקסט - מקבל יותר מקום */}
            <div style={{ flex: 2, minWidth: "250px" }}>
              <input
                className="input-field"
                name="query"
                placeholder="🔍 מה אתה מחפש?"
                value={filters.query}
                onChange={handleChange}
                style={{ margin: 0, width: "100%", background: "#fff" }}
              />
            </div>

            {/* קטגוריה */}
            <div style={{ flex: 1, minWidth: "150px" }}>
              <select className="input-field" name="category" value={filters.category} onChange={handleChange} style={{ margin: 0, width: "100%", background: "#fff" }}>
                <option value="all">כל הקטגוריות</option>
                <option value="ריהוט">ריהוט</option>
                <option value="מוצרי חשמל">מוצרי חשמל</option>
                <option value="בגדים">בגדים</option>
                <option value="תינוקות">תינוקות</option>
                <option value="אחר">אחר</option>
              </select>
            </div>

            {/* גמ"ח ספציפי */}
            <div style={{ flex: 1, minWidth: "150px" }}>
              <select className="input-field" name="charityId" value={filters.charityId} onChange={handleChange} style={{ margin: 0, width: "100%", background: "#fff" }}>
                <option value="all">כל הגמ"חים</option>
                {charities.map(c => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>

            {/* סטטוס */}
            <div style={{ flex: 1, minWidth: "150px" }}>
              <select className="input-field" name="status" value={filters.status} onChange={handleChange} style={{ margin: 0, width: "100%", background: "#fff" }}>
                <option value="all">כל הסטטוסים</option>
                <option value="available">✅ זמין להשאלה</option>
                <option value="loaned">❌ הושאל כבר</option>
              </select>
            </div>

            {/* כפתור חיפוש */}
            <button type="submit" className="btn" style={{
              width: "auto",
              margin: 0,
              background: "#2ecc71",
              minWidth: "100px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
            }}>
              חפש
            </button>
          </form>
        </div>

        {/* --- תוצאות החיפוש (ללא שינוי) --- */}
        {items.length === 0 ? (
          <div style={{ textAlign: "center", color: "rgba(255,255,255,0.9)", marginTop: "50px" }}>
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

                <button className="btn" style={{ marginTop: "15px", padding: "8px", fontSize: "14px", background: "#3498db" }}>
                  פרטים נוספים
                </button>
              </div>
            ))}
          </div>
        )}

        {/* --- מודאל לפרטים מלאים (ללא שינוי) --- */}
        {selectedItem && (
          <div style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000,
            backdropFilter: "blur(5px)"
          }} onClick={() => setSelectedItem(null)}>

            <div
              className="welcome-card"
              style={{ width: "500px", maxWidth: "90%", maxHeight: "90vh", overflowY: "auto", position: "relative" }}
              onClick={(e) => e.stopPropagation()}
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