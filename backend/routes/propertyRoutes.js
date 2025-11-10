import express from "express";
import { getProperties, buyProperty, addProperty } from "../controllers/propertyController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getProperties);
router.put("/buy/:id", protect, buyProperty);

// ✅ New route for adding properties (admin only)
router.post("/add", protect, addProperty);

export default router;
