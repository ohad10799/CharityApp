const express = require("express");
const router = express.Router();
const pool = require("../db");

// ===============================
// GET ITEMS (OPTIONAL FILTER)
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

module.exports = router;
