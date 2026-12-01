
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all projects
router.get("/", (req, res) => {
    const sql = "SELECT * FROM projects ORDER BY id DESC";

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Error fetching projects:", err);
            return res.status(500).json({
                success: false,
                message: "Failed to fetch projects"
            });
        }

        res.status(200).json({
            success: true,
            projects: results
        });
    });
});

module.exports = router;
