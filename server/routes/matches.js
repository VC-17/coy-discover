import express from "express";
import db from "../data/db.js";

const router = express.Router();

// GET /matches - Fetch mutual matches
router.get("/", (req, res) => {
    try {
        const matches = db.prepare(`
            SELECT
                profiles.id,
                profiles.name,
                profiles.age,
                profiles.photo,
                profiles.bio,
                profiles.city,
                profiles.interests
            FROM profiles
            INNER JOIN swipes
                ON profiles.id = swipes.profile_id
            WHERE swipes.action = 'like'
            AND profiles.liked_user = 1
        `).all();

        res.json({
            count: matches.length,
            matches
        });

    } catch (error) {
        console.error("Error fetching matches:", error);

        res.status(500).json({
            message: "Failed to fetch matches"
        });
    }
});

export default router;