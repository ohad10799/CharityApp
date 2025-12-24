const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/items - List items with optional filters
router.get('/', async (req, res) => {
  try {
    const query = req.query.query || "";
    const category = req.query.category || "";
    const charityId = req.query.charityId || "";

    let sql = "SELECT * FROM items WHERE 1=1";
    const params = [];
    let paramIndex = 1;

    // Filter by search query (title or summary)
    if (query) {
      sql += ` AND (title ILIKE $${paramIndex} OR summary ILIKE $${paramIndex})`;
      params.push(`%${query}%`);
      paramIndex++;
    }

    // Filter by category
    if (category && category !== "all") {
      sql += ` AND category = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }

    // Filter by charityId
    if (charityId) {
      sql += ` AND charityId = $${paramIndex}`;
      params.push(charityId);
      paramIndex++;
    }

    sql += " ORDER BY id DESC";

    const result = await pool.query(sql, params);
    res.json({ items: result.rows });

  } catch (err) {
    console.error("GET /api/items Error:", err.message);
    res.status(500).json({ success: false, error: "Server error fetching items" });
  }
});

// GET /api/items/:itemId - Get single item
router.get('/:itemId', async (req, res) => {
  try {
    const itemId = req.params.itemId;

    const result = await pool.query(
      "SELECT * FROM items WHERE id = $1",
      [itemId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, error: "Item not found" });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.error("GET /api/items/:itemId Error:", err.message);
    res.status(500).json({ success: false, error: "Server error fetching item" });
  }
});

// POST /api/items - Create new item
router.post('/', async (req, res) => {
  try {
    const { charityId, title, summary, category, isLoaned } = req.body;

    // Validate required fields
    if (!charityId || !title) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields: charityId and title are required"
      });
    }

    const result = await pool.query(
      `INSERT INTO items (charityId, title, summary, category, isLoaned) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
      [charityId, title, summary || "", category || "", isLoaned || false]
    );

    res.status(201).json({ success: true, item: result.rows[0] });

  } catch (err) {
    console.error("POST /api/items Error:", err.message);
    res.status(500).json({ success: false, error: "Server error creating item" });
  }
});

// PUT /api/items/:itemId - Update item
router.put('/:itemId', async (req, res) => {
  try {
    const itemId = req.params.itemId;
    const { charityId, title, summary, category, isLoaned } = req.body;

    // Check if item exists
    const existingItem = await pool.query(
      "SELECT * FROM items WHERE id = $1",
      [itemId]
    );

    if (existingItem.rows.length === 0) {
      return res.status(404).json({ success: false, error: "Item not found" });
    }

    // Validate required fields
    if (!title) {
      return res.status(400).json({
        success: false,
        error: "Title is required"
      });
    }

    const result = await pool.query(
      `UPDATE items 
       SET charityId = $1, title = $2, summary = $3, category = $4, isLoaned = $5
       WHERE id = $6
       RETURNING *`,
      [
        charityId !== undefined ? charityId : existingItem.rows[0].charityid,
        title,
        summary !== undefined ? summary : existingItem.rows[0].summary,
        category !== undefined ? category : existingItem.rows[0].category,
        isLoaned !== undefined ? isLoaned : existingItem.rows[0].isloaned,
        itemId
      ]
    );

    res.json({ success: true, item: result.rows[0] });

  } catch (err) {
    console.error("PUT /api/items/:itemId Error:", err.message);
    res.status(500).json({ success: false, error: "Server error updating item" });
  }
});

// DELETE /api/items/:itemId - Delete item
router.delete('/:itemId', async (req, res) => {
  try {
    const itemId = req.params.itemId;

    // Check if item exists
    const existingItem = await pool.query(
      "SELECT * FROM items WHERE id = $1",
      [itemId]
    );

    if (existingItem.rows.length === 0) {
      return res.status(404).json({ success: false, error: "Item not found" });
    }

    await pool.query("DELETE FROM items WHERE id = $1", [itemId]);

    res.json({ success: true, message: "Item deleted successfully" });

  } catch (err) {
    console.error("DELETE /api/items/:itemId Error:", err.message);
    res.status(500).json({ success: false, error: "Server error deleting item" });
  }
});

module.exports = router;

