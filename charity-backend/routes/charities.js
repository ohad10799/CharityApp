const express = require("express");
const router = express.Router();
const pool = require("../db");

// ===============================
// GET CHARITY BY ID
// ===============================
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM Charities WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: "Charity not found" });
        }

        res.json(result.rows[0]);

    } catch (err) {
        console.error("CHARITY ERROR:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

module.exports = router;
