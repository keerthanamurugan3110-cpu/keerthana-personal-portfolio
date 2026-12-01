
const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),

    ssl: {
        minVersion: "TLSv1.2"
    },

    enableKeepAlive: true,
    keepAliveInitialDelay: 0
});

db.connect((err) => {
    if (err) {
        console.error("TiDB connection failed:", err);
        return;
    }

    console.log("TiDB Cloud Connected Successfully!");
});

module.exports = db;
