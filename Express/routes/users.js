const express = require("express");
const router = express.Router();
const db = require("../Config/db");

// GET users
router.get("/", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// POST user
router.post("/", (req, res) => {
    const { name, email, password } = req.body;

    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

    db.query(sql, [name, email, password], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({
            id: result.insertId,
            name,
            email,
            password,
        });
    });
});

module.exports = router;