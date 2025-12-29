const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const pool = require('../db'); // תוודא שהנתיב הזה מוביל לקובץ ה-DB ששלחת לי

// --- הרשמת מנהל (Register) ---
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // 1. בדיקה אם המנהל כבר קיים
    const userCheck = await pool.query('SELECT * FROM managers WHERE email = $1', [email]);
    if (userCheck.rows.length > 0) {
      return res.status(400).json({ message: "Manager already exists" });
    }

    // 2. הצפנת הסיסמה
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. הכנסה לטבלה
    const newManager = await pool.query(
      'INSERT INTO managers (name, email, phone, passwordhash) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email, phone, hashedPassword]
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

    // 1. חיפוש המנהל לפי אימייל
    const result = await pool.query('SELECT * FROM managers WHERE email = $1', [email]);

    if (result.rows.length === 0) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const manager = result.rows[0];

    // 2. בדיקת סיסמה (השוואה ל-Hash בטבלה)
    const isMatch = await bcrypt.compare(password, manager.passwordhash);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // 3. הצלחה - החזרת פרטים (ללא סיסמה)
    res.json({
      success: true,
      manager: {
        id: manager.id,
        name: manager.name,
        email: manager.email
      }
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;