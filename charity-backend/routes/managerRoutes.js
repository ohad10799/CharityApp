const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');
const requireManager = require('../middleware/requireManager');

// --- הרשמת מנהל (Register) ---
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, charityId, newCharity } = req.body;

    const userCheck = await pool.query('SELECT * FROM managers WHERE email = $1', [email]);
    if (userCheck.rows.length > 0) {
      return res.status(400).json({ message: "Manager already exists" });
    }

    let finalCharityId = charityId;

    if (newCharity) {
      try {
        const createCharity = await pool.query(
          'INSERT INTO charities (id, title, summary, phone, email) VALUES ($1, $2, $3, $4, $5) RETURNING id',
          [charityId, newCharity.title, newCharity.summary, newCharity.phone, newCharity.email]
        );
        finalCharityId = createCharity.rows[0].id;
      } catch (err) {
        if (err.code === '23505') {
             return res.status(400).json({ message: "Charity ID already taken." });
        }
        throw err;
      }
    } else {
      const charityCheck = await pool.query('SELECT id FROM charities WHERE id = $1', [charityId]);
      if (charityCheck.rows.length === 0) {
        return res.status(404).json({ message: "Charity not found", code: "CHARITY_NOT_FOUND" });
      }
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newManager = await pool.query(
      'INSERT INTO managers (name, email, phone, passwordhash, charity_id) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, charity_id',
      [name, email, phone, hashedPassword, finalCharityId]
    );

    res.status(201).json({ success: true, message: "Manager registered successfully", manager: newManager.rows[0] });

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

    if (result.rows.length === 0) return res.status(400).json({ message: "Invalid email or password" });

    const manager = result.rows[0];
    const isMatch = await bcrypt.compare(password, manager.passwordhash);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    // The signed token lets the manager prove who they are on later requests
    const token = jwt.sign(
      { managerId: manager.id, charityId: manager.charity_id },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      success: true,
      token,
      manager: { id: manager.id, name: manager.name, email: manager.email, charity_id: manager.charity_id }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// --- שליפת פריטים ---
router.get('/my-items', requireManager, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM items WHERE charityid = $1 ORDER BY id DESC', [req.manager.charityId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// --- הוספת פריט חדש ---
router.post('/add-item', requireManager, async (req, res) => {
  try {
    const { title, summary, category } = req.body;
    await pool.query(
      'INSERT INTO items (title, summary, category, charityid) VALUES ($1, $2, $3, $4)',
      [title, summary, category, req.manager.charityId]
    );
    res.json({ success: true, message: "Item added successfully" });
  } catch (err) {
    console.error("Add Item Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --- עדכון פריט קיים ---
router.put('/update-item/:id', requireManager, async (req, res) => {
  try {
    const { id } = req.params;
    // הוספנו את isLoaned לרשימת השדות
    const { title, summary, category, isLoaned } = req.body;

    // Update only if the item belongs to the manager's own charity
    const result = await pool.query(
      'UPDATE items SET title = $1, summary = $2, category = $3, isloaned = $4 WHERE id = $5 AND charityid = $6',
      [title, summary, category, isLoaned, id, req.manager.charityId]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json({ success: true, message: "Item updated successfully" });
  } catch (err) {
    console.error("Update Item Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --- מחיקת פריט ---
router.delete('/delete-item/:id', requireManager, async (req, res) => {
  try {
    const { id } = req.params;
    // Delete only if the item belongs to the manager's own charity
    const result = await pool.query(
      'DELETE FROM items WHERE id = $1 AND charityid = $2',
      [id, req.manager.charityId]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Item not found" });
    }
    res.json({ success: true, message: "Item deleted successfully" });
  } catch (err) {
    console.error("Delete Item Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;