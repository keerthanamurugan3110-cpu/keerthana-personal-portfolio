
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MySQL database
const db = require("./config/db");

// Contact routes
const contactRoutes = require("./routers/contactRouters");
const projectRoutes = require("./routers/projectRouters");
app.use("/api/contact", contactRoutes);
app.use("/api/projects", projectRoutes);
// Home route
app.get("/", (req, res) => {
    res.send("Keerthana's Portfolio Backend is Running!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
