import express from "express";
import db from "../data/db.js";

const router = express.Router();

// GET /feed - Fetch profiles that haven't been swiped on
router.get("/", (req, res) => {
    try {
        const profiles = db.prepare(`
            SELECT
                id,
                name,
                age,
                photo,
                bio,
                city,
                interests
            FROM profiles
            WHERE id NOT IN (
                SELECT profile_id FROM swipes
                )
        `).all();

        res.json({
            count: profiles.length,
            profiles
        });

    } catch (error) {
        console.error("Error fetching feed:", error);
        res.status(500).json({
            message: "Failed to fetch profiles"
        });
    }
});

export default router;