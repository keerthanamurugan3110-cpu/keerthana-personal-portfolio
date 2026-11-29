
const express = require("express");
const router = express.Router();

const db = require("../config/db");

// Save contact message
router.post("/", (req, res) => {

    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            message: "Please fill all fields"
        });
    }

    const sql = `
        INSERT INTO contacts (name, email, message)
        VALUES (?, ?, ?)
    `;

    db.execute(sql, [name, email, message], (error, result) => {

        if (error) {
            console.error("Database error:", error.message);

            return res.status(500).json({
                message: "Error saving message"
            });
        }

        res.status(201).json({
            message: "Message saved successfully!",
            contactId: result.insertId
        });

    });
});

module.exports = router;
