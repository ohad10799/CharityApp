const express = require('express');
const router = express.Router();
const pool = require('../db');

// שליפת רשימת העמותות (עבור ה-Dropdown של הסינון)
router.get('/charities-list', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, title FROM charities ORDER BY title ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// החיפוש הראשי
router.get('/search', async (req, res) => {
  try {
    const { query, category, charityId, status } = req.query;

    // שאילתה בסיסית: חיבור בין פריטים לעמותות כדי לקבל את שם הגמ"ח
    let sql = `
      SELECT i.*, c.title as charity_name, c.phone as charity_phone, c.email as charity_email
      FROM items i
      JOIN charities c ON i.charityid = c.id
      WHERE 1=1
    `;

    const params = [];
    let paramIndex = 1;

    // 1. סינון טקסט (שם או תיאור)
    if (query) {
      sql += ` AND (i.title ILIKE $${paramIndex} OR i.summary ILIKE $${paramIndex})`;
      params.push(`%${query}%`);
      paramIndex++;
    }

    // 2. סינון קטגוריה
    if (category && category !== "all") {
      sql += ` AND i.category = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }

    // 3. סינון לפי גמ"ח ספציפי
    if (charityId && charityId !== "all") {
      sql += ` AND i.charityid = $${paramIndex}`;
      params.push(charityId);
      paramIndex++;
    }

    // 4. סינון לפי סטטוס (פנוי / הושאל)
    if (status && status !== "all") {
      // אם הסטטוס הוא "available", אנחנו רוצים ש-isloaned יהיה false (או null)
      const isLoaned = status === "loaned";
      sql += ` AND i.isloaned = $${paramIndex}`;
      params.push(isLoaned);
      paramIndex++;
    }

    sql += ` ORDER BY i.id DESC`;

    const result = await pool.query(sql, params);
    res.json(result.rows);

  } catch (err) {
    console.error("Search Error:", err.message);
    res.status(500).json({ error: "Server error fetching items" });
  }
});

module.exports = router;