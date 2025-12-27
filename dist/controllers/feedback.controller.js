"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.submitFeedback = void 0;
const Feedback_1 = __importDefault(require("../models/Feedback"));
const submitFeedback = async (req, res) => {
    try {
        const { name, email, message } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({ message: "All fields are required" });
        }
        // Rate limiting: 3 submissions per day per email
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const submissionCount = await Feedback_1.default.countDocuments({
            email,
            createdAt: { $gte: today, $lt: tomorrow }
        });
        if (submissionCount >= 3) {
            return res.status(429).json({ message: "Daily limit of 3 feedbacks reached for this email." });
        }
        const feedback = new Feedback_1.default({ name, email, message });
        await feedback.save();
        res.status(201).json({ message: "Feedback submitted successfully" });
    }
    catch (error) {
        res.status(500).json({ message: error.message || "Feedback submission failed" });
    }
};
exports.submitFeedback = submitFeedback;
//# sourceMappingURL=feedback.controller.js.map