import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// connect DB
connectDB();

// Test route
app.get("/", (req, res) => {
    res.send("Backend is running...");
});

// routers
import productRoutes from "./routes/product.routes";

app.use("/api/products", productRoutes);

import scraperRoutes from "./routes/scraper.routes";
app.use("/api/scraper", scraperRoutes);

import analyticsRoutes from "./routes/analytics.routes";
app.use("/api/analytics", analyticsRoutes);

import authRoutes from "./routes/auth.routes";
app.use("/api/auth", authRoutes);

import userRoutes from "./routes/user.routes";
app.use("/api/user", userRoutes);

import feedbackRoutes from "./routes/feedback.routes";
app.use("/api/feedback", feedbackRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
