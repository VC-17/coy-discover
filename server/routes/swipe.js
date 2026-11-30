
import express from "express";
import db from "../data/db.js";

const router = express.Router();

// POST /swipe - Like or pass on a profile
router.post("/", (req, res) => {
    try {
        const { profileId, action } = req.body;

        // Validate request
        if (!Number.isInteger(profileId) || !["like", "pass"].includes(action)) {
            return res.status(400).json({
                message: "Invalid profileId or action"
            });
        }

        // Check whether profile exists
        const profile = db.prepare(`
            SELECT id, name, liked_user
            FROM profiles
            WHERE id = ?
        `).get(profileId);

        if (!profile) {
            return res.status(404).json({
                message: "Profile not found"
            });
        }

        // Check whether this profile was already swiped
        const existingSwipe = db.prepare(`
            SELECT id FROM swipes WHERE profile_id = ?
        `).get(profileId);

        if (existingSwipe) {
            return res.status(409).json({
                message: "You have already swiped on this profile"
            });
        }

        // Save the swipe
        db.prepare(`
            INSERT INTO swipes (profile_id, action)
            VALUES (?, ?)
        `).run(profileId, action);

        // Check for mutual like
        const isMatch = action === "like" && profile.liked_user === 1;

        res.status(201).json({
            message: isMatch ? "It's a match!" : "Swipe recorded",
            action,
            match: isMatch,
            ...(isMatch && {
                profile: {
                    id: profile.id,
                    name: profile.name
                }
            })
        });

    } catch (error) {
        console.error("Swipe error:", error);

        res.status(500).json({
            message: "Failed to record swipe"
        });
    }
});

export default router;
