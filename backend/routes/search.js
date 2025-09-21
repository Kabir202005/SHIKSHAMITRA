//search.js file
import express from "express";

const router = express.Router();

// 🗑️ Removed YouTube + Google API routes
// ✅ You can add your own routes here later (like upload, list videos, etc.)

router.get("/", (req, res) => {
  res.json({ message: "Video/Utility routes working, APIs removed" });
});

export default router;
