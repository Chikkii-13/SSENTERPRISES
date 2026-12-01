
// Import Express
const express = require("express");

// Import CORS
const cors = require("cors");

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
const db = require("./config/firebase");
// Home route
app.get("/", (req, res) => {
    res.send("Welcome to SS Enterprises Backend");
});

// Test route
app.get("/api/test", (req, res) => {
    res.json({
        message: "Node.js Backend is Working!"
    });
});
app.get("/api/test-db", async (req, res) => {
    try {
        await db.collection("test").limit(1).get();

        res.json({
            message: "Firebase Connected Successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Firebase Connection Failed",
            error: error.message
        });
    }
});
const podRoutes = require("./routes/podRoutes");

app.use("/api/pods", podRoutes);
// Server port
const PORT = 5000;

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

