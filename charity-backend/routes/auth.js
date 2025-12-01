const express = require("express");
const router = express.Router();
const pool = require("../db");
const bcrypt = require("bcrypt");


// ==========================
// REGISTER
// ==========================
router.post("/register", async (req, res) => {
    try {
        const { name, phone, email, password } = req.body;

        // Validate fields
        if (!name || !phone || !email || !password) {
            return res.status(400).json({ success: false, message: "Missing fields" });
        }

        // Check if email exists
        const exists = await pool.query("SELECT * FROM Users WHERE email=$1", [email]);
        if (exists.rows.length > 0) {
            return res.status(409).json({ success: false, message: "Email already exists" });
        }

        // Hash password
        const hash = await bcrypt.hash(password, 10);

        // Insert user
        await pool.query(
            "INSERT INTO Users (name, phone, email, passwordHash) VALUES ($1, $2, $3, $4)",
            [name, phone, email, hash]
        );

        res.status(201).json({ success: true, message: "Registration successful" });

    } catch (err) {
        console.error("REGISTER ERROR:", err);
        res.status(500).json({ success: false, message: "Server error during registration" });
    }
});


// ==========================
// LOGIN
// ==========================
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // validate fields
        if (!email || !password) {
            return res.status(400).json({ success: false, error: "Missing email or password" });
        }

        // find user
        const result = await pool.query("SELECT * FROM Users WHERE email=$1", [email]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: "User not found" });
        }

        const user = result.rows[0];

        // compare passwords
        const valid = await bcrypt.compare(password, user.passwordhash);
        if (!valid) {
            return res.status(401).json({ success: false, error: "Incorrect password" });
        }

        res.json({ success: true, message: "Login successful" });

    } catch (err) {
        console.error("LOGIN ERROR:", err);
        res.status(500).json({ success: false, error: "Server error during login" });
    }
});


module.exports = router;
