import express from "express";
import { getAnalytics } from "../controllers/analytics.controller";

const router = express.Router();

// GET /api/analytics/:productId
router.get("/:productId", getAnalytics);

export default router;
