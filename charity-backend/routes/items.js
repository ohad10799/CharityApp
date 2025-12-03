const express = require("express");
const router = express.Router();
const pool = require("../db");

// ===============================
// GET ITEMS (OPTIONAL FILTER)
// ======================const express = require("express");
const router = express.Router();
const pool = require("../db");

// ===============================
// GET ITEMS (FILTER BY CHARITY)
// ===============================
router.get("/", async (req, res) => {
    try {
        const { charityId } = req.query;

        let query = "SELECT * FROM Items";
        let params = [];

        if (charityId) {
            query += " WHERE charityId = $1";
            params.push(charityId);
        }

        const result = await pool.query(query, params);

        res.json(result.rows);

    } catch (err) {
        console.error("ITEMS ERROR:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});


// ===============================
// BORROW ITEM
// ===============================
router.post("/borrow", async (req, res) => {
    try {
        const { itemId } = req.body;

        if (!itemId) {
            return res.status(400).json({ success: false, message: "Missing itemId" });
        }

        await pool.query(
            "UPDATE Items SET isLoaned = TRUE WHERE id = $1",
            [itemId]
        );

        res.json({ success: true, message: "Item borrowed" });

    } catch (err) {
        console.error("BORROW ERROR:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});


// ===============================
// RETURN ITEM
// ===============================
router.post("/return", async (req, res) => {
    try {
        const { itemId } = req.body;

        if (!itemId) {
            return res.status(400).json({ success: false, message: "Missing itemId" });
        }

        await pool.query(
            "UPDATE Items SET isLoaned = FALSE WHERE id = $1",
            [itemId]
        );

        res.json({ success: true, message: "Item returned" });

    } catch (err) {
        console.error("RETURN ERROR:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

module.exports = router;
=========
router.get("/", async (req, res) => {
    try {
        const { charityId } = req.query;

        let query = "SELECT * FROM Items";
        let params = [];

        if (charityId) {
            query += " WHERE charityId = $1";
            params.push(charityId);
        }

        const result = await pool.query(query, params);

        res.json(result.rows);

    } catch (err) {
        console.error("ITEMS ERROR:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

module.exports = router;
