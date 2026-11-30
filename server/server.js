import db from "./data/db.js";
import express from "express";
import cors from "cors";
import feedRoutes from "./routes/feed.js";
import swipeRoutes from "./routes/swipe.js";
import matchesRoutes from "./routes/matches.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/feed", feedRoutes);
app.use("/swipe", swipeRoutes);
app.use("/matches", matchesRoutes);

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "Coy Discover API is running!"
    });
});

// app.get("/db-test", (req, res) => {
//     const tables = db.prepare(`
//         SELECT name FROM sqlite_master
//         WHERE type = 'table'
//     `).all();

//     res.json({ tables });
// });

// app.get("/profiles-test", (req, res) => {
//     const profiles = db.prepare(
//         "SELECT * FROM profiles"
//     ).all();

//     res.json({
//         count: profiles.length,
//         profiles
//     });
// });

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
