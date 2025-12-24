const express = require('express');
const router = express.Router();
const pool = require('../db'); // מייבאים את החיבור לדאטה-בייס

router.get('/search', async (req, res) => {
  try {
    // שליפת הפרמטרים מה-URL
    const query = req.query.query || "";
    const category = req.query.category || "all";

    // 1. בניית השאילתה הבסיסית
    let sql = "SELECT * FROM Items WHERE 1=1"; 
    const params = [];
    let paramIndex = 1;

    // 2. הוספת תנאי סינון לפי טקסט (אם המשתמש הקליד משהו)
    if (query) {
      // ILIKE בפוסטגרס אומר: חיפוש שלא רגיש לאותיות גדולות/קטנות
      sql += ` AND (title ILIKE $${paramIndex} OR summary ILIKE $${paramIndex})`;
      params.push(`%${query}%`); // הוספת % לחיפוש חלקי (כמו Contains)
      paramIndex++;
    }

    // 3. הוספת תנאי סינון לפי קטגוריה
    if (category !== "all") {
      sql += ` AND category = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }

    // 4. הרצת השאילתה מול הדאטה-בייס
    const result = await pool.query(sql, params);

    // החזרת התוצאות לריאקט
    res.json({ items: result.rows }); // Wrapping in items object for consistency

  } catch (err) {
    console.error("Search Error:", err.message);
    res.status(500).json({ error: "Server error fetching items" });
  }
});

module.exports = router;