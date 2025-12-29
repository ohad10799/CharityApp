const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const pool = require('../db');

// --- הרשמת מנהל (Register) ---
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, charityId, newCharity } = req.body;

    // 1. בדיקה אם המנהל כבר קיים
    const userCheck = await pool.query('SELECT * FROM managers WHERE email = $1', [email]);
    if (userCheck.rows.length > 0) {
      return res.status(400).json({ message: "Manager already exists" });
    }

    let finalCharityId = charityId;

    // 2. לוגיקה של עמותה (קיימת או חדשה)
    if (newCharity) {
      // -- יצירת עמותה חדשה עם ID ספציפי --
      // תיקון: הוספנו את ה-id לשאילתה כדי להשתמש במספר שהמשתמש הזין
      try {
        const createCharity = await pool.query(
          'INSERT INTO charities (id, title, summary, phone, email) VALUES ($1, $2, $3, $4, $5) RETURNING id',
          [charityId, newCharity.title, newCharity.summary, newCharity.phone, newCharity.email]
        );
        finalCharityId = createCharity.rows[0].id;
      } catch (err) {
        // במקרה שמישהו אחר תפס את המספר הזה בדיוק באותו רגע
        if (err.code === '23505') { // קוד שגיאה של כפילות ב-Postgres
             return res.status(400).json({ message: "Charity ID already taken, please choose another." });
        }
        throw err;
      }
    } else {
      // -- בדיקה אם עמותה קיימת --
      const charityCheck = await pool.query('SELECT id FROM charities WHERE id = $1', [charityId]);
      if (charityCheck.rows.length === 0) {
        // קוד מיוחד 404 כדי שהפרונט ידע לפתוח את הטופס
        return res.status(404).json({
          message: "Charity not found",
          code: "CHARITY_NOT_FOUND"
        });
      }
    }

    // 3. הצפנת סיסמה
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. יצירת המנהל עם ה-charity_id
    const newManager = await pool.query(
      'INSERT INTO managers (name, email, phone, passwordhash, charity_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, email, phone, hashedPassword, finalCharityId]
    );

    res.status(201).json({
      success: true,
      message: "Manager registered successfully",
      manager: newManager.rows[0]
    });

  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// --- התחברות מנהל (Login) ---
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query('SELECT * FROM managers WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const manager = result.rows[0];
    const isMatch = await bcrypt.compare(password, manager.passwordhash);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    res.json({
      success: true,
      manager: {
        id: manager.id,
        name: manager.name,
        email: manager.email,
        charity_id: manager.charity_id
      }
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// --- שליפת פריטים של מנהל ספציפי ---
router.get('/my-items', async (req, res) => {
  try {
    const { charityId } = req.query;

    if (!charityId) {
      return res.status(400).json({ error: "Missing charity ID" });
    }

    const result = await pool.query(
      'SELECT * FROM items WHERE charityid = $1 ORDER BY id DESC',
      [charityId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Fetch Manager Items Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --- הוספת פריט חדש ---
router.post('/add-item', async (req, res) => {
  try {
    const { title, summary, category, charityId } = req.body;

    // שאילתת הוספה
    await pool.query(
      'INSERT INTO items (title, summary, category, charityid) VALUES ($1, $2, $3, $4)',
      [title, summary, category, charityId]
    );

    res.json({ success: true, message: "Item added successfully" });
  } catch (err) {
    console.error("Add Item Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --- עדכון פריט קיים ---
router.put('/update-item/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, summary, category } = req.body;

    await pool.query(
      'UPDATE items SET title = $1, summary = $2, category = $3 WHERE id = $4',
      [title, summary, category, id]
    );

    res.json({ success: true, message: "Item updated successfully" });
  } catch (err) {
    console.error("Update Item Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --- מחיקת פריט ---
router.delete('/delete-item/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM items WHERE id = $1', [id]);
    res.json({ success: true, message: "Item deleted successfully" });
  } catch (err) {
    console.error("Delete Item Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;