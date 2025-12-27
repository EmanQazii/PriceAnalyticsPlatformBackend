import { Request, Response } from "express";
import Feedback from "../models/Feedback";

export const submitFeedback = async (req: Request, res: Response) => {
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

        const submissionCount = await Feedback.countDocuments({
            email,
            createdAt: { $gte: today, $lt: tomorrow }
        });

        if (submissionCount >= 3) {
            return res.status(429).json({ message: "Daily limit of 3 feedbacks reached for this email." });
        }

        const feedback = new Feedback({ name, email, message });
        await feedback.save();

        res.status(201).json({ message: "Feedback submitted successfully" });
    } catch (error: any) {
        res.status(500).json({ message: error.message || "Feedback submission failed" });
    }
};
