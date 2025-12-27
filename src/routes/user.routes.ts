import express from "express";
import { toggleCollection, getCollection } from "../controllers/user.controller";
import { authMiddleware } from "../middleware/auth";

const router = express.Router();

// GET /api/user/collection - Get user's collection
router.get("/collection", authMiddleware, getCollection);

// POST /api/user/collection - Toggle product in collection
router.post("/collection", authMiddleware, toggleCollection);

export default router;
