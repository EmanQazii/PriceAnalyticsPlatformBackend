import express from "express";
import { submitFeedback } from "../controllers/feedback.controller";

const router = express.Router();

// POST /api/feedback
router.post("/", submitFeedback);

export default router;
